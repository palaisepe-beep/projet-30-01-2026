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

## Mise en ligne sur Railway

1. **New Project → Deploy from GitHub repo**, choisir ce dépôt.
2. Dans le service : **Settings → Root Directory** = `site`. Le fichier `site/railway.json` définit déjà les commandes de build et de démarrage.
3. **Ajouter un volume** (clic droit sur le service → *Attach volume*), point de montage : `/data`. C'est là que sont conservés les contenus modifiés dans l'admin, les photos téléversées et les réponses aux formulaires. Sans volume, tout serait perdu à chaque redéploiement.
4. **Variables** :

| Variable | Valeur |
|---|---|
| `DATA_DIR` | `/data` |
| `ADMIN_PASSWORD` | mot de passe de l'admin (12 caractères minimum) |
| `SESSION_SECRET` | chaîne aléatoire de 32+ caractères — `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `NEXT_PUBLIC_SITE_URL` | `https://votre-domaine.fr` |
| *(optionnel)* `RESEND_API_KEY`, `NOTIFY_EMAIL_TO`, `NOTIFY_EMAIL_FROM` | notifications e-mail des formulaires |
| *(optionnel)* `BREVO_API_KEY`, `BREVO_LIST_ID` | synchronisation de la newsletter |

5. **Settings → Networking → Custom Domain** pour brancher le nom de domaine (ajouter l'enregistrement CNAME indiqué chez le registraire).

Au premier démarrage, les contenus du dossier `content/` du dépôt sont copiés dans le volume ; ensuite, **c'est l'admin qui fait foi** : un redéploiement n'écrase jamais vos modifications. Pensez à télécharger régulièrement les exports CSV et, si besoin, une sauvegarde du volume (Railway → Volume → Backups).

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
