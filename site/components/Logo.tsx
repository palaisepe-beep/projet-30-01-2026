import Link from "next/link";

/** Logotype : nom en capitales condensées + tracé GPS signature. */
export function Logo({ name, className = "" }: { name: string; className?: string }) {
  return (
    <Link href="/" aria-label={`${name} — accueil`} className={`group inline-flex items-end gap-2 ${className}`}>
      <span className="display text-[1.45rem] leading-none tracking-wide whitespace-nowrap sm:text-[1.9rem]">{name}</span>
      <svg viewBox="0 0 44 22" className="mb-1 hidden h-4 w-8 min-[400px]:block" aria-hidden>
        <path d="M2 18 C 8 18, 9 6, 15 6 S 22 16, 28 14 S 34 4, 40 4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"
          className="transition-[stroke-dashoffset] duration-700 [stroke-dasharray:60] group-hover:[stroke-dashoffset:120]" />
        <circle cx="40" cy="4" r="3" className="fill-lime" />
      </svg>
    </Link>
  );
}
