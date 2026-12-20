import type { Settings } from "@/lib/types";

const ICONS = {
  instagram: <path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4Zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21 8c0-2.8-1.4-5-5-5H8C4.4 3 3 5.2 3 8v8c0 2.8 1.4 5 5 5h8c3.6 0 5-2.2 5-5V8Zm-1.7 8c0 2-1 3.3-3.3 3.3H8c-2.3 0-3.3-1.3-3.3-3.3V8C4.7 6 5.7 4.7 8 4.7h8c2.3 0 3.3 1.3 3.3 3.3v8Z" />,
  linkedin: <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1v5.36h-4v-4.75c0-1.13-.02-2.6-1.58-2.6-1.59 0-1.83 1.24-1.83 2.52v4.83h-4v-11Z" />,
  tiktok: <path d="M16.6 3c.3 2.2 1.6 3.7 3.9 3.9v3.1c-1.4.1-2.7-.3-3.9-1.1v5.9c0 3.9-3.5 6.4-7 5.4-4.4-1.3-4.6-7.9.4-8.9.5-.1 1-.1 1.5 0v3.2c-.4-.1-.8-.2-1.2-.1-1.8.3-2 2.9-.2 3.4 1.3.4 2.9-.4 2.9-2.2V3h3.6Z" />,
};

export function Socials({ socials, className = "" }: { socials: Settings["socials"]; className?: string }) {
  const entries = (Object.keys(ICONS) as (keyof typeof ICONS)[]).map((k) => ({ k, url: socials[k] }));
  return (
    <ul className={`flex gap-3 ${className}`}>
      {entries.map(({ k, url }) => (
        <li key={k}>
          {url ? (
            <a href={url} target="_blank" rel="noopener noreferrer" aria-label={k} className="grid h-10 w-10 place-items-center ring-1 ring-current/30 transition hover:bg-lime hover:text-ink hover:ring-lime">
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">{ICONS[k]}</svg>
            </a>
          ) : (
            <span title={`${k} : lien à renseigner dans l'admin`} aria-label={`${k} (bientôt)`} className="grid h-10 w-10 place-items-center opacity-30 ring-1 ring-current/30">
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">{ICONS[k]}</svg>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
