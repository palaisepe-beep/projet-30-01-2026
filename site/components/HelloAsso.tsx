import type { Settings } from "@/lib/types";
import { Button } from "./Button";
import { Newsletter } from "./Newsletter";

/**
 * Module HelloAsso, configuré dans l'admin (Réglages → HelloAsso) :
 *  - URL du widget (HelloAsso → Diffuser → Intégrer), affiché directement dans la page ;
 *  - ou, à défaut, URL publique du formulaire (bouton de redirection).
 * Tant que rien n'est renseigné, le visiteur voit un message « bientôt » et peut laisser son e-mail.
 */
export function HelloAsso({ settings, kind, soonText }: { settings: Settings; kind: "membership" | "donation"; soonText: string }) {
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
        <p className="mb-6 text-lg opacity-80">Le paiement est sécurisé et géré par HelloAsso, la plateforme de paiement des associations.</p>
        <Button href={url} external>{label}</Button>
      </div>
    );

  return (
    <div className="grain relative overflow-hidden bg-forest p-8 text-bone md:p-12">
      <p className="eyebrow mb-6 flex items-center gap-3 text-lime"><span className="h-2 w-2 animate-pulse bg-lime" />Bientôt disponible</p>
      <p className="display-sm mb-8">{soonText}</p>
      <div className="relative z-10"><Newsletter /></div>
    </div>
  );
}
