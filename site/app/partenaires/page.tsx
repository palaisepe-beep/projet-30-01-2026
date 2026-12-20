import type { Metadata } from "next";
import { getContent, getSettings } from "@/lib/content";
import { RichText, titleLines } from "@/lib/richtext";
import { PageHero } from "@/components/PageHero";
import { PartnerLogos } from "@/components/sections/Partners";
import { Button, SectionLabel } from "@/components/Button";
import { Form } from "@/components/Form";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Nos partenaires", description: "Entreprises, collectivités, écoles, associations : devenez partenaire d'un mouvement sportif et environnemental." };

export default async function Page() {
  const [partners, settings, texts] = await Promise.all([getContent("partners"), getSettings(), getContent("texts")]);
  const t = texts.partners;
  return (
    <>
      <PageHero eyebrow="Nos partenaires" title={titleLines(t.title)} tone="ink" seed={41} intro={t.intro}>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="#devenir-partenaire">Proposer un partenariat</Button>
          {settings.partnershipDeckUrl && <Button href={settings.partnershipDeckUrl} variant="ghost-light" external>Télécharger le dossier</Button>}
        </div>
      </PageHero>
      <section className="bg-bone py-20 md:py-32">
        <div className="container-x">
          <SectionLabel>Formats de collaboration</SectionLabel>
          <ul className="mt-10 grid gap-px bg-ink/15 md:grid-cols-2">
            {t.offers.map((o, i) => (
              <Reveal as="li" key={i} delay={(i % 2) * 0.08} className="group bg-bone p-8 transition-colors duration-500 hover:bg-forest hover:text-bone md:p-12">
                <span className="eyebrow opacity-60">{o.tag}</span>
                <h2 className="display mt-6 text-4xl md:text-5xl">{o.title}</h2>
                <p className="mt-4 max-w-lg opacity-75">{o.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-mineral py-20 md:py-28">
        <div className="container-x">
          <SectionLabel>Ils nous soutiennent</SectionLabel>
          <p className="mt-4 mb-10 max-w-xl opacity-70">{partners.length ? "Merci à celles et ceux qui rendent nos actions possibles." : texts.home.partnersEmpty}</p>
          <PartnerLogos partners={partners} />
        </div>
      </section>
      <section id="devenir-partenaire" className="scroll-mt-24 bg-bone py-20 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel>Devenir partenaire</SectionLabel>
            <h2 className="display-md mt-6 text-forest">{t.formTitle}</h2>
            <p className="mt-6 opacity-70">{t.formText}</p>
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
