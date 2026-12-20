import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { PageHero } from "@/components/PageHero";
import { Impact } from "@/components/sections/Impact";
import { SectionLabel } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";
import { TRACES } from "@/lib/traces";

export const metadata: Metadata = { title: "Notre impact", description: "Kilomètres parcourus, déchets collectés, participants mobilisés : nos indicateurs publiés en toute transparence." };

const METHOD = [
  { t: "Kilomètres", d: "Distance du parcours officiel, multipliée par le nombre de participants présents au départ." },
  { t: "Kilogrammes", d: "Les sacs sont pesés à l'arrivée de chaque sortie, avant d'être confiés à la filière de collecte." },
  { t: "Participants", d: "Personnes présentes au départ, comptées par l'encadrant. Une personne venue trois fois compte trois fois." },
  { t: "Événements", d: "Sorties effectivement organisées (les sorties annulées ne sont pas comptées)." },
];

export default async function Page() {
  const stats = await getContent("stats");
  return (
    <>
      <PageHero eyebrow="Notre impact" title={["Chaque kilo", <span key="c" className="text-lime">compte.</span>]} trace={TRACES.wave} seed={31}
        intro={stats.mode === "goals"
          ? "L'association démarre : voici les objectifs que nous nous fixons pour la première saison. Dès les premières sorties, ces objectifs laisseront place à nos résultats réels, mesurés et publiés ici."
          : "Nos résultats, mesurés sortie après sortie et publiés en toute transparence."} />
      <Impact stats={stats} />
      <section className="bg-bone py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel>Méthodologie</SectionLabel>
            <h2 className="display-md mt-6 text-forest">Des chiffres honnêtes ou rien.</h2>
            <p className="mt-6 opacity-70">Nous ne publions que ce que nous mesurons. Voici comment chaque indicateur est calculé.</p>
          </div>
          <dl className="grid gap-px bg-ink/10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {METHOD.map((m, i) => (
              <Reveal key={m.t} delay={i * 0.06} className="bg-bone p-8">
                <dt className="display text-3xl text-forest">{m.t}</dt>
                <dd className="mt-3 opacity-75">{m.d}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
