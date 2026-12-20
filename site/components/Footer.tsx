import Link from "next/link";
import type { Settings, Texts } from "@/lib/types";
import { lines } from "@/lib/richtext";
import { Marquee } from "./Marquee";
import { Newsletter } from "./Newsletter";
import { NAV, NAV_SECONDARY } from "./nav";
import { Socials } from "./Socials";
import { Topo } from "./Topo";

export function Footer({ settings, t }: { settings: Settings; t: Texts["footer"] }) {
  const hasSocials = Object.values(settings.socials).some(Boolean);
  return (
    <footer className="relative overflow-hidden bg-ink text-bone">
      <Marquee items={lines(t.marquee)} className="display border-y border-bone/10 py-5 text-5xl md:text-7xl" duration={30} />
      <Topo seed={11} className="absolute -right-40 top-20 h-[700px] w-[900px] text-lime" opacity={0.08} />
      <div className="container-x relative grid gap-14 py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="display-md mb-2">{t.newsletterTitle}</p>
          <p className="mb-8 max-w-md opacity-70">{t.newsletterText}</p>
          <Newsletter successText={t.newsletterSuccess} />
        </div>
        <nav aria-label="Pied de page" className="grid grid-cols-2 gap-10 lg:col-span-4 lg:col-start-7">
          <ul className="space-y-3">
            {NAV.map((n) => <li key={n.href}><Link className="link-u" href={n.href}>{n.label}</Link></li>)}
          </ul>
          <ul className="space-y-3">
            {NAV_SECONDARY.map((n) => <li key={n.href}><Link className="link-u" href={n.href}>{n.label}</Link></li>)}
            <li><Link className="link-u" href="/partenaires#devenir-partenaire">Devenir partenaire</Link></li>
          </ul>
        </nav>
        <div className="lg:col-span-2">
          {hasSocials && <p className="eyebrow mb-4 opacity-50">Suivre le mouvement</p>}
          <Socials socials={settings.socials} />
          {settings.email && <a href={`mailto:${settings.email}`} className="mt-6 block text-sm link-u">{settings.email}</a>}
        </div>
      </div>
      <div className="container-x relative">
        <p className="display select-none leading-[0.78] whitespace-nowrap text-bone/[0.06]" style={{ fontSize: `min(22vw, ${Math.round(215 / Math.max(settings.name.length, 5))}vw)` }} aria-hidden>{settings.name}</p>
      </div>
      <div className="container-x relative flex flex-col gap-3 border-t border-bone/10 py-6 text-xs opacity-60 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {settings.name} — Association loi 1901 · {settings.city}</p>
        <p className="eyebrow">{settings.coordinates}</p>
        <div className="flex gap-5">
          <Link href="/mentions-legales" className="link-u">Mentions légales</Link>
          <Link href="/confidentialite" className="link-u">Confidentialité</Link>
          <Link href="/admin" className="link-u">Espace admin</Link>
        </div>
      </div>
    </footer>
  );
}
