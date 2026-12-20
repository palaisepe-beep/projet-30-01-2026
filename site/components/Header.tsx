"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { NAV, NAV_SECONDARY } from "./nav";
import { Topo } from "./Topo";

/** Pages dont l'en-tête démarre sur fond sombre (navigation claire et transparente). */
const DARK_TOP = ["/", "/impact", "/evenements", "/association", "/equipe", "/partenaires", "/actualites", "/adhesion", "/don", "/contact", "/benevole"];

export function Header({ name, city, coordinates }: { name: string; city: string; coordinates: string }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 400 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  if (pathname.startsWith("/admin")) return null;
  const darkTop = DARK_TOP.some((p) => (p === "/" ? pathname === "/" : pathname.startsWith(p)));
  const light = !scrolled && darkTop;

  return (
    <>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-lime focus:p-3 focus:text-ink">Aller au contenu</a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[var(--ease-out-expo)] ${hidden && !open ? "-translate-y-full" : ""} ${
          scrolled ? "bg-bone/85 text-ink shadow-[0_1px_0_rgba(0,0,0,.08)] backdrop-blur-xl" : light ? "text-bone" : "text-ink"
        }`}
      >
        <div className={`container-x flex items-center justify-between transition-all duration-500 ${scrolled ? "h-16" : "h-20 lg:h-24"}`}>
          <Logo name={name} />
          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-[0.8rem] font-semibold tracking-wide uppercase">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={`link-u py-1 ${pathname.startsWith(n.href) ? "bg-[length:100%_1px]" : ""}`}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/don" className="hidden px-3 text-[0.8rem] font-semibold uppercase tracking-wide link-u md:inline">Don</Link>
            <Link href="/adhesion" className="btn btn-lime !px-5 !py-3">
              <span>Adhérer</span>
              <span className="relative z-[1] h-1.5 w-1.5 animate-pulse rounded-full bg-ink" aria-hidden />
            </Link>
            <button onClick={() => setOpen(true)} aria-label="Ouvrir le menu" aria-expanded={open} className="grid h-12 w-12 place-items-center lg:hidden">
              <span className="flex w-6 flex-col gap-1.5"><span className="h-[2px] w-full bg-current" /><span className="h-[2px] w-2/3 self-end bg-current" /></span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-forest text-bone"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            role="dialog" aria-modal="true" aria-label="Menu"
          >
            <Topo seed={21} className="absolute inset-0 h-full w-full text-lime" opacity={0.12} />
            <div className="container-x relative flex h-20 items-center justify-between">
              <Logo name={name} />
              <button onClick={() => setOpen(false)} aria-label="Fermer le menu" className="grid h-12 w-12 place-items-center text-3xl">×</button>
            </div>
            <nav className="container-x relative flex-1 pt-6">
              <ul>
                {[{ href: "/", label: "Accueil" }, ...NAV].map((n, i) => (
                  <motion.li key={n.href} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-bone/10">
                    <Link href={n.href} className="group flex items-baseline justify-between py-3">
                      <span className="display text-[13vw] leading-[0.95] transition-colors group-hover:text-lime sm:text-7xl">{n.label}</span>
                      <span className="eyebrow opacity-50">0{i + 1}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <ul className="mt-8 grid grid-cols-2 gap-3 pb-8">
                {NAV_SECONDARY.map((n) => (
                  <li key={n.href}><Link href={n.href} className="eyebrow block py-2 text-lime">{n.label} →</Link></li>
                ))}
              </ul>
            </nav>
            <div className="container-x relative flex justify-between pb-6 eyebrow opacity-60"><span>{city}</span><span>{coordinates}</span></div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
