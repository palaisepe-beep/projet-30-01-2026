import "server-only";
import { promises as fs } from "fs";
import path from "path";
import type { ContentKey, ContentMap, RunEvent } from "./types";

const CONTENT_DIR = path.join(process.cwd(), "content");

export async function getContent<K extends ContentKey>(key: K): Promise<ContentMap[K]> {
  const raw = await fs.readFile(path.join(CONTENT_DIR, `${key}.json`), "utf8");
  return JSON.parse(raw) as ContentMap[K];
}

export async function saveContent<K extends ContentKey>(key: K, value: ContentMap[K]) {
  const file = path.join(CONTENT_DIR, `${key}.json`);
  const tmp = `${file}.${Date.now()}.tmp`;
  // Sauvegarde de la version précédente, puis écriture atomique.
  await fs.copyFile(file, `${file}.bak`).catch(() => {});
  await fs.writeFile(tmp, JSON.stringify(value, null, 2) + "\n", "utf8");
  await fs.rename(tmp, file);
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
