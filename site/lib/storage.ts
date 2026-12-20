import "server-only";
import { promises as fs } from "fs";
import path from "path";

/**
 * Stockage des données modifiables (contenus, médias, formulaires).
 *
 * - Sur Vercel (hébergement gratuit) : Vercel Blob, activé automatiquement dès qu'un
 *   « Blob store » est relié au projet (variable BLOB_READ_WRITE_TOKEN ou BLOB_STORE_ID).
 * - Ailleurs : fichiers sur le disque, dans DATA_DIR (volume persistant) ou, en local,
 *   dans le dossier du projet.
 *
 * Les chemins sont relatifs : « content/texts.json », « uploads/photo.webp », « submissions/contact.json ».
 */
export type Stored = { data: Buffer; etag: string };

interface Backend {
  read(key: string): Promise<Stored | null>;
  /** Écrit ; si ifMatch est fourni, échoue (renvoie false) quand la version a changé entre-temps. */
  write(key: string, data: Buffer | string, contentType: string, ifMatch?: string): Promise<boolean>;
}

// Jeton classique (BLOB_READ_WRITE_TOKEN) ou connexion sans jeton de Vercel (BLOB_STORE_ID + OIDC).
export const BLOB_ENABLED = Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
const DATA_DIR = process.env.DATA_DIR || "";

/* ─── Disque ─────────────────────────────────────────────────────────── */
function diskPath(key: string) {
  // Sans DATA_DIR (local), les contenus restent dans content/ du dépôt, le reste dans data/.
  if (!DATA_DIR && key.startsWith("content/")) return path.join(/* turbopackIgnore: true */ process.cwd(), key);
  return path.join(/* turbopackIgnore: true */ DATA_DIR || path.join(process.cwd(), "data"), key);
}

const disk: Backend = {
  async read(key) {
    try {
      const data = await fs.readFile(/* turbopackIgnore: true */ diskPath(key));
      return { data, etag: "" };
    } catch {
      return null;
    }
  },
  async write(key, data) {
    const file = diskPath(key);
    await fs.mkdir(path.dirname(file), { recursive: true });
    const tmp = `${file}.${Date.now()}.tmp`;
    await fs.writeFile(tmp, data);
    await fs.rename(tmp, file);
    return true;
  },
};

/* ─── Vercel Blob ────────────────────────────────────────────────────── */
type Access = "private" | "public";
// Le site s'adapte au type de store choisi dans Vercel (privé recommandé, public accepté).
let access: Access = process.env.BLOB_ACCESS === "public" ? "public" : "private";

async function withAccess<T>(op: (a: Access) => Promise<T>): Promise<T> {
  try {
    return await op(access);
  } catch (e) {
    const msg = String((e as Error)?.message ?? e).toLowerCase();
    if (!/access|private|public|403|forbidden/.test(msg)) throw e;
    const other: Access = access === "private" ? "public" : "private";
    const r = await op(other);
    access = other;
    return r;
  }
}

const blob: Backend = {
  async read(key) {
    const { get } = await import("@vercel/blob");
    const res = await withAccess((a) => get(key, { access: a, useCache: false }));
    if (!res || res.statusCode !== 200) return null;
    const data = Buffer.from(await new Response(res.stream).arrayBuffer());
    return { data, etag: res.blob.etag };
  },
  async write(key, data, contentType, ifMatch) {
    const { put, BlobPreconditionFailedError } = await import("@vercel/blob");
    try {
      await withAccess((a) =>
        put(key, data, {
          access: a,
          contentType,
          addRandomSuffix: false,
          allowOverwrite: true,
          cacheControlMaxAge: 60,
          ...(ifMatch ? { ifMatch } : {}),
        }),
      );
      return true;
    } catch (e) {
      if (ifMatch && (e instanceof BlobPreconditionFailedError || /precondition|etag/i.test(String((e as Error)?.message)))) return false;
      throw e;
    }
  },
};

const backend = (): Backend => (BLOB_ENABLED ? blob : disk);

export async function readFile(key: string): Promise<Buffer | null> {
  return (await backend().read(key))?.data ?? null;
}

export async function readJson<T>(key: string): Promise<T | null> {
  const buf = await readFile(key);
  return buf ? (JSON.parse(buf.toString("utf8")) as T) : null;
}

export async function writeFile(key: string, data: Buffer | string, contentType: string) {
  await backend().write(key, data, contentType);
}

export async function writeJson(key: string, value: unknown) {
  await writeFile(key, JSON.stringify(value, null, 2) + "\n", "application/json");
}

/**
 * Lecture-modification-écriture d'un JSON sans perdre de données si deux visiteurs
 * envoient un formulaire au même moment (contrôle de version sur Vercel Blob,
 * file d'attente dans le processus sur disque).
 */
const queues = new Map<string, Promise<unknown>>();
export async function updateJson<T>(key: string, fallback: T, fn: (current: T) => T): Promise<T> {
  const run = async () => {
    for (let attempt = 0; attempt < 6; attempt++) {
      const cur = await backend().read(key);
      const value = fn(cur ? (JSON.parse(cur.data.toString("utf8")) as T) : fallback);
      const ok = await backend().write(key, JSON.stringify(value, null, 2) + "\n", "application/json", cur?.etag || undefined);
      if (ok) return value;
      await new Promise((r) => setTimeout(r, 80 * (attempt + 1)));
    }
    throw new Error("Enregistrement impossible, réessayez dans un instant.");
  };
  const prev = queues.get(key) ?? Promise.resolve();
  const next = prev.catch(() => {}).then(run);
  queues.set(key, next);
  try {
    return await next;
  } finally {
    if (queues.get(key) === next) queues.delete(key);
  }
}
