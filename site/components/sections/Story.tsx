import type { Member, Settings } from "@/lib/types";
import { Button, SectionLabel } from "../Button";
import { Photo } from "../Photo";
import { ImageReveal, LineReveal, Reveal } from "../Reveal";

export function TeamGrid({ team }: { team: Member[] }) {
  return (
    <ul className={`grid gap-x-6 gap-y-14 sm:grid-cols-2 ${team.length <= 2 ? "lg:gap-x-16 xl:max-w-5xl" : "lg:grid-cols-3"}`}>
      {team.map((m, i) => (
        <Reveal as="li" key={m.id} delay={i * 0.1} className={(team.length <= 2 ? i % 2 === 1 : i % 3 === 1) ? "sm:mt-20" : ""}>
          <div className="group">
            <div className="overflow-hidden">
              <Photo media={m.photo} className="aspect-[3/4] w-full transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" tone={i % 2 ? "ink" : "forest"} seed={30 + i} duotone />
            </div>
            <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-current/20 pb-4">
              <h3 className="display text-4xl leading-[0.9]">{m.firstName}</h3>
              <span className="eyebrow text-right opacity-60">{m.role}</span>
            </div>
            <p className={`mt-4 leading-relaxed ${m.placeholder ? "italic opacity-50" : "opacity-80"}`}>{m.bio}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

export function Story({ settings, team }: { settings: Settings; team: Member[] }) {
  return (
    <section className="relative bg-bone py-24 md:py-40">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel index="05">Notre histoire</SectionLabel>
            <h2 className="display-lg mt-6 text-forest"><LineReveal lines={["Une idée simple.", "Une bande", "motivée."]} /></h2>
            <p className="hand mt-6 text-4xl text-forest/80">« Et si on arrêtait de râler pour agir ? »</p>
          </div>
          <Reveal className="space-y-5 text-lg leading-relaxed text-ink/80 lg:col-span-6 lg:col-start-7 lg:pt-16">
            <p>Tout est parti d&apos;un constat partagé par une bande de jeunes coureurs : nos parcours préférés étaient jonchés de déchets, et personne ne semblait s&apos;en charger.</p>
            <p>Plutôt que d&apos;attendre, nous avons décidé d&apos;agir avec ce que nous savions faire : courir, et embarquer du monde avec nous. L&apos;association est née de cette envie d&apos;entreprendre, concrètement, pour notre territoire.</p>
            <p>Notre ambition : faire grandir le mouvement sortie après sortie, ville après ville, pour qu&apos;un jour courir et prendre soin de son environnement aillent naturellement de pair.</p>
          </Reveal>
        </div>
        <ImageReveal className="mt-20">
          <Photo media={settings.story.image} className="aspect-[16/9] w-full md:aspect-[21/9]" cut="corner" seed={17} tone="ink" />
        </ImageReveal>
        <div className="mt-24 mb-10 flex flex-wrap items-end justify-between gap-6">
          <h3 className="display-md text-forest">Les fondateurs</h3>
          <Button href="/equipe" variant="ghost-dark">Toute l&apos;équipe</Button>
        </div>
        <TeamGrid team={team} />
      </div>
    </section>
  );
}
