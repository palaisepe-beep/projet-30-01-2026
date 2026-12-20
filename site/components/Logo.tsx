import Link from "next/link";
import { Mark } from "./Mark";

/** Logotype : feuille-tracé + nom en capitales condensées, penché vers l'avant comme le logo officiel. */
export function Logo({ name, className = "" }: { name: string; className?: string }) {
  return (
    <Link href="/" aria-label={`${name} — accueil`} className={`group inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <Mark className="h-9 w-9 shrink-0 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-10 sm:w-10" />
      <span className="display inline-block -skew-x-[9deg] text-[1.35rem] leading-none tracking-wide whitespace-nowrap max-[429px]:hidden sm:text-[1.8rem]">{name}</span>
    </Link>
  );
}
