import type { Metadata } from "next";
import Link from "next/link";
import { getContent, getPastEvents } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { TRACES } from "@/lib/traces";
import { titleLines } from "@/lib/richtext";
import { PageHero } from "@/components/PageHero";
import { EventsExplorer } from "@/components/EventsExplorer";
import { withPlaces } from "@/components/sections/EventsSection";
import { SectionLabel } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = { title: "Nos événements", description: "Calendrier et carte des prochaines sorties running & ramassage de déchets. Inscription gratuite, tous niveaux." };

export default async function Page() {
  const [events, past, texts] = await Promise.all([withPlaces(), getPastEvents(), getContent("texts")]);
  const t = texts.events;
  return (
    <>
      <PageHero eyebrow="Nos événements" title={titleLines(t.title)} trace={TRACES.zig} seed={23} intro={t.intro} />
      <section className="bg-bone py-20 md:py-28">
        <div className="container-x"><EventsExplorer events={events} emptyTitle={texts.home.eventsEmptyTitle} emptyText={texts.home.eventsEmptyText} /></div>
      </section>
      <section className="bg-mineral py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel>Le jour J</SectionLabel>
            <h2 className="display-md mt-6 text-forest">{t.kitTitle}</h2>
          </div>
          <ul className="grid gap-6 sm:grid-cols-3 lg:col-span-8">
            {t.kit.map((k, i) => (
              <Reveal as="li" key={i} delay={i * 0.08} className="border-t-2 border-forest pt-6">
                <span className="eyebrow opacity-50">0{i + 1}</span>
                <h3 className="display mt-4 text-3xl text-forest">{k.title}</h3>
                <p className="mt-2 opacity-75">{k.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      {past.length > 0 && (
        <section className="bg-bone py-20">
          <div className="container-x">
            <SectionLabel>Sorties passées</SectionLabel>
            <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
              {past.map((e) => (
                <li key={e.id} className="flex flex-wrap items-baseline justify-between gap-4 py-4">
                  <Link href={`/evenements/${e.slug}`} className="display text-2xl link-u">{e.title}</Link>
                  <span className="eyebrow opacity-60">{formatDate(e.date, { day: "numeric", month: "long", year: "numeric" })} · {e.distanceKm} km</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <FinalCta title={texts.home.ctaTitle} actions={texts.home.ctaActions} />
    </>
  );
}
