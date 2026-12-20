import type { ReactNode } from "react";
import { Topo } from "./Topo";
import { GpsTrace } from "./GpsTrace";
import { LineReveal, Reveal } from "./Reveal";

export function PageHero({ eyebrow, title, intro, tone = "forest", seed = 13, trace, children }: {
  eyebrow: string; title: ReactNode[]; intro?: ReactNode; tone?: "forest" | "ink"; seed?: number; trace?: string; children?: ReactNode;
}) {
  return (
    <section className={`grain relative overflow-hidden pt-40 pb-20 text-bone md:pt-52 md:pb-28 ${tone === "forest" ? "bg-forest" : "bg-ink"}`}>
      <Topo seed={seed} className="absolute inset-0 h-full w-full text-lime" opacity={0.13} cx={850} cy={300} />
      {trace && <GpsTrace d={trace} viewBox="0 0 100 100" className="pointer-events-none absolute top-24 right-[5%] hidden h-[70%] w-[35%] md:block" width={2.5} />}
      <div className="container-x relative">
        <p className="eyebrow mb-8 flex items-center gap-3 text-lime"><span className="h-2 w-2 bg-lime" />{eyebrow}</p>
        <h1 className="display-xl max-w-[14ch]"><LineReveal lines={title} /></h1>
        {intro && <Reveal delay={0.3} className="mt-10 max-w-2xl text-lg leading-relaxed text-bone/80 md:text-xl">{intro}</Reveal>}
        {children}
      </div>
    </section>
  );
}
