import type { Texts } from "@/lib/types";
import { titleLines } from "@/lib/richtext";
import { SectionLabel } from "../Button";
import { GpsTrace } from "../GpsTrace";
import { LineReveal, Reveal } from "../Reveal";

const STYLES = ["bg-bone text-ink", "bg-forest text-bone", "bg-lime text-ink"];

export function Steps({ t }: { t: Texts["home"] }) {
  return (
    <section className="relative overflow-hidden bg-mineral py-24 md:py-36">
      <div className="container-x">
        <div className="mb-16 md:mb-24">
          <SectionLabel index="04">{t.stepsLabel}</SectionLabel>
          <h2 className="display-lg mt-6 text-forest"><LineReveal lines={titleLines(t.stepsTitle)} /></h2>
        </div>
        <div className="relative">
          <GpsTrace d="M40 60 C 220 60, 260 220, 480 210 S 760 40, 980 120 S 1240 300, 1380 260" viewBox="0 0 1440 320"
            className="pointer-events-none absolute inset-x-0 top-0 hidden h-[320px] w-full lg:block" stroke="var(--color-forest)" width={2} duration={2.6} />
          <ol className="relative grid gap-6 lg:grid-cols-3 lg:gap-10">
            {t.steps.map((s, i) => (
              <Reveal as="li" key={i} delay={i * 0.12} className={i % 3 === 1 ? "lg:mt-32" : i % 3 === 2 ? "lg:mt-12" : ""}>
                <div className={`group relative h-full p-8 transition-transform duration-500 hover:-translate-y-2 md:p-10 ${STYLES[i % 3]}`}>
                  <span className={`display block text-[9rem] leading-[0.75] ${i % 3 === 1 ? "text-outline-lime" : "text-outline"}`}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="display mt-8 text-4xl md:text-5xl">{s.title}</h3>
                  <p className="mt-4 text-lg opacity-80">{s.text}</p>
                  {s.note && <p className="hand mt-8 -rotate-2 text-2xl opacity-80">— {s.note}</p>}
                  <span className="absolute top-8 right-8 h-3 w-3 bg-current opacity-80 transition-transform duration-500 group-hover:scale-150" />
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
