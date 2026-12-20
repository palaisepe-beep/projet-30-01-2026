import type { Partner, Settings } from "@/lib/types";
import { Button, SectionLabel } from "../Button";
import { LineReveal, Reveal } from "../Reveal";

export function PartnerLogos({ partners }: { partners: Partner[] }) {
  const slots = Math.max(0, 4 - partners.length);
  return (
    <ul className="grid grid-cols-2 border-t border-l border-ink/15 md:grid-cols-4">
      {partners.map((p) => (
        <li key={p.id} className="group relative aspect-[3/2] border-r border-b border-ink/15">
          <a href={p.url || undefined} target="_blank" rel="noopener noreferrer" className="absolute inset-0 grid place-items-center p-8">
            {p.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.logo} alt={p.name} className="max-h-16 w-auto object-contain opacity-70 grayscale transition group-hover:opacity-100 group-hover:grayscale-0" loading="lazy" />
            ) : <span className="display text-2xl">{p.name}</span>}
            <span className="eyebrow absolute bottom-3 left-3 opacity-40">{p.category}</span>
          </a>
        </li>
      ))}
      {Array.from({ length: slots }).map((_, i) => (
        <li key={`s${i}`} className="relative grid aspect-[3/2] place-items-center border-r border-b border-ink/15 p-6 text-center">
          <a href="#devenir-partenaire" className="group">
            <span className="mx-auto mb-3 grid h-10 w-10 place-items-center text-xl ring-1 ring-ink/30 transition group-hover:bg-lime group-hover:ring-lime">+</span>
            <span className="eyebrow opacity-50">Votre logo ici</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Partners({ partners, settings }: { partners: Partner[]; settings: Settings }) {
  return (
    <section className="bg-bone py-24 md:py-36">
      <div className="container-x">
        <div className="mb-14 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel index="07">Nos partenaires</SectionLabel>
            <h2 className="display-lg mt-6 text-forest"><LineReveal lines={["Allons plus loin", "ensemble."]} /></h2>
          </div>
          <Reveal className="flex flex-col justify-end gap-6 lg:col-span-4 lg:col-start-9">
            <p className="text-lg text-ink/75">
              Entreprises, collectivités, établissements scolaires, associations : vous partagez nos valeurs ? Construisons des actions concrètes, visibles et mesurables sur le territoire.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="/partenaires#devenir-partenaire" variant="ink">Devenir partenaire</Button>
              {settings.partnershipDeckUrl ? (
                <Button href={settings.partnershipDeckUrl} variant="ghost-dark" external>Dossier de partenariat</Button>
              ) : (
                <span className="btn btn-ghost-dark cursor-not-allowed opacity-50" title="Le dossier sera bientôt disponible"><span>Dossier — bientôt disponible</span></span>
              )}
            </div>
          </Reveal>
        </div>
        {partners.length === 0 && <p className="eyebrow mb-4 opacity-60">Nos premiers partenaires arrivent. Et si c&apos;était vous ?</p>}
        <PartnerLogos partners={partners} />
      </div>
    </section>
  );
}
