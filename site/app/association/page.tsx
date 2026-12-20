import type { Metadata } from "next";
import { getContent, getSettings } from "@/lib/content";
import { PageHero } from "@/components/PageHero";
import { Mission } from "@/components/sections/Mission";
import { Steps } from "@/components/sections/Steps";
import { Story } from "@/components/sections/Story";
import { FinalCta } from "@/components/sections/FinalCta";
import { SectionLabel } from "@/components/Button";
import { LineReveal, Reveal } from "@/components/Reveal";
import { TRACES } from "@/lib/traces";

export const metadata: Metadata = { title: "L'association", description: "Notre mission, nos valeurs et notre façon de concilier course à pied et protection de l'environnement." };

const VALUES = [
  { t: "Protection de l'environnement", d: "Chaque sortie laisse le parcours plus propre qu'à l'arrivée. Les déchets collectés sont triés et confiés aux filières adaptées." },
  { t: "Dépassement de soi", d: "On vient pour courir un peu plus loin, un peu plus souvent. Et pour découvrir qu'on est capable de plus qu'on ne pensait." },
  { t: "Engagement citoyen", d: "Agir sur son territoire, concrètement, sans attendre que d'autres le fassent à notre place." },
  { t: "Solidarité", d: "Le groupe part ensemble et rentre ensemble. Les plus rapides bouclent, ramassent, attendent : personne n'est laissé derrière." },
  { t: "Jeunesse & initiative", d: "Une association portée par des jeunes qui entreprennent, testent, apprennent et embarquent leur génération." },
  { t: "Sport pour tous", d: "Gratuit ou presque, sans niveau requis, sans matériel spécifique. Une paire de baskets suffit." },
];

const CHARTER = [
  "Je cours à mon rythme et je respecte celui des autres.",
  "Je porte des gants pour ramasser et je ne touche jamais d'objet dangereux (seringues, verre brisé) : je le signale à l'encadrant.",
  "Je respecte le code de la route, les autres usagers et la faune.",
  "Je trie ce que je collecte, selon les consignes données au départ.",
  "Je repars avec mes propres déchets. Toujours.",
];

export default async function Page() {
  const [settings, team] = await Promise.all([getSettings(), getContent("team")]);
  return (
    <>
      <PageHero eyebrow="L'association" title={["Courir.", "Ramasser.", <span key="r" className="text-lime">Recommencer.</span>]} trace={TRACES.loop}
        intro={<>{settings.name} réunit celles et ceux qui veulent faire du sport <em>et</em> du bien autour d&apos;eux. Une association loi 1901, jeune, ouverte à tous, qui transforme chaque sortie running en action concrète pour l&apos;environnement.</>} />
      <Mission settings={settings} />
      <section className="bg-forest py-24 text-bone md:py-36">
        <div className="container-x">
          <SectionLabel className="text-lime">Nos valeurs</SectionLabel>
          <h2 className="display-lg mt-6 mb-16"><LineReveal lines={["Ce qui nous", <span key="f" className="text-lime">fait avancer.</span>]} /></h2>
          <ul className="grid border-t border-l border-bone/15 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal as="li" key={v.t} delay={(i % 3) * 0.08} className="group relative border-r border-b border-bone/15 p-8 transition-colors duration-500 hover:bg-lime hover:text-ink md:p-10">
                <span className="eyebrow opacity-50">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display mt-10 text-4xl">{v.t}</h3>
                <p className="mt-4 opacity-75">{v.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <Steps />
      <section className="bg-bone py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>La charte du coureur</SectionLabel>
            <h2 className="display-md mt-6 text-forest">Cinq règles,<br />zéro trace.</h2>
            <p className="hand mt-6 text-3xl text-forest/70">à lire avant le départ ↓</p>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {CHARTER.map((c, i) => (
              <Reveal as="li" key={i} delay={i * 0.05} className="flex gap-6 border-b border-ink/15 py-6 text-lg">
                <span className="display text-3xl text-forest">{i + 1}</span><span className="pt-1">{c}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <Story settings={settings} team={team} />
      <FinalCta />
    </>
  );
}
