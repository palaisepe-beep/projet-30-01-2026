import type { Settings } from "./types";
import { siteUrl } from "./format";

/** Variables utilisables dans les textes légaux : {{legalName}}, {{email}}… (ligne masquée si la valeur est vide). */
export function legalVars(s: Settings): Record<string, string> {
  return {
    name: s.name, legalName: s.legalName, address: s.address, email: s.email, phone: s.phone, rna: s.rna, siret: s.siret,
    publicationDirector: s.publicationDirector, host: s.host, city: s.city, siteUrl: siteUrl(),
  };
}
