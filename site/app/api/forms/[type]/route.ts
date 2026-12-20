import { NextResponse, after } from "next/server";
import { revalidatePath } from "next/cache";
import { addSubmission, FORM_TYPES, type FormType, registrationsByEvent } from "@/lib/submissions";
import { getContent } from "@/lib/content";
import { notify, subscribeNewsletter } from "@/lib/notify";

const REQUIRED: Record<FormType, string[]> = {
  inscription: ["firstName", "lastName", "email", "eventId"],
  contact: ["name", "email", "subject", "message"],
  benevole: ["firstName", "lastName", "email", "mission"],
  partenariat: ["organisation", "type", "name", "email", "message"],
  newsletter: ["email"],
};
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Limitation simple : 8 envois / 10 min / IP.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 8;
}

export async function POST(req: Request, ctx: RouteContext<"/api/forms/[type]">) {
  const { type } = await ctx.params;
  if (!(type in FORM_TYPES)) return NextResponse.json({ error: "Formulaire inconnu." }, { status: 404 });
  const t = type as FormType;
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) return NextResponse.json({ error: "Trop de tentatives, réessayez dans quelques minutes." }, { status: 429 });

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Requête invalide." }, { status: 400 }); }
  if (body.website) return NextResponse.json({ ok: true }); // pot de miel

  const data: Record<string, string> = {};
  for (const [k, v] of Object.entries(body)) {
    if (k === "website" || typeof v !== "string") continue;
    data[k.slice(0, 40)] = v.trim().slice(0, 4000);
  }
  const missing = REQUIRED[t].filter((k) => !data[k]);
  if (missing.length) return NextResponse.json({ error: "Merci de remplir tous les champs obligatoires." }, { status: 400 });
  if (!EMAIL.test(data.email)) return NextResponse.json({ error: "Adresse e-mail invalide." }, { status: 400 });
  if (data.consent !== "oui") return NextResponse.json({ error: "Merci d'accepter la politique de confidentialité." }, { status: 400 });

  if (t === "inscription") {
    const events = await getContent("events");
    const ev = events.find((e) => e.id === data.eventId && e.published);
    if (!ev) return NextResponse.json({ error: "Cette sortie n'existe plus." }, { status: 404 });
    const regs = await registrationsByEvent();
    data.status = (regs[ev.id] ?? 0) >= ev.places ? "liste d'attente" : "confirmée";
    data.eventTitle = ev.title;
    data.eventDate = ev.date;
  }
  if (t === "newsletter") {
    const { listSubmissions } = await import("@/lib/submissions");
    const existing = await listSubmissions("newsletter");
    if (existing.some((s) => s.data.email.toLowerCase() === data.email.toLowerCase())) return NextResponse.json({ ok: true });
    after(() => subscribeNewsletter(data.email));
  }

  data.consentAt = new Date().toISOString();
  await addSubmission(t, data);
  if (t === "inscription") revalidatePath("/", "layout");
  // Envoi après la réponse, pour ne pas faire attendre la personne.
  after(() => notify(t, data).catch((e) => console.error("E-mail:", e)));
  return NextResponse.json({ ok: true });
}
