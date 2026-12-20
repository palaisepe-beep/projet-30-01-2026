import { getContent, getSettings, getUpcomingEvents } from "@/lib/content";
import { topoPaths } from "@/lib/geo";
import { formatDate } from "@/lib/format";
import { Marquee } from "@/components/Marquee";
import { VALUES } from "@/components/nav";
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
  const [settings, stats, team, gallery, partners, upcoming] = await Promise.all([
    getSettings(), getContent("stats"), getContent("team"), getContent("gallery"), getContent("partners"), getUpcomingEvents(),
  ]);
  const next = upcoming[0];
  return (
    <>
      <Hero
        settings={settings}
        topo={topoPaths({ seed: 9, levels: 22, cx: 720, cy: 380, step: 34 })}
        nextEvent={next ? { label: `${formatDate(next.date)} · ${next.title}`, href: `/evenements/${next.slug}` } : undefined}
      />
      <Marquee items={VALUES} className="display bg-lime py-4 text-3xl text-ink md:text-4xl" duration={45} separator="●" />
      <Mission settings={settings} />
      <Impact stats={stats} />
      <EventsSection />
      <Steps />
      <Story settings={settings} team={team} />
      <Gallery items={gallery.slice(0, 7)} />
      <Partners partners={partners} settings={settings} />
      <FinalCta />
    </>
  );
}
