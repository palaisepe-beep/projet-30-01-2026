import Link from "next/link";
import { Badge } from "./Badge";

/** Logotype : écusson + nom en capitales condensées. */
export function Logo({ name, className = "" }: { name: string; className?: string }) {
  return (
    <Link href="/" aria-label={`${name} — accueil`} className={`group inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <Badge className="h-12 w-12 shrink-0 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-rotate-[20deg] sm:h-[3.25rem] sm:w-[3.25rem]" />
      <span className="display text-[1.3rem] leading-none tracking-wide whitespace-nowrap max-[429px]:hidden sm:text-[1.75rem]">{name}</span>
    </Link>
  );
}
