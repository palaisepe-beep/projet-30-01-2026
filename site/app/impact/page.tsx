import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { titleLines } from "@/lib/richtext";
import { PageHero } from "@/components/PageHero";
import { Impact } from "@/components/sections/Impact";
import { SectionLabel } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";
import { TRACES } from "@/lib/traces";

export const metadata: Metadata = { title: "Notre impact", description: "Kilomètres parcourus, déchets collectés, participants mobilisés : nos indicateurs publiés en toute transparence." };

export default async function Page() {
  const [stats, texts] = await Promise.all([getContent("stats"), getContent("texts")]);
  const t = texts.impact;
  return (
    <>
      <PageHero eyebrow="Notre impact" title={titleLines(t.title)} trace={TRACES.wave} seed={31} intro={stats.mode === "goals" ? t.introGoals : t.introResults} />
      <Impact stats={stats} label={texts.home.impactLabel} title={texts.home.impactTitle} />
      <section className="bg-bone py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel>Méthodologie</SectionLabel>
            <h2 className="display-md mt-6 text-forest">{t.methodTitle}</h2>
            <p className="mt-6 opacity-70">{t.methodIntro}</p>
          </div>
          <dl className="grid gap-px bg-ink/10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {t.method.map((m, i) => (
              <Reveal key={i} delay={i * 0.06} className="bg-bone p-8">
                <dt className="display text-3xl text-forest">{m.title}</dt>
                <dd className="mt-3 opacity-75">{m.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
      <FinalCta title={texts.home.ctaTitle} actions={texts.home.ctaActions} />
    </>
  );
}
