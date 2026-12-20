import { Fragment, type ReactNode } from "react";
import Link from "next/link";

/** Texte en ligne : **gras**, [lien](url), adresses e-mail cliquables, *accent*. */
export function inline(text: string, accentClass = "text-lime"): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)|\*(.+?)\*|([\w.+-]+@[\w-]+\.[\w.-]+)/g;
  let last = 0, m: RegExpExecArray | null, k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<strong key={k++}>{m[1]}</strong>);
    else if (m[2]) {
      const href = m[3];
      out.push(href.startsWith("/") ? <Link key={k++} href={href} className="underline underline-offset-4">{m[2]}</Link>
        : <a key={k++} href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{m[2]}</a>);
    } else if (m[4]) out.push(<span key={k++} className={accentClass}>{m[4]}</span>);
    else if (m[5]) out.push(<a key={k++} href={`mailto:${m[5]}`} className="underline underline-offset-4">{m[5]}</a>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Découpe un titre en lignes (retours à la ligne), *texte* en couleur d'accent. */
export function titleLines(text: string, accentClass = "text-lime"): ReactNode[] {
  return (text || "").split("\n").filter((l) => l.trim()).map((l, i) => <Fragment key={i}>{inline(l, accentClass)}</Fragment>);
}

/** Remplace les {{variables}} ; une ligne dont une variable est vide est retirée. */
export function fillVars(text: string, vars: Record<string, string>) {
  return (text || "")
    .split("\n")
    .filter((line) => !Array.from(line.matchAll(/\{\{(\w+)\}\}/g)).some((m) => !vars[m[1]]))
    .map((line) => line.replace(/\{\{(\w+)\}\}/g, (_, k) => vars[k] ?? ""))
    .join("\n");
}

/** Texte enrichi : paragraphes séparés par une ligne vide, « ## » intertitre, « - » liste. */
export function RichText({ text, vars, className = "" }: { text: string; vars?: Record<string, string>; className?: string }) {
  const src = vars ? fillVars(text, vars) : text || "";
  const raw = src.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  // Un intertitre sans contenu (variables vides) est masqué.
  const blocks = raw.filter((b, i) => !b.startsWith("## ") || (raw[i + 1] !== undefined && !raw[i + 1].startsWith("## ")));
  return (
    <div className={className}>
      {blocks.map((b, i) => {
        if (b.startsWith("## ")) return <h2 key={i}>{inline(b.slice(3))}</h2>;
        const lines = b.split("\n");
        if (lines.every((l) => l.startsWith("- "))) return <ul key={i}>{lines.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}</ul>;
        return <p key={i}>{lines.map((l, j) => <Fragment key={j}>{j > 0 && <br />}{inline(l)}</Fragment>)}</p>;
      })}
    </div>
  );
}

export const lines = (text: string) => (text || "").split("\n").map((l) => l.trim()).filter(Boolean);
