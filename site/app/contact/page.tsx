import type { Metadata } from "next";
import { getSettings } from "@/lib/content";
import { PageHero } from "@/components/PageHero";
import { Form } from "@/components/Form";
import { Socials } from "@/components/Socials";

export const metadata: Metadata = { title: "Contact", description: "Une question, une idée, une proposition ? Écrivez-nous." };

export default async function Page() {
  const s = await getSettings();
  return (
    <>
      <PageHero eyebrow="Contact" title={["On se", <span key="p" className="text-lime">parle ?</span>]} seed={71}
        intro="Une question sur une sortie, une idée de parcours, une proposition de partenariat ou un simple mot d'encouragement : on lit tout." />
      <section className="bg-bone py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <aside className="space-y-10 lg:col-span-4">
            {s.email && <div><p className="eyebrow mb-2 opacity-50">E-mail</p><a href={`mailto:${s.email}`} className="display text-3xl break-all text-forest link-u">{s.email}</a></div>}
            {s.phone && <div><p className="eyebrow mb-2 opacity-50">Téléphone</p><a href={`tel:${s.phone.replace(/\s/g, "")}`} className="text-xl link-u">{s.phone}</a></div>}
            <div><p className="eyebrow mb-2 opacity-50">Basés à</p><p className="text-xl">{s.city}</p><p className="eyebrow mt-1 opacity-50">{s.coordinates}</p></div>
            <div><p className="eyebrow mb-3 opacity-50">Réseaux</p><Socials socials={s.socials} /></div>
          </aside>
          <div className="lg:col-span-7 lg:col-start-6">
            <Form type="contact" submitLabel="Envoyer le message"
              fields={[
                { name: "name", label: "Nom et prénom", required: true, autoComplete: "name" },
                { name: "email", label: "E-mail", type: "email", required: true, autoComplete: "email" },
                { name: "subject", label: "Sujet", type: "select", required: true, full: true, options: ["Une sortie", "L'adhésion", "Un partenariat", "La presse", "Autre chose"] },
                { name: "message", label: "Message", type: "textarea", required: true },
              ]} />
          </div>
        </div>
      </section>
    </>
  );
}
