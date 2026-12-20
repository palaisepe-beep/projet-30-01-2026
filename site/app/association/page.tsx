import type { Metadata } from "next";
import { getContent, getSettings } from "@/lib/content";
import { lines, titleLines } from "@/lib/richtext";
import { TRACES } from "@/lib/traces";
import { PageHero } from "@/components/PageHero";
import { Mission } from "@/components/sections/Mission";
import { Steps } from "@/components/sections/Steps";
import { Story } from "@/components/sections/Story";
import { FinalCta } from "@/components/sections/FinalCta";
import { SectionLabel } from "@/components/Button";
import { LineReveal, Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "L'association", description: "Notre mission, nos valeurs et notre façon de concilier course à pied et protection de l'environnement." };

export default async function Page() {
  const [settings, team, texts] = await Promise.all([getSettings(), getContent("team"), getContent("texts")]);
  const t = texts.association;
  return (
    <>
      <PageHero eyebrow="L'association" title={titleLines(t.title)} trace={TRACES.loop} intro={t.intro} />
      <Mission settings={settings} t={texts.home} />
      <section className="bg-forest py-24 text-bone md:py-36">
        <div className="container-x">
          <SectionLabel className="text-lime">Nos valeurs</SectionLabel>
          <h2 className="display-lg mt-6 mb-16"><LineReveal lines={titleLines(t.valuesTitle)} /></h2>
          <ul className="grid border-t border-l border-bone/15 sm:grid-cols-2 lg:grid-cols-3">
            {t.values.map((v, i) => (
              <Reveal as="li" key={i} delay={(i % 3) * 0.08} className="group relative border-r border-b border-bone/15 p-8 transition-colors duration-500 hover:bg-lime hover:text-ink md:p-10">
                <span className="eyebrow opacity-50">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display mt-10 text-4xl">{v.title}</h3>
                <p className="mt-4 opacity-75">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <Steps t={texts.home} />
      <section className="bg-bone py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>La charte du coureur</SectionLabel>
            <h2 className="display-md mt-6 text-forest">{titleLines(t.charterTitle, "text-forest").map((l, i) => <span key={i} className="block">{l}</span>)}</h2>
            {t.charterNote && <p className="hand mt-6 text-3xl text-forest/70">{t.charterNote}</p>}
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {lines(t.charter).map((c, i) => (
              <Reveal as="li" key={i} delay={i * 0.05} className="flex gap-6 border-b border-ink/15 py-6 text-lg">
                <span className="display text-3xl text-forest">{i + 1}</span><span className="pt-1">{c}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <Story settings={settings} team={team} t={texts.home} />
      <FinalCta title={texts.home.ctaTitle} actions={texts.home.ctaActions} />
    </>
  );
}
