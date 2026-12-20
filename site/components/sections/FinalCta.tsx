import Link from "next/link";
import type { TextItem } from "@/lib/types";
import { titleLines } from "@/lib/richtext";
import { TRACES } from "@/lib/traces";
import { GpsTrace } from "../GpsTrace";
import { LineReveal } from "../Reveal";

export function FinalCta({ title, actions }: { title: string; actions: TextItem[] }) {
  return (
    <section className="relative overflow-hidden bg-lime py-24 text-ink md:py-36">
      <GpsTrace d={TRACES.zig} className="pointer-events-none absolute -top-10 right-0 h-[120%] w-1/2 opacity-30" stroke="var(--color-ink)" width={1.5} />
      <div className="container-x relative">
        <h2 className="display text-[clamp(3.6rem,14vw,15rem)] leading-[0.9]">
          <LineReveal lines={titleLines(title, "text-forest")} />
        </h2>
        <ul className={`mt-16 grid border-t-2 border-ink md:mt-24 ${actions.length >= 3 ? "md:grid-cols-3" : actions.length === 2 ? "md:grid-cols-2" : ""}`}>
          {actions.map((a, i) => (
            <li key={i} className="border-b-2 border-ink md:border-r-2 md:border-b-0 md:last:border-r-0">
              <Link href={a.href || "/"} className="group relative flex h-full flex-col justify-between gap-10 overflow-hidden p-6 md:p-8">
                <span className="absolute inset-0 translate-y-full bg-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0" />
                <span className="relative flex items-center justify-between transition-colors duration-500 group-hover:text-lime">
                  <span className="eyebrow">{String.fromCharCode(65 + i)}</span>
                  <span className="text-2xl transition-transform duration-500 group-hover:-rotate-45">→</span>
                </span>
                <span className="relative transition-colors duration-500 group-hover:text-bone">
                  <span className="display block text-4xl md:text-5xl">{a.title}</span>
                  <span className="mt-3 block opacity-75">{a.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
