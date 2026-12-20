import type { Settings } from "@/lib/types";
import { Button } from "./Button";

/**
 * Module HelloAsso. Renseigner dans l'admin (Réglages) :
 *  - l'URL du widget (onglet « Intégrer » du formulaire HelloAsso, lien commençant par https://www.helloasso.com/associations/.../widget)
 *  - ou, à défaut, l'URL publique du formulaire (bouton de redirection).
 */
export function HelloAsso({ settings, kind }: { settings: Settings; kind: "membership" | "donation" }) {
  const widget = kind === "membership" ? settings.helloasso.membershipWidget : settings.helloasso.donationWidget;
  const url = kind === "membership" ? settings.helloasso.membershipUrl : settings.helloasso.donationUrl;
  const label = kind === "membership" ? "Adhérer sur HelloAsso" : "Faire un don sur HelloAsso";

  if (widget && /^https:\/\/www\.helloasso\.com\//.test(widget))
    return (
      <div className="bg-white">
        <iframe title={label} src={widget} className="h-[900px] w-full border-0" allow="payment" loading="lazy" />
      </div>
    );

  if (url)
    return (
      <div className="bg-forest p-8 text-bone md:p-12">
        <p className="mb-6 text-lg opacity-80">Le paiement est sécurisé et géré par HelloAsso, la plateforme de paiement des associations. 100 % de votre contribution nous est reversée.</p>
        <Button href={url} external>{label}</Button>
      </div>
    );

  return (
    <div className="border-2 border-dashed border-forest/40 p-8 md:p-12">
      <p className="eyebrow mb-4 inline-block bg-lime px-2 py-1 text-ink">Connexion requise</p>
      <p className="display-sm mb-4 text-forest">Module HelloAsso à connecter</p>
      <p className="mb-4 opacity-75">
        {kind === "membership" ? "Les adhésions en ligne" : "Les dons en ligne"} seront disponibles dès que le compte HelloAsso de l&apos;association sera relié au site.
      </p>
      <ol className="mb-6 list-decimal space-y-1 pl-5 text-sm opacity-70">
        <li>Créer le formulaire {kind === "membership" ? "« Adhésion »" : "« Don »"} sur helloasso.com.</li>
        <li>Copier le lien du widget (onglet « Diffuser » → « Intégrer ») ou l&apos;URL publique.</li>
        <li>Le coller dans l&apos;admin → Réglages → HelloAsso.</li>
      </ol>
      <Button href="/contact" variant="ink">En attendant, nous écrire</Button>
    </div>
  );
}
