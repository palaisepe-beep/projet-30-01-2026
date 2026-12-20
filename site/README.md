# Site de l'association — « Courir pour plus que soi »

Site vitrine et outil de gestion d'une association qui réunit course à pied et ramassage de déchets.

**Stack :** Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · Lenis (défilement fluide) · Leaflet (cartes).

> ⚠️ **Nom provisoire.** « TRACE » est un nom de travail : il se change en un clic dans l'admin (Réglages → Nom de l'association) et se répercute partout (logo, titres, SEO, pied de page).

## Démarrer

```bash
cd site
npm install
npm run dev          # http://localhost:3000
```

Admin : http://localhost:3000/admin. En développement, sans variable d'environnement, le mot de passe est `admin-dev-local`.

## Mise en production

1. Copier `.env.example` en `.env` et renseigner **au minimum** `ADMIN_PASSWORD` (12 caractères min.), `SESSION_SECRET` (32 caractères min.) et `NEXT_PUBLIC_SITE_URL`.
2. `npm run build && npm start`.

**Hébergement :** l'admin enregistre les contenus dans `content/*.json` et les médias / formulaires dans `data/`. Il faut donc un hébergement **avec disque persistant** : VPS, o2switch / Infomaniak (Node.js), Railway, Render (avec disque), Docker… Sur Vercel/Netlify (disque en lecture seule), le site public fonctionne mais l'admin ne peut pas enregistrer : il faudrait brancher une base de données (Supabase, Postgres) ou un CMS headless à la place de `lib/content.ts` et `lib/submissions.ts`.

Pensez à sauvegarder régulièrement les dossiers `content/` et `data/`.

## Ce que l'admin permet de modifier

| Onglet | Contenu |
|---|---|
| Chiffres d'impact | Les 4 indicateurs, en mode **objectifs** (affiché « Objectifs — pas encore des résultats ») ou **résultats** |
| Événements | Date, heure, lieu, coordonnées, distance, niveau, places, description, **tracé GPS** (aperçu en direct) |
| Équipe | Prénom, fonction, présentation, portrait |
| Galerie | Photos par catégorie et format, paires avant / après |
| Partenaires | Nom, catégorie, logo, lien |
| Actualités | Articles (brouillon / publié) |
| Réglages | Nom, coordonnées, mentions légales, réseaux sociaux, HelloAsso, dossier de partenariat (PDF), photos / vidéo d'accueil |
| Demandes reçues | Inscriptions, contacts, bénévoles, partenariats, newsletter — consultation, **export CSV**, suppression (droit à l'effacement) |

Le tableau de bord de l'admin liste ce qu'il reste à compléter avant la mise en ligne.

## Contenus livrés à remplacer (aucune donnée inventée n'est présentée comme réelle)

- **Chiffres d'impact** : affichés comme *objectifs de première saison* ; les valeurs (500 km, 300 kg, 250 participants, 20 événements) sont des **exemples à valider** par le bureau.
- **3 événements d'exemple** à Toulouse, signalés par un badge « Exemple » sur le site.
- **Fondateurs** : fiches « Prénom / Présentation à rédiger » grisées, à compléter.
- **Partenaires** : aucun. Des emplacements « Votre logo ici » invitent à devenir partenaire.
- **Photos** : aucune photo de banque d'images. Chaque emplacement affiche un visuel graphique (courbes de niveau) avec le **brief photo** correspondant, jusqu'au téléversement des vraies images.
- **Mentions légales** : RNA, SIRET, siège, hébergeur, directeur de publication à renseigner.

## Services externes à connecter

| Service | Où | Nécessite |
|---|---|---|
| **HelloAsso** (adhésions, dons) | Admin → Réglages | URL du widget (HelloAsso → Diffuser → Intégrer) ou du formulaire. Tant que rien n'est renseigné, un encart « Module HelloAsso à connecter » s'affiche. |
| **Notifications e-mail** des formulaires | `.env` | Compte [Resend](https://resend.com) : `RESEND_API_KEY`, `NOTIFY_EMAIL_TO`, `NOTIFY_EMAIL_FROM` |
| **Newsletter** | `.env` | Compte Brevo : `BREVO_API_KEY`, `BREVO_LIST_ID` (sinon les inscrits sont stockés et exportables en CSV) |
| **Réseaux sociaux** | Admin → Réglages | URL Instagram, LinkedIn, TikTok (icônes grisées tant qu'elles manquent) |
| **Cartes** | — | Fonds CARTO / OpenStreetMap, sans clé |

## Organisation du code

```
app/                 pages (App Router), API (formulaires, admin), sitemap, robots, image Open Graph
components/          éléments d'interface (Header, Footer, Photo, GpsTrace, Topo, Reveal…)
components/sections/ sections de la page d'accueil réutilisées dans les pages internes
components/admin/    interface d'administration
content/             contenus éditables (JSON)
data/                médias téléversés et réponses aux formulaires (ignorés par git)
lib/                 accès aux contenus, authentification, géométrie des tracés
```

## Direction artistique

- Couleurs : vert forêt `#102E25`, citron `#C5F82A`, blanc cassé `#F5F5EF`, anthracite `#151515`, gris minéral `#DEDFD9` (tokens dans `app/globals.css`).
- Typographies : Anton (titres), Manrope (texte), Caveat (notes manuscrites).
- Motifs : courbes de niveau procédurales (`lib/geo.ts`), tracés GPS animés, coordonnées, grain photographique, découpes (`cut-*`).
- Animations : révélations au défilement, parallaxe, compteurs, bandeaux défilants, transitions de page, menu mobile plein écran. Toutes respectent `prefers-reduced-motion`.

## RGPD & sécurité

- Consentement explicite et horodaté sur chaque formulaire, politique de confidentialité dédiée, aucun traceur publicitaire ni mesure d'audience.
- Admin protégée par mot de passe, session signée (HMAC) en cookie `httpOnly` / `SameSite=Strict`, limitation des tentatives de connexion et des envois de formulaires, pot de miel anti-spam.
