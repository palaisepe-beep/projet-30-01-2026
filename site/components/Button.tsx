import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "lime" | "ink" | "ghost-light" | "ghost-dark";

export function Button({ href, children, variant = "lime", className = "", external = false }: { href: string; children: ReactNode; variant?: Variant; className?: string; external?: boolean }) {
  const cls = `btn btn-${variant} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <svg className="arrow h-3.5 w-3.5" viewBox="0 0 14 14" fill="none" aria-hidden><path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.8" /></svg>
    </>
  );
  if (external) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>;
  return <Link href={href} className={cls}>{inner}</Link>;
}

export function SectionLabel({ index, children, className = "" }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`eyebrow flex items-center gap-3 ${className}`}>
      {index && <span className="font-bold">{index}</span>}
      <span className="h-px w-10 bg-current opacity-40" />
      <span>{children}</span>
    </div>
  );
}
