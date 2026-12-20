import type { Metadata } from "next";
import { getContent, getSettings } from "@/lib/content";
import { RichText, titleLines } from "@/lib/richtext";
import { PageHero } from "@/components/PageHero";
import { HelloAsso } from "@/components/HelloAsso";
import { SectionLabel } from "@/components/Button";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Adhésion", description: "Adhère à l'association et rejoins un mouvement qui court pour plus que soi." };

export default async function Page() {
  const [settings, texts] = await Promise.all([getSettings(), getContent("texts")]);
  const t = texts.membership;
  return (
    <>
      <PageHero eyebrow="Adhésion" title={titleLines(t.title)} seed={59} intro={t.intro} />
      <section className="bg-bone py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>Pourquoi adhérer</SectionLabel>
            <ul className="mt-8 space-y-8">
              {t.perks.map((p, i) => (
                <Reveal as="li" key={i} delay={i * 0.06} className="flex gap-5">
                  <span className="display text-4xl text-lime [-webkit-text-stroke:1px_var(--color-forest)]">{i + 1}</span>
                  <div><h2 className="display text-2xl text-forest">{p.title}</h2><p className="mt-1 opacity-75">{p.text}</p></div>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7"><HelloAsso settings={settings} kind="membership" soonText={t.soonText} /></div>
        </div>
      </section>
      <section className="bg-mineral py-20 md:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <h2 className="display-md text-forest lg:col-span-4">Questions fréquentes</h2>
          <div className="lg:col-span-7 lg:col-start-6">
            {t.faq.map((f, i) => (
              <details key={i} className="group border-b border-ink/20 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold">
                  {f.title}<span className="text-2xl transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 opacity-75">{f.text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
