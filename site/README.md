# Site de l'association RUN FOR CLEAN — « Courir pour plus que soi »

Site vitrine et outil de gestion d'une association qui réunit course à pied et ramassage de déchets.

**Stack :** Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · Lenis (défilement fluide) · Leaflet (cartes).

## Démarrer en local

```bash
cd site
npm install
npm run dev          # http://localhost:3000
```

Admin : http://localhost:3000/admin. En développement, sans variable d'environnement, le mot de passe est `admin-dev-local`.

## Mise en ligne gratuite sur Vercel (recommandé)

Le site fonctionne avec la formule gratuite de Vercel (« Hobby »). Les contenus modifiés dans l'admin, les photos et les réponses aux formulaires sont enregistrés dans **Vercel Blob**, le stockage gratuit de Vercel.

1. Sur vercel.com, **Sign Up → Continue with GitHub**.
2. **Add New… → Project**, importer ce dépôt.
3. Dans l'écran d'import, **Root Directory → Edit → `site`**. Le reste est détecté automatiquement (Next.js).
4. **Environment Variables** : ajouter `ADMIN_PASSWORD` = le mot de passe de l'admin (12 caractères minimum). Puis **Deploy**.
5. Une fois déployé : onglet **Storage → Create Database → Blob**, choisir l'accès **Private**, puis **Connect** au projet. Vercel ajoute tout seul les variables du stockage (`BLOB_STORE_ID`, et `BLOB_READ_WRITE_TOKEN` si la case du jeton est cochée : les deux fonctionnent).
6. Onglet **Deployments → ⋯ → Redeploy** pour que le site prenne en compte le stockage.

Le site est en ligne à l'adresse `https://<projet>.vercel.app` ; l'admin est sur `/admin`. Pour un nom de domaine : **Settings → Domains**.

| Variable | Valeur |
|---|---|
| `ADMIN_PASSWORD` | **obligatoire** — mot de passe de l'admin (12 caractères minimum) |
| `BLOB_STORE_ID` / `BLOB_READ_WRITE_TOKEN` | ajoutées automatiquement en reliant le Blob store |
| *(optionnel)* `NEXT_PUBLIC_SITE_URL` | adresse publique si vous branchez un nom de domaine (sinon l'adresse Vercel est utilisée) |
| *(optionnel)* `SESSION_SECRET` | clé de session de 32+ caractères (sinon dérivée du mot de passe ; changer le mot de passe déconnecte l'admin) |
| *(optionnel)* `RESEND_API_KEY`, `NOTIFY_EMAIL_TO`, `NOTIFY_EMAIL_FROM` | notifications e-mail des formulaires |
| *(optionnel)* `BREVO_API_KEY`, `BREVO_LIST_ID` | synchronisation de la newsletter |

**Bon à savoir**
- Tant que l'admin n'a rien modifié, le site affiche les contenus du dossier `content/` du dépôt. Dès la première modification, **c'est l'admin qui fait foi** : un redéploiement n'écrase jamais vos changements.
- Les photos sont automatiquement réduites (2 400 px, WebP) avant l'envoi. Les autres fichiers (PDF, vidéo) sont limités à 4 Mo par la formule gratuite.
- Pensez à télécharger régulièrement les exports CSV des demandes reçues.

## Autre hébergement (serveur Node avec disque)

Sans Vercel Blob, le site enregistre tout sur le disque : dans le dossier indiqué par `DATA_DIR` (un volume persistant), ou dans le projet en local. Exemple sur Railway : Root Directory `site` (le fichier `railway.json` définit les commandes), volume monté sur `/data`, variables `DATA_DIR=/data` et `ADMIN_PASSWORD`.

## Logo

Le logo associe une feuille traversée par un tracé GPS (le symbole) et le nom en capitales penchées. Les fichiers sont dans `public/brand/` et téléchargeables depuis le site (`https://<adresse du site>/brand/<fichier>`) :

| Fichier | Usage |
|---|---|
| `reseaux-sociaux-profil-1080.png` | photo de profil Instagram, TikTok, LinkedIn, HelloAsso (fond vert, symbole citron) |
| `reseaux-sociaux-profil-blanc-1080.png` / `.jpg` | variante fond blanc, symbole vert |
| `reseaux-sociaux-profil-citron-1080.png` | variante fond citron, symbole vert |
| `impression-logo-{vert,citron,blanc,noir}-3000.png` | logo complet (symbole + nom), fond transparent : t-shirts, affiches, dossiers |
| `impression-symbole-{vert,citron,blanc,noir}-3000.png` | symbole seul, fond transparent : stickers, dos de t-shirt, petits formats |
| `horizontal-*.svg`, `empile-*.svg`, `symbole-*.svg` | versions vectorielles (agrandissables à l'infini, pour l'imprimeur) |
| `icone.svg` | icône carrée (onglet du navigateur, écran d'accueil) |

Dans le site, le symbole est dessiné par `components/Mark.tsx` (il prend la couleur du texte autour). Les textes des fichiers sont vectorisés : aucune police n'est nécessaire pour les afficher ou les imprimer.

## Tout se gère depuis l'admin (`/admin`)

| Onglet | Ce qu'on y modifie |
|---|---|
| Tableau de bord | Ce qu'il reste à compléter avant/après la mise en ligne, nombre de demandes reçues |
| **Textes du site** | Tous les titres, paragraphes, listes (étapes, valeurs, FAQ, missions…), messages et pages légales, page par page |
| Chiffres d'impact | Les indicateurs, en mode **objectifs** (affiché « Objectifs — pas encore des résultats ») ou **résultats** |
| Événements | Sorties : date, heure, lieu, coordonnées, distance, niveau, places, description, **tracé GPS** (aperçu en direct) |
| Équipe | Nom, fonction, présentation, portrait |
| Galerie | Photos par catégorie et format, paires avant / après (la section apparaît dès la première photo) |
| Partenaires | Nom, catégorie, logo, lien |
| Actualités | Articles (brouillon / publié) |
| Réglages | Nom, e-mail, mentions légales, réseaux sociaux, HelloAsso, dossier de partenariat (PDF), photos / vidéo d'accueil, sections affichées sur l'accueil, description pour Google |
| Demandes reçues | Inscriptions, contacts, bénévoles, partenariats, newsletter — consultation, **export CSV**, suppression |

**Mise en forme des textes :** dans un titre, chaque retour à la ligne crée une nouvelle ligne et `*mot*` met le mot en couleur. Dans un paragraphe : ligne vide = nouveau paragraphe, `**gras**`, `[lien](https://…)`, `## Intertitre`, `- liste`.

**Éléments masqués tant qu'ils ne sont pas renseignés :** icônes des réseaux sociaux, e-mail et téléphone, bouton du dossier de partenariat, lignes des mentions légales (RNA, SIRET, siège, hébergeur…). Sans HelloAsso, les pages Adhésion et Don affichent « bientôt disponible » avec une inscription à la newsletter. Sans sortie programmée, le site affiche « Les prochaines dates arrivent très bientôt ».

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
