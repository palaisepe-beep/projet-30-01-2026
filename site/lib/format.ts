const tz = "Europe/Paris";

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { weekday: "long", day: "numeric", month: "long" }) {
  return new Intl.DateTimeFormat("fr-FR", { ...opts, timeZone: tz }).format(new Date(`${iso}T12:00:00`));
}

export function dayMonth(iso: string) {
  const d = new Date(`${iso}T12:00:00`);
  return {
    day: String(d.getDate()).padStart(2, "0"),
    month: new Intl.DateTimeFormat("fr-FR", { month: "short", timeZone: tz }).format(d).replace(".", "").toUpperCase(),
    weekday: new Intl.DateTimeFormat("fr-FR", { weekday: "short", timeZone: tz }).format(d).replace(".", ""),
  };
}

export const formatNumber = (n: number) => new Intl.NumberFormat("fr-FR").format(n);
export const siteUrl = () =>
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
