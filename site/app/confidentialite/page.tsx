import type { Metadata } from "next";
import { getSettings } from "@/lib/content";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = { title: "Politique de confidentialité" };

export default async function Page() {
  const s = await getSettings();
  return (
    <LegalLayout title="Confidentialité">
      <p>Nous collectons le strict minimum de données, uniquement pour faire vivre l&apos;association. Elles ne sont jamais vendues ni cédées.</p>
      <h2>Responsable du traitement</h2>
      <p>{s.legalName} — {s.address} — {s.email}</p>
      <h2>Données collectées et finalités</h2>
      <ul>
        <li><strong>Inscription à une sortie</strong> : prénom, nom, e-mail, téléphone (facultatif), niveau. Finalité : organisation et sécurité de la sortie. Base légale : exécution de la demande.</li>
        <li><strong>Formulaire de contact</strong> : nom, e-mail, message. Finalité : répondre à votre demande. Base légale : intérêt légitime.</li>
        <li><strong>Candidature bénévole</strong> : identité, coordonnées, disponibilités, message. Finalité : gestion du bénévolat. Base légale : consentement.</li>
        <li><strong>Demande de partenariat</strong> : structure, interlocuteur, coordonnées, projet. Finalité : étude de la demande. Base légale : intérêt légitime.</li>
        <li><strong>Newsletter</strong> : adresse e-mail. Finalité : envoi d&apos;informations sur l&apos;association. Base légale : consentement, retirable à tout moment.</li>
        <li><strong>Adhésions et dons</strong> : traités par HelloAsso, qui agit en qualité de responsable de traitement pour le paiement (voir la politique de HelloAsso).</li>
      </ul>
      <h2>Durées de conservation</h2>
      <ul>
        <li>Inscriptions aux sorties : 12 mois après la sortie.</li>
        <li>Contacts, candidatures et demandes de partenariat : 3 ans après le dernier échange.</li>
        <li>Newsletter : jusqu&apos;à la désinscription.</li>
      </ul>
      <h2>Destinataires</h2>
      <p>Seuls les membres du bureau habilités accèdent à vos données, via une interface d&apos;administration protégée par mot de passe. Les éventuels sous-traitants techniques (hébergeur, envoi d&apos;e-mails) sont soumis au RGPD.</p>
      <h2>Cookies et services tiers</h2>
      <p>Ce site n&apos;utilise aucun cookie publicitaire ni outil de mesure d&apos;audience. Un cookie technique est utilisé uniquement pour l&apos;espace d&apos;administration. Les cartes chargent des fonds de carte depuis les serveurs de CARTO / OpenStreetMap ; les modules de paiement sont fournis par HelloAsso.</p>
      <h2>Vos droits</h2>
      <p>Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de limitation, d&apos;opposition et de portabilité de vos données. Pour l&apos;exercer : <a href={`mailto:${s.email}`}>{s.email}</a>. Vous pouvez également introduire une réclamation auprès de la CNIL (cnil.fr).</p>
    </LegalLayout>
  );
}
