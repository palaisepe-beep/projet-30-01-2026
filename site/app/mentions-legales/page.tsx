import type { Metadata } from "next";
import { getSettings } from "@/lib/content";
import { siteUrl } from "@/lib/format";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = { title: "Mentions légales", robots: { index: false } };

export default async function Page() {
  const s = await getSettings();
  return (
    <LegalLayout title="Mentions légales">
      <h2>Éditeur du site</h2>
      <p>
        {s.legalName}<br />Association régie par la loi du 1er juillet 1901<br />
        Siège : {s.address}<br />
        {s.rna && <>N° RNA : {s.rna}<br /></>}
        {s.siret && <>SIRET : {s.siret}<br /></>}
        Contact : {s.email}
      </p>
      <p>Directeur·rice de la publication : {s.publicationDirector}</p>
      <h2>Hébergement</h2>
      <p>{s.host}</p>
      <h2>Propriété intellectuelle</h2>
      <p>L&apos;ensemble des contenus de ce site ({siteUrl()}) — textes, photographies, logotypes, éléments graphiques — est la propriété de l&apos;association ou de ses auteurs et ne peut être reproduit sans autorisation préalable.</p>
      <h2>Cartographie</h2>
      <p>Fonds de carte © contributeurs OpenStreetMap, rendu © CARTO.</p>
      <h2>Responsabilité</h2>
      <p>L&apos;association s&apos;efforce d&apos;assurer l&apos;exactitude des informations diffusées, notamment les dates et lieux des sorties, qui peuvent être modifiés en fonction des conditions météorologiques ou de sécurité.</p>
    </LegalLayout>
  );
}
