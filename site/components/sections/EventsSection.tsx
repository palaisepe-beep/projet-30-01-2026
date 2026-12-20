import { getUpcomingEvents } from "@/lib/content";
import { registrationsByEvent } from "@/lib/submissions";
import { titleLines } from "@/lib/richtext";
import type { Texts } from "@/lib/types";
import { Button, SectionLabel } from "../Button";
import { EventsExplorer } from "../EventsExplorer";
import { LineReveal } from "../Reveal";

export async function withPlaces() {
  const [events, regs] = await Promise.all([getUpcomingEvents(), registrationsByEvent()]);
  return events.map((e) => ({ ...e, remaining: Math.max(0, e.places - (regs[e.id] ?? 0)) }));
}

export async function EventsSection({ t }: { t: Texts["home"] }) {
  const events = await withPlaces();
  return (
    <section className="bg-bone py-24 md:py-36">
      <div className="container-x">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
          <div>
            <SectionLabel index="03">{t.eventsLabel}</SectionLabel>
            <h2 className="display-lg mt-6 text-forest"><LineReveal lines={titleLines(t.eventsTitle)} /></h2>
          </div>
          {events.length > 0 && <Button href="/evenements" variant="ink">Calendrier complet</Button>}
        </div>
        <EventsExplorer events={events} compact emptyTitle={t.eventsEmptyTitle} emptyText={t.eventsEmptyText} />
      </div>
    </section>
  );
}
