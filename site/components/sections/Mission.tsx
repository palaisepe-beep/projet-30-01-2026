import type { Settings } from "@/lib/types";
import { Button, SectionLabel } from "../Button";
import { GpsTrace } from "../GpsTrace";
import { TRACES } from "@/lib/traces";
import { Photo } from "../Photo";
import { ImageReveal, LineReveal, Parallax, Reveal } from "../Reveal";

export function Mission({ settings }: { settings: Settings }) {
  return (
    <section id="mission" className="relative overflow-hidden bg-bone py-24 md:py-40">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="relative lg:col-span-6 lg:-ml-12 xl:-ml-24">
          <ImageReveal>
            <Photo media={settings.mission.image} className="aspect-[4/5] w-full md:aspect-[5/6]" cut="notch" seed={5} />
          </ImageReveal>
          <Parallax speed={0.25} className="absolute -right-4 -bottom-10 w-40 md:-right-14 md:w-56">
            <div className="bg-lime p-5 text-ink">
              <span className="display block text-6xl leading-none md:text-7xl">×2</span>
              <span className="eyebrow mt-2 block">Sport + impact, sur un même parcours</span>
            </div>
          </Parallax>
          <p className="hand absolute -top-8 left-6 -rotate-6 text-4xl text-forest md:text-5xl">on ramasse, on repart !</p>
        </div>
        <div className="flex flex-col justify-center lg:col-span-5 lg:col-start-8">
          <SectionLabel index="01">Notre mission</SectionLabel>
          <h2 className="display mt-6 text-[clamp(2.8rem,6.2vw,6.6rem)] text-forest">
            <LineReveal lines={["Et si chaque", "kilomètre", <span key="c">comptait <span className="text-outline [--outline:var(--color-forest)]">double</span> ?</span>]} />
          </h2>
          <Reveal className="mt-10 space-y-5 text-lg leading-relaxed text-ink/80">
            <p>Le principe est simple : on se retrouve, on court ensemble, et on ramasse les déchets croisés en chemin. Gants, sacs et bonne humeur fournis.</p>
            <p>Nous voulons rendre l&apos;engagement écologique <strong className="text-ink">concret, accessible et collectif</strong>. Pas besoin d&apos;être un athlète ni un militant aguerri : chaque sortie est ouverte à tous les niveaux, chacun à son rythme.</p>
            <p>Une heure de sport, quelques kilos de déchets en moins, une communauté qui grandit. C&apos;est ça, courir pour plus que soi.</p>
          </Reveal>
          <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-3">
            <Button href="/association" variant="ink">Notre histoire</Button>
            <Button href="/evenements" variant="ghost-dark">Voir les sorties</Button>
          </Reveal>
        </div>
      </div>
      <GpsTrace d={TRACES.wave} className="absolute right-0 bottom-10 h-24 w-1/2 opacity-60" stroke="var(--color-forest)" width={1.5} dot={false} />
    </section>
  );
}
