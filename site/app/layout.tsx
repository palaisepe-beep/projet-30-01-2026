import type { Metadata, Viewport } from "next";
import { Anton, Caveat, Manrope } from "next/font/google";
import "./globals.css";
import { getContent, getSettings } from "@/lib/content";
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
  const description = s.seoDescription;
  // Accepte le code seul ou la balise <meta ... content="..."> copiée depuis Search Console.
  const raw = (s.googleVerification || "").trim();
  const google = (raw.match(/content=["']([^"']+)["']/)?.[1] ?? raw).trim();
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: `${s.name} — ${s.tagline}`, template: `%s — ${s.name}` },
    description,
    keywords: ["plogging", "course à pied", "running", "ramassage de déchets", "association", "environnement", s.city],
    openGraph: { type: "website", locale: "fr_FR", siteName: s.name, title: `${s.name} — ${s.tagline}`, description },
    twitter: { card: "summary_large_image" },
    alternates: { canonical: "/" },
    ...(google ? { verification: { google } } : {}),
  };
}

export const viewport: Viewport = { themeColor: "#102E25" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [s, texts] = await Promise.all([getSettings(), getContent("texts")]);
  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: s.name,
    alternateName: s.legalName && s.legalName !== s.name ? [s.legalName] : undefined,
    url: `${siteUrl()}/`,
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsOrganization",
    name: s.name,
    sport: "Running",
    logo: `${siteUrl()}/icon1.png`,
    url: siteUrl(),
    email: s.email || undefined,
    address: { "@type": "PostalAddress", addressLocality: s.city, addressCountry: "FR" },
    sameAs: Object.values(s.socials).filter(Boolean),
  };
  return (
    <html lang="fr" className={`${anton.variable} ${manrope.variable} ${caveat.variable}`}>
      <body data-briefs={s.showPhotoBriefs ? "on" : "off"}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {/* Nom du site affiché par Google au-dessus du résultat (au lieu de l'hébergeur). */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }} />
        <Providers>
        <SmoothScroll />
        <Header name={s.name} city={s.city} coordinates={s.coordinates} />
        <main id="contenu">{children}</main>
        <Footer settings={s} t={texts.footer} />
        <CookieNotice />
        </Providers>
      </body>
    </html>
  );
}
