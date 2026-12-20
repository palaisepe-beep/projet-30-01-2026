import { getContent, getSettings, getUpcomingEvents } from "@/lib/content";
import { topoPaths } from "@/lib/geo";
import { formatDate } from "@/lib/format";
import { lines } from "@/lib/richtext";
import { Marquee } from "@/components/Marquee";
import { Hero } from "@/components/sections/Hero";
import { Mission } from "@/components/sections/Mission";
import { Impact } from "@/components/sections/Impact";
import { EventsSection } from "@/components/sections/EventsSection";
import { Steps } from "@/components/sections/Steps";
import { Story } from "@/components/sections/Story";
import { Gallery } from "@/components/sections/Gallery";
import { Partners } from "@/components/sections/Partners";
import { FinalCta } from "@/components/sections/FinalCta";

export default async function Home() {
  const [settings, texts, stats, team, gallery, partners, upcoming] = await Promise.all([
    getSettings(), getContent("texts"), getContent("stats"), getContent("team"), getContent("gallery"), getContent("partners"), getUpcomingEvents(),
  ]);
  const t = texts.home;
  const on = settings.sections;
  const next = upcoming[0];
  return (
    <>
      <Hero settings={settings} t={t} topo={topoPaths({ seed: 9, levels: 22, cx: 720, cy: 380, step: 34 })}
        nextEvent={next ? { label: `${formatDate(next.date)} · ${next.title}`, href: `/evenements/${next.slug}` } : undefined} />
      <Marquee items={lines(t.values)} className="display bg-lime py-4 text-3xl text-ink md:text-4xl" duration={45} separator="●" />
      <Mission settings={settings} t={t} />
      {on.impact && <Impact stats={stats} label={t.impactLabel} title={t.impactTitle} />}
      {on.events && <EventsSection t={t} />}
      {on.steps && <Steps t={t} />}
      {on.story && <Story settings={settings} team={team} t={t} />}
      {on.gallery && gallery.some((g) => g.image.src) && <Gallery items={gallery.slice(0, 9)} label={t.galleryLabel} title={t.galleryTitle} />}
      {on.partners && <Partners partners={partners} settings={settings} t={t} />}
      <FinalCta title={t.ctaTitle} actions={t.ctaActions} />
    </>
  );
}
