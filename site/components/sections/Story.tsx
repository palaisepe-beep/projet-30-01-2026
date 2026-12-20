import type { Member, Settings, Texts } from "@/lib/types";
import { RichText, titleLines } from "@/lib/richtext";
import { Button, SectionLabel } from "../Button";
import { Photo } from "../Photo";
import { ImageReveal, LineReveal, Reveal } from "../Reveal";

export function TeamGrid({ team }: { team: Member[] }) {
  return (
    <ul className={`grid gap-x-6 gap-y-14 sm:grid-cols-2 ${team.length <= 2 ? "lg:gap-x-16 xl:max-w-5xl" : "lg:grid-cols-3"}`}>
      {team.map((m, i) => (
        <Reveal as="li" key={m.id} delay={i * 0.1} className={(team.length <= 2 ? i % 2 === 1 : i % 3 === 1) ? "sm:mt-20" : ""}>
          <div className="group">
            <div className="relative">
              {/* Bloc citron qui sort de derrière la photo au survol */}
              <span aria-hidden className="absolute inset-0 bg-lime transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-3 group-hover:translate-y-3" />
              <div className="relative overflow-hidden transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-x-1 group-hover:-translate-y-1">
                <Photo media={m.photo} className="aspect-[3/4] w-full transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" tone={i % 2 ? "ink" : "forest"} seed={30 + i} duotone />
              </div>
            </div>
            <div className="relative mt-6 flex items-baseline justify-between gap-4 border-b border-current/20 pb-4">
              <h3 className="display text-4xl leading-[0.9] transition-colors duration-500 group-hover:text-forest">{m.firstName}</h3>
              <span className="eyebrow text-right opacity-60">{m.role}</span>
              <span aria-hidden className="absolute -bottom-px left-0 h-[3px] w-full origin-left scale-x-0 bg-forest transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
            </div>
            <p className={`mt-4 leading-relaxed ${m.placeholder ? "italic opacity-50" : "opacity-80"}`}>{m.bio}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

export function Story({ settings, team, t }: { settings: Settings; team: Member[]; t: Texts["home"] }) {
  return (
    <section className="relative bg-bone py-24 md:py-40">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel index="05">{t.storyLabel}</SectionLabel>
            <h2 className="display-lg mt-6 text-forest"><LineReveal lines={titleLines(t.storyTitle)} /></h2>
            {t.storyQuote && <p className="hand mt-6 text-4xl text-forest/80">{t.storyQuote}</p>}
          </div>
          <Reveal className="text-lg leading-relaxed text-ink/80 lg:col-span-6 lg:col-start-7 lg:pt-16 [&_p]:mb-5">
            <RichText text={t.storyBody} />
          </Reveal>
        </div>
        <ImageReveal className="mt-20">
          <Photo media={settings.story.image} className="aspect-[16/9] w-full md:aspect-[21/9]" cut="corner" seed={17} tone="ink" />
        </ImageReveal>
        {team.length > 0 && (
          <>
            <div className="mt-24 mb-10 flex flex-wrap items-end justify-between gap-6">
              <h3 className="display-md text-forest">{t.foundersTitle}</h3>
              <Button href="/equipe" variant="ghost-dark">Toute l&apos;équipe</Button>
            </div>
            <TeamGrid team={team} />
          </>
        )}
      </div>
    </section>
  );
}
