import type { Metadata } from "next";
import { getContent, getSettings } from "@/lib/content";
import { PageHero } from "@/components/PageHero";
import { PartnerLogos } from "@/components/sections/Partners";
import { Button, SectionLabel } from "@/components/Button";
import { Form } from "@/components/Form";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Nos partenaires", description: "Entreprises, collectivités, écoles, associations : devenez partenaire d'un mouvement sportif et environnemental." };

const OFFERS = [
  { k: "Entreprises", t: "Mécénat & sponsoring", d: "Soutien financier ou en nature (matériel, dotations), visibilité sur nos supports et nos événements, contreparties encadrées par la réglementation du mécénat." },
  { k: "RSE", t: "Sorties sur mesure", d: "Une sortie running & ramassage dédiée à vos équipes : un format fédérateur, sportif et utile, à proximité de vos locaux." },
  { k: "Collectivités", t: "Actions de territoire", d: "Co-organisation d'opérations de nettoyage, appui logistique, sensibilisation des habitants et valorisation des espaces naturels." },
  { k: "Écoles & assos", t: "Projets éducatifs", d: "Interventions auprès des jeunes, événements communs, projets étudiants : construisons ensemble des formats qui leur ressemblent." },
];

export default async function Page() {
  const [partners, settings] = await Promise.all([getContent("partners"), getSettings()]);
  return (
    <>
      <PageHero eyebrow="Nos partenaires" title={["Allons plus loin", <span key="e" className="text-lime">ensemble.</span>]} tone="ink" seed={41}
        intro="Nous construisons un mouvement sportif et environnemental appelé à grandir. Nous cherchons des partenaires qui partagent nos valeurs pour l'accélérer, avec des actions concrètes, visibles et mesurables.">
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="#devenir-partenaire">Proposer un partenariat</Button>
          {settings.partnershipDeckUrl
            ? <Button href={settings.partnershipDeckUrl} variant="ghost-light" external>Télécharger le dossier</Button>
            : <span className="btn btn-ghost-light cursor-not-allowed opacity-50"><span>Dossier de partenariat — bientôt disponible</span></span>}
        </div>
      </PageHero>
      <section className="bg-bone py-20 md:py-32">
        <div className="container-x">
          <SectionLabel>Formats de collaboration</SectionLabel>
          <ul className="mt-10 grid gap-px bg-ink/15 md:grid-cols-2">
            {OFFERS.map((o, i) => (
              <Reveal as="li" key={o.t} delay={(i % 2) * 0.08} className="group bg-bone p-8 transition-colors duration-500 hover:bg-forest hover:text-bone md:p-12">
                <span className="eyebrow opacity-60">{o.k}</span>
                <h2 className="display mt-6 text-4xl md:text-5xl">{o.t}</h2>
                <p className="mt-4 max-w-lg opacity-75">{o.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-mineral py-20 md:py-28">
        <div className="container-x">
          <SectionLabel>Ils nous soutiennent</SectionLabel>
          <p className="mt-4 mb-10 max-w-xl opacity-70">{partners.length ? "Merci à celles et ceux qui rendent nos actions possibles." : "Aucun partenaire pour le moment : les premiers seront mis à l'honneur ici."}</p>
          <PartnerLogos partners={partners} />
        </div>
      </section>
      <section id="devenir-partenaire" className="scroll-mt-24 bg-bone py-20 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel>Devenir partenaire</SectionLabel>
            <h2 className="display-md mt-6 text-forest">Parlons de votre projet.</h2>
            <p className="mt-6 opacity-70">Décrivez-nous votre structure et vos envies : nous revenons vers vous sous une semaine avec une proposition adaptée.</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Form type="partenariat" submitLabel="Envoyer ma demande"
              fields={[
                { name: "organisation", label: "Structure", required: true, autoComplete: "organization" },
                { name: "type", label: "Type de structure", type: "select", required: true, options: ["Entreprise", "Collectivité", "Établissement scolaire", "Association", "Média", "Autre"] },
                { name: "name", label: "Nom et prénom", required: true, autoComplete: "name" },
                { name: "role", label: "Fonction" },
                { name: "email", label: "E-mail professionnel", type: "email", required: true, autoComplete: "email" },
                { name: "phone", label: "Téléphone", type: "tel", autoComplete: "tel" },
                { name: "interest", label: "Format envisagé", type: "select", options: ["Mécénat / sponsoring", "Sortie dédiée à nos équipes (RSE)", "Action de territoire", "Projet éducatif", "Je ne sais pas encore"], full: true },
                { name: "message", label: "Votre projet", type: "textarea", required: true },
              ]} />
          </div>
        </div>
      </section>
    </>
  );
}
