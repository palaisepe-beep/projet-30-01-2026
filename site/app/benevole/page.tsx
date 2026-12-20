import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Form } from "@/components/Form";
import { SectionLabel } from "@/components/Button";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Devenir bénévole", description: "Encadrement, logistique, communication : rejoignez l'équipe bénévole." };

const MISSIONS = [
  { t: "Encadrer une sortie", d: "Ouvrir ou fermer le groupe, veiller à la sécurité, motiver les troupes." },
  { t: "Logistique", d: "Préparer le matériel, peser les sacs, organiser l'évacuation des déchets." },
  { t: "Communication", d: "Photo, vidéo, réseaux sociaux, rédaction : raconter le mouvement." },
  { t: "Partenariats", d: "Démarcher, accueillir et fidéliser nos partenaires." },
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Devenir bénévole" title={["Donne un peu", <span key="t" className="text-lime">de ton temps.</span>]} seed={67}
        intro="Une heure par mois ou une sortie par semaine : chaque coup de main compte. Choisis ta mission, on s'occupe du reste." />
      <section className="bg-bone py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel>Les missions</SectionLabel>
            <ul className="mt-8 space-y-6">
              {MISSIONS.map((m, i) => (
                <Reveal as="li" key={m.t} delay={i * 0.06} className="border-l-4 border-lime pl-5">
                  <h2 className="display text-2xl text-forest">{m.t}</h2><p className="opacity-70">{m.d}</p>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Form type="benevole" submitLabel="Envoyer ma candidature"
              success="Merci pour ta candidature ! Un membre de l'équipe te recontacte très vite pour faire connaissance."
              fields={[
                { name: "firstName", label: "Prénom", required: true, autoComplete: "given-name" },
                { name: "lastName", label: "Nom", required: true, autoComplete: "family-name" },
                { name: "email", label: "E-mail", type: "email", required: true, autoComplete: "email" },
                { name: "phone", label: "Téléphone", type: "tel", autoComplete: "tel" },
                { name: "mission", label: "Mission souhaitée", type: "select", required: true, options: [...MISSIONS.map((m) => m.t), "Peu importe, je suis motivé·e"] },
                { name: "availability", label: "Disponibilités", type: "select", options: ["Quelques heures par mois", "Une sortie par mois", "Plusieurs fois par mois", "Ponctuellement"] },
                { name: "message", label: "Parle-nous de toi", type: "textarea", placeholder: "Tes motivations, tes compétences, tes envies…" },
              ]} />
          </div>
        </div>
      </section>
    </>
  );
}
