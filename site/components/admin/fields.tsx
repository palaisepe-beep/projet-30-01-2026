"use client";
import { useRef, useState } from "react";
import { parseRoute, routeLength, routeToPath } from "@/lib/geo";

export type FieldDef = {
  path: string;
  label: string;
  type: "text" | "textarea" | "number" | "date" | "time" | "select" | "checkbox" | "media" | "file" | "route" | "url" | "list";
  options?: string[];
  /** Pour type « list » : champs de chaque élément. */
  fields?: FieldDef[];
  help?: string;
  wide?: boolean;
};

/* eslint-disable @typescript-eslint/no-explicit-any */
export function getPath(obj: any, path: string) {
  return path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);
}
export function setPath<T>(obj: T, path: string, value: unknown): T {
  const keys = path.split(".");
  const clone: any = Array.isArray(obj) ? [...(obj as any)] : { ...(obj as any) };
  let cur = clone;
  keys.slice(0, -1).forEach((k) => {
    cur[k] = { ...(cur[k] ?? {}) };
    cur = cur[k];
  });
  cur[keys[keys.length - 1]] = value;
  return clone;
}

/** Réduit les photos (2400 px max, WebP) avant l'envoi : plus rapide, et compatible avec la limite de 4,5 Mo de Vercel. */
async function shrink(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp|avif)$/.test(file.type) || file.size < 900 * 1024) return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 2400 / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const out = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/webp", 0.85));
    if (!out || out.size >= file.size) return file;
    return new File([out], file.name.replace(/\.[^.]+$/, "") + ".webp", { type: "image/webp" });
  } catch {
    return file;
  }
}

async function upload(original: File): Promise<string> {
  const file = await shrink(original);
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
  const json = await res.json().catch(() => ({ error: res.status === 413 ? "Fichier trop lourd (4 Mo max)." : "Échec de l'envoi." }));
  if (!res.ok) throw new Error(json.error);
  return json.url;
}

function Uploader({ value, onChange, accept = "image/*" }: { value: string; onChange: (v: string) => void; accept?: string }) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  return (
    <div className="flex flex-wrap items-center gap-3">
      {value && /\.(jpg|jpeg|png|webp|avif|svg)$/i.test(value) && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" className="h-16 w-16 object-cover ring-1 ring-ink/10" />
      )}
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="URL ou téléversement →" className="adm-input min-w-0 flex-1" />
      <button type="button" onClick={() => ref.current?.click()} className="adm-btn">{busy ? "Envoi…" : "Téléverser"}</button>
      {value && <button type="button" onClick={() => onChange("")} className="adm-btn">Retirer</button>}
      <input ref={ref} type="file" accept={accept} hidden onChange={async (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        setBusy(true); setErr("");
        try { onChange(await upload(f)); } catch (x) { setErr((x as Error).message); }
        setBusy(false);
        e.target.value = "";
      }} />
      {err && <p className="w-full text-xs text-red-600">{err}</p>}
    </div>
  );
}

function ListField({ def, value, onChange }: { def: FieldDef; value: any[]; onChange: (v: any[]) => void }) {
  const list = Array.isArray(value) ? value : [];
  const move = (i: number, d: number) => { const n = [...list]; const [x] = n.splice(i, 1); n.splice(i + d, 0, x); onChange(n); };
  const blank = Object.fromEntries((def.fields ?? []).map((f) => [f.path, ""]));
  return (
    <div className="space-y-3">
      {list.map((item, i) => (
        <div key={i} className="bg-mineral/40 p-4 ring-1 ring-ink/10">
          <div className="mb-3 flex items-center gap-2">
            <span className="text-xs font-bold text-ink/50">#{i + 1}</span>
            <span className="flex-1" />
            <button type="button" disabled={i === 0} onClick={() => move(i, -1)} className="adm-btn !px-2 !py-1" aria-label="Monter">↑</button>
            <button type="button" disabled={i === list.length - 1} onClick={() => move(i, 1)} className="adm-btn !px-2 !py-1" aria-label="Descendre">↓</button>
            <button type="button" onClick={() => onChange(list.filter((_, j) => j !== i))} className="adm-btn !px-2 !py-1 text-red-600" aria-label="Supprimer">✕</button>
          </div>
          <ObjectEditor schema={def.fields ?? []} value={item} onChange={(v) => onChange(list.map((x, j) => (j === i ? v : x)))} />
        </div>
      ))}
      <button type="button" onClick={() => onChange([...list, blank])} className="adm-btn">+ Ajouter un élément</button>
    </div>
  );
}

export function FieldInput({ def, value, onChange }: { def: FieldDef; value: any; onChange: (v: any) => void }) {
  switch (def.type) {
    case "list":
      return <ListField def={def} value={value} onChange={onChange} />;
    case "textarea":
      return <textarea value={value ?? ""} onChange={(e) => onChange(e.target.value)} rows={Math.min(24, Math.max(3, String(value ?? "").split("\n").length + 1))} className="adm-input" />;
    case "number":
      return <input type="number" value={value ?? 0} step="any" onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))} className="adm-input" />;
    case "date":
    case "time":
      return <input type={def.type} value={value ?? ""} onChange={(e) => onChange(e.target.value)} className="adm-input" />;
    case "select":
      return (
        <select value={value ?? ""} onChange={(e) => onChange(e.target.value)} className="adm-input">
          {def.options?.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      );
    case "checkbox":
      return (
        <label className="flex items-center gap-2 py-2">
          <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-forest" />
          <span className="text-sm">{value ? "Oui" : "Non"}</span>
        </label>
      );
    case "file":
      return <Uploader value={value ?? ""} onChange={onChange} accept={def.path.includes("video") ? "video/mp4" : def.path.includes("Deck") ? "application/pdf" : "image/*"} />;
    case "media":
      return (
        <div className="space-y-2">
          <Uploader value={value?.src ?? ""} onChange={(src) => onChange({ ...value, src })} />
          <input value={value?.alt ?? ""} onChange={(e) => onChange({ ...value, alt: e.target.value })} placeholder="Texte alternatif (accessibilité)" className="adm-input" />
          <input value={value?.brief ?? ""} onChange={(e) => onChange({ ...value, brief: e.target.value })} placeholder="Brief photo (affiché tant que la photo manque)" className="adm-input text-xs" />
        </div>
      );
    case "route": {
      const pts = parseRoute(value ?? "");
      return (
        <div className="grid gap-3 md:grid-cols-[1fr_140px]">
          <textarea value={value ?? ""} onChange={(e) => onChange(e.target.value)} rows={7} className="adm-input font-mono text-xs" placeholder={"43.6047,1.4442\n43.6050,1.4460\n…"} />
          <div className="bg-forest p-2 text-lime">
            <svg viewBox="0 0 100 100" className="aspect-square w-full"><path d={routeToPath(pts)} fill="none" stroke="currentColor" strokeWidth="2" /></svg>
            <p className="mt-1 text-center text-[10px] text-bone/70">{pts.length} pts · ≈ {routeLength(pts).toFixed(1)} km</p>
          </div>
        </div>
      );
    }
    default:
      return <input type={def.type === "url" ? "url" : "text"} value={value ?? ""} onChange={(e) => onChange(e.target.value)} className="adm-input" />;
  }
}

export function ObjectEditor<T>({ schema, value, onChange }: { schema: FieldDef[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="grid gap-x-6 gap-y-5 md:grid-cols-2">
      {schema.map((def) => (
        <label key={def.path} className={`block ${def.wide || ["textarea", "media", "route", "file", "list"].includes(def.type) ? "md:col-span-2" : ""}`}>
          <span className="mb-1 block text-xs font-bold tracking-wide text-ink/60 uppercase">{def.label}</span>
          <FieldInput def={def} value={getPath(value, def.path)} onChange={(v) => onChange(setPath(value, def.path, v))} />
          {def.help && <span className="mt-1 block text-xs text-ink/50">{def.help}</span>}
        </label>
      ))}
    </div>
  );
}
