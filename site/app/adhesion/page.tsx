import type { Metadata } from "next";
import { getSettings } from "@/lib/content";
import { PageHero } from "@/components/PageHero";
import { HelloAsso } from "@/components/HelloAsso";
import { SectionLabel } from "@/components/Button";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Adhésion", description: "Adhère à l'association et rejoins un mouvement qui court pour plus que soi." };

const PERKS = [
  { t: "Tu fais grandir le mouvement", d: "Ton adhésion finance le matériel de collecte, l'assurance et l'organisation des sorties." },
  { t: "Tu as voix au chapitre", d: "Les adhérents votent en assemblée générale et peuvent proposer de nouveaux parcours ou projets." },
  { t: "Tu es couvert·e", d: "L'adhésion permet d'être couvert·e par l'assurance de l'association lors des activités." },
  { t: "Tu fais partie de la bande", d: "Accès aux événements réservés aux adhérents et à la communauté." },
];

const FAQ = [
  { q: "Faut-il adhérer pour participer à une sortie ?", r: "Non : les sorties découverte sont ouvertes à tous. L'adhésion permet de soutenir l'association et de participer à sa vie démocratique." },
  { q: "Combien coûte l'adhésion ?", r: "Le montant est fixé chaque année par l'assemblée générale. Il est indiqué sur le formulaire HelloAsso." },
  { q: "Quel niveau faut-il avoir ?", r: "Aucun. Nos sorties sont pensées pour tous les niveaux, avec des groupes et des allures adaptés." },
  { q: "Mes données sont-elles protégées ?", r: "Oui. Elles ne servent qu'à la gestion de l'association et ne sont jamais revendues. Voir notre politique de confidentialité." },
];

export default async function Page() {
  const settings = await getSettings();
  return (
    <>
      <PageHero eyebrow="Adhésion" title={["Rejoins", <span key="m" className="text-lime">le mouvement.</span>]} seed={59}
        intro="Adhérer, c'est dire : je cours, je ramasse, et je soutiens celles et ceux qui organisent. C'est simple, rapide et sécurisé." />
      <section className="bg-bone py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>Pourquoi adhérer</SectionLabel>
            <ul className="mt-8 space-y-8">
              {PERKS.map((p, i) => (
                <Reveal as="li" key={p.t} delay={i * 0.06} className="flex gap-5">
                  <span className="display text-4xl text-lime [-webkit-text-stroke:1px_var(--color-forest)]">{i + 1}</span>
                  <div><h2 className="display text-2xl text-forest">{p.t}</h2><p className="mt-1 opacity-75">{p.d}</p></div>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7"><HelloAsso settings={settings} kind="membership" /></div>
        </div>
      </section>
      <section className="bg-mineral py-20 md:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <h2 className="display-md text-forest lg:col-span-4">Questions fréquentes</h2>
          <div className="lg:col-span-7 lg:col-start-6">
            {FAQ.map((f) => (
              <details key={f.q} className="group border-b border-ink/20 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold">
                  {f.q}<span className="text-2xl transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 opacity-75">{f.r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
