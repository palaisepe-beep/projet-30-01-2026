import type { Metadata } from "next";
import { getContent, getSettings } from "@/lib/content";
import { RichText, titleLines } from "@/lib/richtext";
import { PageHero } from "@/components/PageHero";
import { HelloAsso } from "@/components/HelloAsso";
import { SectionLabel } from "@/components/Button";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Faire un don", description: "Soutenez nos actions de course solidaire et de ramassage de déchets." };

export default async function Page() {
  const [settings, texts] = await Promise.all([getSettings(), getContent("texts")]);
  const t = texts.donation;
  return (
    <>
      <PageHero eyebrow="Faire un don" title={titleLines(t.title)} tone="ink" seed={61} intro={t.intro} />
      <section className="bg-bone py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>À quoi sert votre don</SectionLabel>
            <ul className="mt-8 grid gap-px bg-ink/15">
              {t.uses.map((u, i) => (
                <Reveal as="li" key={i} delay={i * 0.06} className="bg-bone py-5">
                  <h2 className="display text-2xl text-forest">{u.title}</h2><p className="opacity-70">{u.text}</p>
                </Reveal>
              ))}
            </ul>
            {t.taxNote && <RichText text={t.taxNote} className="mt-8 text-sm opacity-60" />}
          </div>
          <div className="lg:col-span-6 lg:col-start-7"><HelloAsso settings={settings} kind="donation" soonText={t.soonText} /></div>
        </div>
      </section>
    </>
  );
}
