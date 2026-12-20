import "server-only";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import { SUBMISSIONS_DIR } from "./paths";

export const FORM_TYPES = {
  inscription: "Inscriptions aux sorties",
  contact: "Messages de contact",
  benevole: "Candidatures bénévoles",
  partenariat: "Demandes de partenariat",
  newsletter: "Abonnés newsletter",
} as const;
export type FormType = keyof typeof FORM_TYPES;

export type Submission = { id: string; createdAt: string; data: Record<string, string> };

const DIR = SUBMISSIONS_DIR;
const file = (t: FormType) => path.join(DIR, `${t}.json`);

export async function listSubmissions(type: FormType): Promise<Submission[]> {
  try {
    return JSON.parse(await fs.readFile(file(type), "utf8"));
  } catch {
    return [];
  }
}

export async function addSubmission(type: FormType, data: Record<string, string>) {
  await fs.mkdir(DIR, { recursive: true });
  const list = await listSubmissions(type);
  const entry: Submission = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), data };
  list.unshift(entry);
  await fs.writeFile(file(type), JSON.stringify(list, null, 2), "utf8");
  return entry;
}

export async function deleteSubmission(type: FormType, id: string) {
  const list = await listSubmissions(type);
  await fs.writeFile(file(type), JSON.stringify(list.filter((s) => s.id !== id), null, 2), "utf8");
}

export async function registrationsByEvent(): Promise<Record<string, number>> {
  const list = await listSubmissions("inscription");
  const out: Record<string, number> = {};
  for (const s of list) out[s.data.eventId] = (out[s.data.eventId] ?? 0) + 1;
  return out;
}
