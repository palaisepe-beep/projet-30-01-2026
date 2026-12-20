import "server-only";
import { promises as fs } from "fs";
import path from "path";
import { connection } from "next/server";
import { revalidateTag, unstable_cache } from "next/cache";
import type { ContentKey, ContentMap, RunEvent } from "./types";
import { readFile, writeFile, writeJson } from "./storage";

/**
 * Lit un contenu. Les pages sont rendues à la demande (connection()) pour refléter
 * immédiatement les modifications faites dans l'admin, y compris après un redéploiement.
 * Tant que l'admin n'a rien enregistré, le contenu vient du dossier content/ du dépôt.
 */
async function readRaw(key: ContentKey): Promise<string> {
  const stored = await readFile(`content/${key}.json`);
  return stored ? stored.toString("utf8") : fs.readFile(path.join(process.cwd(), "content", `${key}.json`), "utf8");
}

// Mis en cache entre deux modifications : le stockage n'est relu qu'après un enregistrement dans l'admin.
const CONTENT_TAG = "content";
// La clé change à chaque déploiement : une mise à jour du site relit aussitôt les contenus.
const readCached = unstable_cache(readRaw, ["content-v1", process.env.VERCEL_DEPLOYMENT_ID || process.env.VERCEL_GIT_COMMIT_SHA || ""], { tags: [CONTENT_TAG], revalidate: 3600 });

export async function getContent<K extends ContentKey>(key: K): Promise<ContentMap[K]> {
  await connection();
  const value = JSON.parse(await readCached(key));
  return (key === "texts" || key === "settings" ? withDefaults(value, await repoDefault(key)) : value) as ContentMap[K];
}

/** Ajoute les rubriques apparues dans une mise à jour du site à un contenu déjà enregistré dans l'admin. */
const defaults = new Map<ContentKey, Promise<Record<string, unknown>>>();
const repoDefault = (key: ContentKey) => {
  if (!defaults.has(key)) defaults.set(key, fs.readFile(path.join(/* turbopackIgnore: true */ process.cwd(), "content", `${key}.json`), "utf8").then(JSON.parse));
  return defaults.get(key)!;
};
function withDefaults(value: Record<string, unknown>, defaults: Record<string, unknown>) {
  const out: Record<string, unknown> = { ...defaults, ...value };
  for (const [k, d] of Object.entries(defaults)) {
    const v = value[k];
    if (d && v && typeof d === "object" && typeof v === "object" && !Array.isArray(d)) out[k] = { ...(d as object), ...(v as object) };
  }
  return out;
}

export async function saveContent<K extends ContentKey>(key: K, value: ContentMap[K]) {
  // Conserve la version précédente (backups/) avant d'enregistrer la nouvelle.
  const previous = await readFile(`content/${key}.json`);
  if (previous) await writeFile(`backups/${key}.json`, previous, "application/json").catch(() => {});
  await writeJson(`content/${key}.json`, value);
  revalidateTag(CONTENT_TAG, { expire: 0 });
}

export async function getSettings() {
  return getContent("settings");
}

const today = () => new Date().toISOString().slice(0, 10);

export async function getUpcomingEvents(): Promise<RunEvent[]> {
  const events = await getContent("events");
  return events
    .filter((e) => e.published && e.date >= today())
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
}

export async function getPastEvents(): Promise<RunEvent[]> {
  const events = await getContent("events");
  return events.filter((e) => e.published && e.date < today()).sort((a, b) => b.date.localeCompare(a.date));
}

export async function getEventBySlug(slug: string) {
  const events = await getContent("events");
  return events.find((e) => e.slug === slug && e.published) ?? null;
}

export async function getPublishedNews() {
  const news = await getContent("news");
  return news.filter((n) => n.published).sort((a, b) => b.date.localeCompare(a.date));
}
