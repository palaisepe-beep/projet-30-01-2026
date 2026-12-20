import type { FieldDef } from "./fields";

const T = (path: string, label: string, help?: string): FieldDef => ({ path, label, type: "text", help, wide: true });
const A = (path: string, label: string, help?: string): FieldDef => ({ path, label, type: "textarea", help });
const TITLE_HELP = "Un retour à la ligne = une nouvelle ligne du titre. Entourez un mot d'astérisques (*mot*) pour le mettre en couleur.";
const TITLE = (path: string, label = "Titre") => A(path, label, TITLE_HELP);
const RICH = "Paragraphes séparés par une ligne vide. **gras**, [texte du lien](https://…), « ## » pour un intertitre, « - » pour une liste.";
const EMAIL_HELP = "Envoyé automatiquement à la personne (nécessite Brevo, voir le tableau de bord). Variables : {prenom}, {sortie}, {date}, {heure}, {lieu}, {distance}, {association}. **gras** pour mettre en gras, ligne vide = nouveau paragraphe.";
const ITEMS = (path: string, label: string, extra: FieldDef[] = []): FieldDef => ({
  path, label, type: "list", fields: [T("title", "Titre"), A("text", "Texte"), ...extra],
});

/** Groupes de l'onglet « Textes du site » de l'admin. */
export const TEXT_GROUPS: { key: string; label: string; fields: FieldDef[] }[] = [
  {
    key: "home-hero", label: "Accueil — haut de page", fields: [
      T("home.heroEyebrow", "Surtitre"), TITLE("home.heroTitle", "Titre principal"), A("home.heroSubtitle", "Sous-titre"),
      T("home.heroCtaPrimary", "Bouton principal"), T("home.heroCtaSecondary", "Bouton secondaire"),
      A("home.values", "Bandeau défilant des valeurs", "Une valeur par ligne."),
    ],
  },
  {
    key: "home-mission", label: "Accueil — Mission", fields: [
      T("home.missionLabel", "Étiquette"), TITLE("home.missionTitle"), A("home.missionBody", "Texte", RICH),
      T("home.missionHandNote", "Note manuscrite"), T("home.missionBadgeValue", "Encadré citron — valeur"), T("home.missionBadgeText", "Encadré citron — texte"),
    ],
  },
  {
    key: "home-impact", label: "Accueil — Impact & sorties", fields: [
      T("home.impactLabel", "Impact — étiquette"), TITLE("home.impactTitle", "Impact — titre"),
      T("home.eventsLabel", "Sorties — étiquette"), TITLE("home.eventsTitle", "Sorties — titre"),
      T("home.eventsEmptyTitle", "Message quand aucune sortie n'est programmée — titre"), A("home.eventsEmptyText", "Message quand aucune sortie n'est programmée — texte"),
    ],
  },
  {
    key: "home-steps", label: "Accueil — Comment participer", fields: [
      T("home.stepsLabel", "Étiquette"), TITLE("home.stepsTitle"), ITEMS("home.steps", "Étapes", [T("note", "Note manuscrite")]),
    ],
  },
  {
    key: "home-story", label: "Accueil — Histoire, galerie, partenaires", fields: [
      T("home.storyLabel", "Histoire — étiquette"), TITLE("home.storyTitle", "Histoire — titre"), T("home.storyQuote", "Histoire — citation manuscrite"),
      A("home.storyBody", "Histoire — texte", RICH), T("home.foundersTitle", "Titre du bloc fondateurs"),
      T("home.galleryLabel", "Galerie — étiquette"), TITLE("home.galleryTitle", "Galerie — titre"),
      T("home.partnersLabel", "Partenaires — étiquette"), TITLE("home.partnersTitle", "Partenaires — titre"), A("home.partnersText", "Partenaires — texte"),
      T("home.partnersEmpty", "Partenaires — message tant qu'il n'y en a aucun"),
    ],
  },
  {
    key: "home-cta", label: "Appel à l'action final & pied de page", fields: [
      TITLE("home.ctaTitle", "Grand titre citron"),
      ITEMS("home.ctaActions", "Choix proposés", [T("href", "Lien (ex. /benevole)")]),
      A("footer.marquee", "Bandeau défilant du pied de page", "Un mot par ligne."),
      T("footer.newsletterTitle", "Newsletter — titre"), A("footer.newsletterText", "Newsletter — texte"), T("footer.newsletterSuccess", "Newsletter — message de confirmation"),
    ],
  },
  {
    key: "association", label: "Page L'association", fields: [
      TITLE("association.title"), A("association.intro", "Introduction"), TITLE("association.valuesTitle", "Titre des valeurs"),
      ITEMS("association.values", "Valeurs"), TITLE("association.charterTitle", "Titre de la charte"), T("association.charterNote", "Note manuscrite"),
      A("association.charter", "Règles de la charte", "Une règle par ligne."),
    ],
  },
  {
    key: "events", label: "Page Événements", fields: [
      TITLE("events.title"), A("events.intro", "Introduction"), T("events.kitTitle", "Titre « Dans ton sac »"), ITEMS("events.kit", "Équipement conseillé"),
      A("events.registrationText", "Texte au-dessus du formulaire d'inscription"),
    ],
  },
  {
    key: "impact", label: "Page Impact", fields: [
      TITLE("impact.title"), A("impact.introGoals", "Introduction (mode objectifs)"), A("impact.introResults", "Introduction (mode résultats)"),
      T("impact.methodTitle", "Méthodologie — titre"), A("impact.methodIntro", "Méthodologie — introduction"), ITEMS("impact.method", "Méthodologie — indicateurs"),
    ],
  },
  { key: "team", label: "Page Équipe", fields: [TITLE("team.title"), A("team.intro", "Introduction"), A("team.joinText", "Bandeau « rejoindre l'équipe »", TITLE_HELP)] },
  {
    key: "partners", label: "Page Partenaires", fields: [
      TITLE("partners.title"), A("partners.intro", "Introduction"), ITEMS("partners.offers", "Formats de collaboration", [T("tag", "Étiquette")]),
      T("partners.formTitle", "Formulaire — titre"), A("partners.formText", "Formulaire — texte"),
    ],
  },
  { key: "news", label: "Page Actualités", fields: [TITLE("news.title"), A("news.newsletterTitle", "Bandeau newsletter", TITLE_HELP)] },
  {
    key: "membership", label: "Page Adhésion", fields: [
      TITLE("membership.title"), A("membership.intro", "Introduction"), ITEMS("membership.perks", "Pourquoi adhérer"),
      ITEMS("membership.faq", "Questions fréquentes (titre = question, texte = réponse)"),
      A("membership.soonText", "Message tant que HelloAsso n'est pas connecté"),
    ],
  },
  {
    key: "donation", label: "Page Don", fields: [
      TITLE("donation.title"), A("donation.intro", "Introduction"), ITEMS("donation.uses", "À quoi sert votre don"),
      A("donation.taxNote", "Mention fiscale (laisser vide si l'association n'est pas d'intérêt général)", RICH),
      A("donation.soonText", "Message tant que HelloAsso n'est pas connecté"),
    ],
  },
  { key: "volunteer", label: "Page Bénévolat", fields: [TITLE("volunteer.title"), A("volunteer.intro", "Introduction"), ITEMS("volunteer.missions", "Missions proposées")] },
  { key: "contact", label: "Page Contact", fields: [TITLE("contact.title"), A("contact.intro", "Introduction")] },
  {
    key: "emails", label: "E-mails automatiques", fields: [
      A("emails.signature", "Signature (fin de chaque e-mail)", EMAIL_HELP),
      T("emails.inscriptionSubject", "Inscription à une sortie — objet", EMAIL_HELP), A("emails.inscriptionBody", "Inscription à une sortie — message", EMAIL_HELP),
      T("emails.waitlistSubject", "Liste d'attente — objet"), A("emails.waitlistBody", "Liste d'attente — message"),
      T("emails.newsletterSubject", "Newsletter — objet"), A("emails.newsletterBody", "Newsletter — message"),
      T("emails.benevoleSubject", "Candidature bénévole — objet"), A("emails.benevoleBody", "Candidature bénévole — message"),
      T("emails.contactSubject", "Message de contact — objet"), A("emails.contactBody", "Message de contact — message"),
      T("emails.partenariatSubject", "Demande de partenariat — objet"), A("emails.partenariatBody", "Demande de partenariat — message"),
    ],
  },
  {
    key: "legal", label: "Mentions légales & confidentialité", fields: [
      A("legal.mentions", "Mentions légales", `${RICH} Variables : {{legalName}} {{address}} {{email}} {{rna}} {{siret}} {{publicationDirector}} {{host}} — une ligne dont la variable est vide est masquée.`),
      A("legal.privacy", "Politique de confidentialité", "Mêmes règles que ci-dessus."),
    ],
  },
];
