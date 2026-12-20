import type { Stats } from "@/lib/types";
import { titleLines } from "@/lib/richtext";
import { formatDate } from "@/lib/format";
import { SectionLabel } from "../Button";
import { Counter } from "../Counter";
import { Topo } from "../Topo";
import { LineReveal, Reveal } from "../Reveal";

export function Impact({ stats, withIntro = true, label = "Notre impact", title = "Des chiffres\n*qui se méritent.*" }: { stats: Stats; withIntro?: boolean; label?: string; title?: string }) {
  const goals = stats.mode === "goals";
  return (
    <section className="grain relative overflow-hidden bg-forest py-24 text-bone md:py-36">
      <Topo seed={42} className="absolute inset-0 h-full w-full text-lime" opacity={0.1} cx={800} cy={200} />
      <div className="container-x relative">
        {withIntro && (
          <div className="mb-16 grid gap-8 md:mb-24 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionLabel index="02" className="text-lime">{label}</SectionLabel>
              <h2 className="display-lg mt-6"><LineReveal lines={titleLines(title)} /></h2>
            </div>
            <Reveal className="flex flex-col justify-end lg:col-span-4 lg:col-start-9">
              <span className={`eyebrow mb-4 inline-flex w-fit items-center gap-2 px-3 py-2 ${goals ? "bg-lime text-ink" : "ring-1 ring-lime text-lime"}`}>
                {goals ? "◎ Objectifs — pas encore des résultats" : "● Résultats mesurés"} · {stats.periodLabel}
              </span>
              <p className="text-bone/70">{stats.note}</p>
            </Reveal>
          </div>
        )}
        <ul className="grid border-t border-bone/15 sm:grid-cols-2">
          {stats.items.map((s, i) => (
            <Reveal as="li" key={s.key} delay={i * 0.08}
              className={`group relative border-b border-bone/15 py-10 sm:py-14 ${i % 2 === 0 ? "sm:border-r sm:pr-10" : "sm:pl-10"}`}>
              <span className="eyebrow text-bone/50">{String(i + 1).padStart(2, "0")} — {goals ? "Objectif" : "Total"}</span>
              <p className="display mt-4 text-[clamp(4.5rem,13vw,11rem)] leading-[0.8] text-lime">
                {goals && <span className="mr-2 align-top text-[0.35em] text-lime/60">≥</span>}
                <Counter value={s.value} />
                {s.unit && <span className="ml-2 text-[0.3em] text-bone">{s.unit}</span>}
              </p>
              <p className="mt-4 max-w-xs text-lg font-semibold">{s.label}</p>
            </Reveal>
          ))}
        </ul>
        <p className="eyebrow mt-8 text-bone/40">Mise à jour : {formatDate(stats.updatedAt, { day: "numeric", month: "long", year: "numeric" })}</p>
      </div>
    </section>
  );
}
