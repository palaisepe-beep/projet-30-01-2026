import "server-only";
import { FORM_TYPES, type FormType } from "./submissions";

/** Notification e-mail via Resend (optionnelle : nécessite RESEND_API_KEY, NOTIFY_EMAIL_TO, NOTIFY_EMAIL_FROM). */
export async function notify(type: FormType, data: Record<string, string>) {
  const key = process.env.RESEND_API_KEY, to = process.env.NOTIFY_EMAIL_TO, from = process.env.NOTIFY_EMAIL_FROM;
  if (!key || !to || !from) return;
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  const rows = Object.entries(data).map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${esc(k)}</td><td>${esc(v)}</td></tr>`).join("");
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, reply_to: data.email, subject: `[Site] ${FORM_TYPES[type]}`, html: `<table>${rows}</table>` }),
  });
}

/** Synchronisation newsletter avec Brevo (optionnelle : BREVO_API_KEY + BREVO_LIST_ID). */
export async function subscribeNewsletter(email: string) {
  const key = process.env.BREVO_API_KEY, list = Number(process.env.BREVO_LIST_ID);
  if (!key || !list) return;
  await fetch("https://api.brevo.com/v3/contacts", {
    method: "POST",
    headers: { "api-key": key, "Content-Type": "application/json" },
    body: JSON.stringify({ email, listIds: [list], updateEnabled: true }),
  }).catch(() => {});
}
