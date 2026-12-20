import { SectionLabel } from "../Button";
import { GpsTrace } from "../GpsTrace";
import { LineReveal, Reveal } from "../Reveal";

const STEPS = [
  { n: "01", t: "Inscris-toi", d: "Choisis une sortie près de chez toi.", hand: "2 minutes chrono" },
  { n: "02", t: "Cours à ton rythme", d: "Rejoins le groupe, quel que soit ton niveau.", hand: "personne n'est laissé derrière" },
  { n: "03", t: "Fais la différence", d: "Participe au ramassage des déchets tout au long du parcours.", hand: "chaque canette compte" },
];

export function Steps() {
  return (
    <section className="relative overflow-hidden bg-mineral py-24 md:py-36">
      <div className="container-x">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6 md:mb-24">
          <div>
            <SectionLabel index="04">Comment participer ?</SectionLabel>
            <h2 className="display-lg mt-6 text-forest"><LineReveal lines={["Trois étapes.", "Zéro excuse."]} /></h2>
          </div>
        </div>
        <div className="relative">
          {/* Tracé qui relie les étapes */}
          <GpsTrace d="M40 60 C 220 60, 260 220, 480 210 S 760 40, 980 120 S 1240 300, 1380 260" viewBox="0 0 1440 320"
            className="pointer-events-none absolute inset-x-0 top-0 hidden h-[320px] w-full lg:block" stroke="var(--color-forest)" width={2} duration={2.6} />
          <ol className="relative grid gap-6 lg:grid-cols-3 lg:gap-10">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 0.12} className={i === 1 ? "lg:mt-32" : i === 2 ? "lg:mt-12" : ""}>
                <div className={`group relative h-full p-8 transition-transform duration-500 hover:-translate-y-2 md:p-10 ${i === 1 ? "bg-forest text-bone" : i === 2 ? "bg-lime text-ink" : "bg-bone text-ink"}`}>
                  <span className={`display block text-[9rem] leading-[0.75] ${i === 1 ? "text-outline-lime" : "text-outline"}`}>{s.n}</span>
                  <h3 className="display mt-8 text-4xl md:text-5xl">{s.t}</h3>
                  <p className="mt-4 text-lg opacity-80">{s.d}</p>
                  <p className="hand mt-8 -rotate-2 text-2xl opacity-80">— {s.hand}</p>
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
