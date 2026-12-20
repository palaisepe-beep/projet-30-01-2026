import type { Metadata } from "next";
import { getSettings } from "@/lib/content";
import { PageHero } from "@/components/PageHero";
import { HelloAsso } from "@/components/HelloAsso";
import { SectionLabel } from "@/components/Button";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Faire un don", description: "Soutenez nos actions de course solidaire et de ramassage de déchets." };

const USES = [
  { t: "Matériel de collecte", d: "Gants réutilisables, pinces, sacs, pesons." },
  { t: "Sécurité", d: "Trousse de secours, gilets haute visibilité, assurance." },
  { t: "Sensibilisation", d: "Supports pédagogiques, interventions auprès des jeunes." },
  { t: "Développement", d: "Ouvrir de nouvelles sorties, dans de nouveaux quartiers et de nouvelles villes." },
];

export default async function Page() {
  const settings = await getSettings();
  return (
    <>
      <PageHero eyebrow="Faire un don" title={["Donne de", <span key="e" className="text-lime">l&apos;élan.</span>]} tone="ink" seed={61}
        intro="Chaque don, même modeste, se transforme en sorties organisées, en matériel de collecte et en kilos de déchets retirés de la nature." />
      <section className="bg-bone py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>À quoi sert votre don</SectionLabel>
            <ul className="mt-8 grid gap-px bg-ink/15">
              {USES.map((u, i) => (
                <Reveal as="li" key={u.t} delay={i * 0.06} className="bg-bone py-5">
                  <h2 className="display text-2xl text-forest">{u.t}</h2><p className="opacity-70">{u.d}</p>
                </Reveal>
              ))}
            </ul>
            <p className="mt-8 text-sm opacity-60">
              Réduction d&apos;impôt : si l&apos;association est reconnue d&apos;intérêt général, les dons ouvrent droit à une réduction d&apos;impôt (66 % du montant pour les particuliers, dans la limite de 20 % du revenu imposable). Un reçu fiscal est alors délivré. <strong>Éligibilité à confirmer par l&apos;association.</strong>
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7"><HelloAsso settings={settings} kind="donation" /></div>
        </div>
      </section>
    </>
  );
}
