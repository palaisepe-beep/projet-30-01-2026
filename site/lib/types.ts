// Modèle de contenu du site. Tout est éditable depuis /admin.

export type Media = {
  /** URL de l'image (/media/xxx.jpg après téléversement). Vide = visuel d'attente graphique. */
  src?: string;
  alt: string;
  /** Description du cliché attendu, affichée tant que la photo n'est pas fournie. */
  brief?: string;
};

export type Settings = {
  name: string;
  /** Nom juridique complet (mentions légales). */
  legalName: string;
  tagline: string;
  city: string;
  coordinates: string;
  email: string;
  phone: string;
  address: string;
  rna: string;
  siret: string;
  publicationDirector: string;
  host: string;
  socials: { instagram: string; linkedin: string; tiktok: string };
  helloasso: { membershipUrl: string; donationUrl: string; membershipWidget: string; donationWidget: string };
  partnershipDeckUrl: string;
  seoDescription: string;
  /** Code de vérification Google Search Console (balise meta). */
  googleVerification: string;
  /** Affiche publiquement le brief des photos manquantes (utile en préparation). */
  showPhotoBriefs: boolean;
  /** Sections de la page d'accueil affichées. */
  sections: { impact: boolean; events: boolean; steps: boolean; story: boolean; gallery: boolean; partners: boolean };
  hero: { video: string; image: Media };
  mission: { image: Media };
  story: { image: Media };
};

export type StatsMode = "results" | "goals";

export type Stats = {
  mode: StatsMode;
  /** Libellé de période, ex. « Saison 2026-2027 » ou « Objectifs première année ». */
  periodLabel: string;
  note: string;
  items: { key: string; label: string; unit: string; value: number }[];
  updatedAt: string;
};

export type Level = "Découverte" | "Intermédiaire" | "Confirmé";

export type RunEvent = {
  id: string;
  slug: string;
  title: string;
  date: string; // AAAA-MM-JJ
  time: string; // HH:MM
  meetingPoint: string;
  city: string;
  lat: number;
  lng: number;
  distanceKm: number;
  level: Level;
  places: number;
  description: string;
  /** Tracé : une paire « lat,lng » par ligne. */
  route: string;
  /** Événement d'exemple (badge affiché) à remplacer par un vrai. */
  sample: boolean;
  published: boolean;
};

export type Member = {
  id: string;
  firstName: string;
  role: string;
  bio: string;
  photo: Media;
  placeholder: boolean;
};

export type Partner = {
  id: string;
  name: string;
  category: "Entreprise" | "Collectivité" | "Établissement scolaire" | "Association" | "Média";
  logo: string;
  url: string;
};

export type NewsPost = {
  id: string;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string;
  cover: Media;
  published: boolean;
};

export type GalleryItem = {
  id: string;
  category: "Groupe" | "Paysage" | "Convivialité" | "Ramassage" | "Portrait" | "Avant / Après";
  format: "portrait" | "landscape" | "square" | "wide";
  image: Media;
  /** Pour la catégorie Avant / Après : seconde image (après). */
  after?: Media;
};

export type TextItem = { title: string; text: string; note?: string; href?: string; tag?: string };

/** Tous les textes éditables du site. Convention des titres : une ligne par « retour », *texte* = couleur d'accent. */
export type EmailTexts = {
  signature: string;
  inscriptionSubject: string; inscriptionBody: string;
  waitlistSubject: string; waitlistBody: string;
  newsletterSubject: string; newsletterBody: string;
  benevoleSubject: string; benevoleBody: string;
  contactSubject: string; contactBody: string;
  partenariatSubject: string; partenariatBody: string;
};

export type Texts = {
  emails: EmailTexts;
  home: {
    heroEyebrow: string; heroTitle: string; heroSubtitle: string; heroCtaPrimary: string; heroCtaSecondary: string; values: string;
    missionLabel: string; missionTitle: string; missionBody: string; missionHandNote: string; missionBadgeValue: string; missionBadgeText: string;
    impactLabel: string; impactTitle: string;
    eventsLabel: string; eventsTitle: string; eventsEmptyTitle: string; eventsEmptyText: string;
    stepsLabel: string; stepsTitle: string; steps: TextItem[];
    storyLabel: string; storyTitle: string; storyQuote: string; storyBody: string; foundersTitle: string;
    galleryLabel: string; galleryTitle: string;
    partnersLabel: string; partnersTitle: string; partnersText: string; partnersEmpty: string;
    ctaTitle: string; ctaActions: TextItem[];
  };
  footer: { marquee: string; newsletterTitle: string; newsletterText: string; newsletterSuccess: string };
  association: { title: string; intro: string; valuesTitle: string; values: TextItem[]; charterTitle: string; charterNote: string; charter: string };
  events: { title: string; intro: string; kitTitle: string; kit: TextItem[]; registrationText: string };
  impact: { title: string; introGoals: string; introResults: string; methodTitle: string; methodIntro: string; method: TextItem[] };
  team: { title: string; intro: string; joinText: string };
  partners: { title: string; intro: string; offers: TextItem[]; formTitle: string; formText: string };
  news: { title: string; newsletterTitle: string };
  membership: { title: string; intro: string; perks: TextItem[]; faq: TextItem[]; soonText: string };
  donation: { title: string; intro: string; uses: TextItem[]; taxNote: string; soonText: string };
  volunteer: { title: string; intro: string; missions: TextItem[] };
  contact: { title: string; intro: string };
  legal: { mentions: string; privacy: string };
};

export type ContentMap = {
  texts: Texts;
  settings: Settings;
  stats: Stats;
  events: RunEvent[];
  team: Member[];
  partners: Partner[];
  news: NewsPost[];
  gallery: GalleryItem[];
};

export type ContentKey = keyof ContentMap;
export const CONTENT_KEYS: ContentKey[] = ["texts", "settings", "stats", "events", "team", "partners", "news", "gallery"];
