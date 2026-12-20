import type { Metadata, Viewport } from "next";
import { Anton, Caveat, Manrope } from "next/font/google";
import "./globals.css";
import { getSettings } from "@/lib/content";
import { siteUrl } from "@/lib/format";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CookieNotice } from "@/components/CookieNotice";
import { Providers } from "@/components/Providers";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], weight: ["600"], variable: "--font-caveat", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  const description = "Association de course à pied et de protection de l'environnement : des sorties running ouvertes à tous, pendant lesquelles on ramasse les déchets du parcours.";
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: `${s.name} — ${s.tagline}`, template: `%s — ${s.name}` },
    description,
    keywords: ["plogging", "course à pied", "running", "ramassage de déchets", "association", "environnement", s.city],
    openGraph: { type: "website", locale: "fr_FR", siteName: s.name, title: `${s.name} — ${s.tagline}`, description },
    twitter: { card: "summary_large_image" },
    alternates: { canonical: "/" },
  };
}

/** Rafraîchit les pages au moins toutes les heures (dates des sorties à venir). */
export const revalidate = 3600;

export const viewport: Viewport = { themeColor: "#102E25" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsOrganization",
    name: s.name,
    sport: "Running",
    url: siteUrl(),
    email: s.email || undefined,
    address: { "@type": "PostalAddress", addressLocality: s.city, addressCountry: "FR" },
    sameAs: Object.values(s.socials).filter(Boolean),
  };
  return (
    <html lang="fr" className={`${anton.variable} ${manrope.variable} ${caveat.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>
        <SmoothScroll />
        <Header name={s.name} city={s.city} coordinates={s.coordinates} />
        <main id="contenu">{children}</main>
        <Footer settings={s} />
        <CookieNotice />
        </Providers>
      </body>
    </html>
  );
}
