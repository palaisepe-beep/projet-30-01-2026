import "server-only";
import crypto from "crypto";
import { revalidateTag, unstable_cache } from "next/cache";
import { readJson, updateJson } from "./storage";

export const FORM_TYPES = {
  inscription: "Inscriptions aux sorties",
  contact: "Messages de contact",
  benevole: "Candidatures bénévoles",
  partenariat: "Demandes de partenariat",
  newsletter: "Abonnés newsletter",
} as const;
export type FormType = keyof typeof FORM_TYPES;

export type Submission = { id: string; createdAt: string; data: Record<string, string> };

const key = (t: FormType) => `submissions/${t}.json`;

export async function listSubmissions(type: FormType): Promise<Submission[]> {
  return (await readJson<Submission[]>(key(type)).catch(() => null)) ?? [];
}

export async function addSubmission(type: FormType, data: Record<string, string>) {
  const entry: Submission = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), data };
  await updateJson<Submission[]>(key(type), [], (list) => [entry, ...list]);
  if (type === "inscription") revalidateTag(REG_TAG, { expire: 0 });
  return entry;
}

export async function deleteSubmission(type: FormType, id: string) {
  await updateJson<Submission[]>(key(type), [], (list) => list.filter((s) => s.id !== id));
  if (type === "inscription") revalidateTag(REG_TAG, { expire: 0 });
}

// Nombre d'inscrits par sortie, mis en cache jusqu'à la prochaine inscription.
const REG_TAG = "registrations";
const countRegistrations = unstable_cache(
  async (): Promise<Record<string, number>> => {
    const list = await listSubmissions("inscription");
    const out: Record<string, number> = {};
    for (const s of list) out[s.data.eventId] = (out[s.data.eventId] ?? 0) + 1;
    return out;
  },
  ["registrations-v1"],
  { tags: [REG_TAG], revalidate: 3600 },
);

export async function registrationsByEvent(): Promise<Record<string, number>> {
  return countRegistrations();
}
