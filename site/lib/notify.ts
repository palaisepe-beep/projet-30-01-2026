import "server-only";
import { FORM_TYPES, type FormType } from "./submissions";
import { getContent } from "./content";
import { formatDate, siteUrl } from "./format";
import type { EmailTexts, RunEvent, Settings } from "./types";

/**
 * E-mails automatiques via Brevo (https://www.brevo.com), optionnels :
 *  - BREVO_API_KEY : clé API (Brevo → SMTP & API → Clés API) ;
 *  - l'expéditeur est l'e-mail de contact saisi dans l'admin (Réglages), à valider dans Brevo
 *    (Brevo → Expéditeurs), ou BREVO_SENDER_EMAIL s'il est défini ;
 *  - BREVO_LIST_ID (optionnel) : liste Brevo où ajouter les inscrits à la newsletter.
 * Sans clé, rien n'est envoyé : les demandes restent consultables dans l'admin.
 */
const API = (process.env.BREVO_API_URL || "https://api.brevo.com/v3").trim();
// trim() : une clé collée avec un espace ou un retour à la ligne en trop ferait échouer chaque envoi.
const key = () => (process.env.BREVO_API_KEY || "").trim();

export function emailStatus(settings: Settings) {
  const sender = process.env.BREVO_SENDER_EMAIL || settings.email;
  return { ready: Boolean(key() && sender), hasKey: Boolean(key()), sender };
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
const fill = (tpl: string, vars: Record<string, string>) => tpl.replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m);
/** Texte simple → HTML : paragraphes (ligne vide), retours à la ligne, **gras**. */
const toHtml = (text: string) =>
  text.split(/\n\s*\n/).map((p) => `<p style="margin:0 0 16px">${esc(p.trim()).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>")}</p>`).join("");

const button = (href: string, label: string) =>
  `<p style="margin:8px 0 24px"><a href="${esc(href)}" style="display:inline-block;background:#C5F82A;color:#151515;font-weight:700;text-decoration:none;padding:14px 22px;text-transform:uppercase;letter-spacing:.06em;font-size:13px">${esc(label)} →</a></p>`;

function layout(settings: Settings, body: string) {
  const url = siteUrl();
  return `<!doctype html><html lang="fr"><body style="margin:0;background:#F5F5EF;font-family:Helvetica,Arial,sans-serif;color:#151515">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F5F5EF"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff">
<tr><td style="background:#102E25;padding:28px 32px"><a href="${url}"><img src="${url}/brand/email-logo.png" width="240" alt="${esc(settings.name)}" style="display:block;border:0;width:240px;height:auto"></a></td></tr>
<tr><td style="padding:32px;font-size:16px;line-height:1.6">${body}</td></tr>
<tr><td style="padding:20px 32px;background:#102E25;color:#F5F5EF;font-size:12px;line-height:1.5">${esc(settings.name)} · ${esc(settings.city)}<br><a href="${url}" style="color:#C5F82A">${esc(url.replace(/^https?:\/\//, ""))}</a></td></tr>
</table></td></tr></table></body></html>`;
}

async function send(payload: Record<string, unknown>) {
  let res: Response;
  try {
    res = await fetch(`${API}/smtp/email`, {
    method: "POST",
    headers: { "api-key": key(), "Content-Type": "application/json", accept: "application/json" },
    body: JSON.stringify(payload),
  });
  } catch (e) {
    console.error("Brevo:", e);
    return { ok: false, status: 0, text: (e as Error).message };
  }
  const text = res.ok ? "" : await res.text().catch(() => "");
  if (!res.ok) console.error("Brevo:", res.status, text);
  return { ok: res.ok, status: res.status, text };
}

/** Diagnostic depuis l'admin : envoie un e-mail de test à l'adresse de contact et explique un éventuel refus. */
export async function sendTestEmail(): Promise<{ ok: boolean; message: string }> {
  const settings = await getContent("settings");
  const { hasKey, sender } = emailStatus(settings);
  if (!hasKey) return { ok: false, message: "Aucune clé Brevo : ajoutez BREVO_API_KEY dans Vercel (Settings → Environment Variables), puis faites un Redeploy." };
  if (!sender) return { ok: false, message: "Renseignez l'e-mail de contact dans Réglages (le même que l'expéditeur validé dans Brevo)." };
  const from = { email: sender, name: settings.name };
  const r = await send({ sender: from, to: [{ email: sender }], subject: `Test d'envoi — ${settings.name}`, htmlContent: layout(settings, toHtml("Bravo ! Les e-mails automatiques du site fonctionnent.\n\nCet e-mail de test a été envoyé depuis l'admin.")) });
  if (r.ok) return { ok: true, message: `E-mail de test envoyé à ${sender}. Regardez la boîte de réception (et les spams).` };
  let detail = r.text;
  try { const j = JSON.parse(r.text); detail = [j.code, j.message].filter(Boolean).join(" — "); } catch {}
  const hint =
    r.status === 401 ? "La clé Brevo est refusée : vérifiez qu'elle a été copiée en entier (elle commence par xkeysib-), qu'elle n'a pas été supprimée dans Brevo, puis refaites un Redeploy." :
    r.status === 403 ? "Brevo refuse l'envoi : vérifiez que le compte est activé (bandeau « Verify now » / profil complet) et que la clé a la permission « Transactional email : All »." :
    r.status === 0 ? "Impossible de contacter Brevo : la clé contient sans doute un caractère en trop. Recollez-la dans Vercel puis faites un Redeploy." :
    r.status === 400 ? "Brevo refuse la demande : vérifiez que l'e-mail de contact est bien un expéditeur validé dans Brevo (Senders)." :
    "Brevo a renvoyé une erreur.";
  return { ok: false, message: `${hint} (Réponse de Brevo : ${r.status}${detail ? ` — ${detail}` : ""})` };
}

/** Envoie l'accusé de réception à la personne et une copie à l'association. */
export async function notify(type: FormType, data: Record<string, string>) {
  const settings = await getContent("settings");
  const { ready, sender } = emailStatus(settings);
  if (!ready) return;
  const texts = (await getContent("texts")).emails as EmailTexts;
  const from = { email: sender, name: settings.name };

  let event: RunEvent | undefined;
  if (type === "inscription") event = (await getContent("events")).find((e) => e.id === data.eventId);
  const vars: Record<string, string> = {
    prenom: data.firstName || data.name?.split(" ")[0] || "",
    association: settings.name,
    sortie: event?.title ?? data.eventTitle ?? "",
    date: event ? formatDate(event.date) : "",
    heure: event?.time.replace(":", " h ") ?? "",
    lieu: event ? [event.meetingPoint, event.city].filter(Boolean).join(", ") : "",
    distance: event ? String(event.distanceKm).replace(".", ",") : "",
  };
  const kind = type === "inscription" && data.status === "liste d'attente" ? "waitlist" : type;
  const subject = texts[`${kind}Subject` as keyof EmailTexts];
  const message = texts[`${kind}Body` as keyof EmailTexts];
  const jobs: Promise<unknown>[] = [];

  if (subject && message) {
    const cta = event ? button(`${siteUrl()}/evenements/${event.slug}`, "Voir la sortie et le parcours") : "";
    const body = toHtml(fill(message, vars)) + cta + toHtml(fill(texts.signature || "", vars));
    jobs.push(send({ sender: from, to: [{ email: data.email }], replyTo: from, subject: fill(subject, vars), htmlContent: layout(settings, body) }));
  }

  // Copie pour l'association (répondre = écrire directement à la personne).
  const labels: Record<string, string> = { firstName: "Prénom", lastName: "Nom", name: "Nom", email: "E-mail", phone: "Téléphone", eventTitle: "Sortie", eventDate: "Date", status: "Statut", mission: "Mission", subject: "Sujet", message: "Message", organisation: "Organisation", type: "Type", consentAt: "Consentement RGPD" };
  const rows = Object.entries(data)
    .filter(([k]) => !["consent", "eventId"].includes(k))
    .map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#666;vertical-align:top;white-space:nowrap">${esc(labels[k] ?? k)}</td><td style="padding:6px 0">${esc(v).replace(/\n/g, "<br>")}</td></tr>`).join("");
  const admin = process.env.NOTIFY_EMAIL_TO || settings.email;
  if (admin && type !== "newsletter") {
    jobs.push(send({
      sender: from, to: [{ email: admin }], replyTo: { email: data.email }, subject: `[Site] ${FORM_TYPES[type]}${vars.sortie ? ` — ${vars.sortie}` : ""}`,
      htmlContent: layout(settings, `<p style="margin:0 0 16px"><strong>Nouvelle demande : ${esc(FORM_TYPES[type])}</strong></p><table role="presentation" style="font-size:14px">${rows}</table>` + button(`${siteUrl()}/admin`, "Ouvrir l'admin")),
    }));
  }
  await Promise.all(jobs);
}

/** Ajoute l'adresse à la liste newsletter Brevo (si BREVO_LIST_ID est renseigné). */
export async function subscribeNewsletter(email: string) {
  const list = Number(process.env.BREVO_LIST_ID);
  if (!key() || !list) return;
  await fetch(`${API}/contacts`, {
    method: "POST",
    headers: { "api-key": key(), "Content-Type": "application/json" },
    body: JSON.stringify({ email, listIds: [list], updateEnabled: true }),
  }).catch(() => {});
}
