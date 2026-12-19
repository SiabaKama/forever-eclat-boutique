# Forever éclat boutique — Catalogue WhatsApp

Un catalogue vitrine **mobile-first**, rapide et 100 % statique pour **Forever éclat boutique**, à Abidjan. Les clients découvrent les produits Forever Living, composent leur panier, renseignent leurs informations de réception puis envoient une commande déjà rédigée en français sur WhatsApp.

- **React + Vite**
- **CSS pur**, sans librairie d’interface externe
- **Un seul fichier de configuration** pour la boutique : `src/data/catalogConfig.js`
- **16 produits** associés à **16 photos réelles locales**
- **Thème clair luxe** : fond `#FAFAFA`, surfaces blanches, encre `#111111`, accent champagne `#C5A059`
- **Logo client intégré** dans l’en-tête collant, le pied de page et les icônes du site, avec un repli local automatique
- **PWA installable** avec manifeste, icônes et note « Ajouter à l’écran d’accueil »
- **Commande WhatsApp** pré-remplie : articles, quantités, sous-total, réception, commune, repère, paiement et nom complet
- **Aucun serveur, aucune base de données, aucun paiement en ligne**

Le projet client vit uniquement dans `forever-eclat-boutique/`.

## Aperçu

| Boutique mobile | Panier et commande |
| --- | --- |
| ![Catalogue mobile Forever éclat boutique](docs/preview-mobile.png) | ![Panier et formulaire de commande Forever éclat boutique](docs/preview-cart.png) |

## Démarrage en 30 secondes

Prérequis : Node.js **20.19+** (ou 22.12+).

```bash
cd forever-eclat-boutique
npm install
npm run dev
```

Vite affiche l’adresse locale, généralement `http://localhost:5173`.

Pour contrôler le rendu de production :

```bash
npm run build
npm run preview
```

Le build de production a été vérifié : `npm run build` passe sans erreur.

## Rebrander la boutique en 5 minutes

Tout le contenu client est centralisé. Aucun autre dossier du poste de travail n’est à modifier.

### 1. Régler l’identité dans `src/data/catalogConfig.js`

| Champ | Valeur actuelle | Rôle |
| --- | --- | --- |
| `businessName` | `"Forever éclat boutique"` | Nom affiché, logo, pied de page et reçu WhatsApp |
| `tagline` | `"Produits Forever Living authentiques — Bien-être, soins & vitalité"` | Signature sous le nom |
| `neighborhood` | `"Abidjan — Livraison partout en Côte d'Ivoire"` | Zone de livraison affichée dans l’en-tête et le pied de page |
| `accentColor` | `"#111111"` | Couleur des boutons principaux, états actifs et focus |
| `whatsappNumber` | `"2250141497704"` | Numéro au format international, **sans `+` ni espace** |
| `deliveryFeeNote` | `"Livraison : 1 000 à 2 500 FCFA selon la commune à Abidjan (retrait ou expédition possible)"` | Note de livraison et frais à confirmer |
| `paymentMethods` | `["Wave", "Orange Money", "MTN MoMo", "Cash à la livraison"]` | Moyens de paiement proposés au client |
| `pickupPoint` | `"À Abidjan — le point exact vous est confirmé sur WhatsApp après validation de la commande"` | Instruction affichée pour le mode Retrait |
| `hours` | `"Lun – Sam · 8h30 à 19h30"` | Statut **Ouvert / Fermé** calculé dans le fuseau `Africa/Abidjan` |
| `hero` | eyebrow, titre, accent, description, bouton | Textes du bandeau d’accueil |
| `categories` | `["Tout", "Bien-être & Aloe", "Soins Visage & Corps", "Nutrition & Minceur", "Packs & Promos"]` | Filtres du catalogue |
| `deliveryZones` | Cocody, Marcory, Plateau, Yopougon, Koumassi, Treichville, Adjamé, Abobo, Port-Bouët, Bingerville, Songon, **Autre ville** | Choix du champ **Commune / Quartier** |
| `healthNote` | note de prudence | Affichée en pied de page |
| `products` | 16 fiches | Produits, prix FCFA, catégories, badges, descriptions et modes d’emploi |

Les horaires sont calculés automatiquement, y compris un service qui passerait minuit :

```js
hours: {
  label: "Lun – Sam · 8h30 à 19h30",
  days: [1, 2, 3, 4, 5, 6], // 0 = dimanche, 1 = lundi… 6 = samedi
  opensAt: "08:30",
  closesAt: "19:30",
  timeZone: "Africa/Abidjan",
},
```

### 2. Ajuster les produits

Chaque fiche suit ce format :

```js
{
  id: "aloe-vera-gel-1l",                    // identifiant unique, sans espace
  name: "Aloe Vera Gel — 1 L",
  category: "Bien-être & Aloe",              // doit exister dans categories
  priceFcfa: 22000,                          // nombre, sans espace ni "FCFA"
  oldPriceFcfa: 25000,                       // facultatif : prix barré / promo
  badge: "Best-seller",                      // "Best-seller", "Essentiel" ou "Promo"
  format: "1 L",
  description: "Gel d'aloès à boire, sans sucre, à savourer frais au quotidien.",
  usage: "Secouez la bouteille, servez frais…",
  imageUrl: "/images/products/1797682428208.jpg",
},
```

- Gardez **un `id` unique** par produit : c’est la clé du panier local.
- Gardez **`"Tout"` en premier** dans `categories`.
- Utilisez exactement le même libellé dans `category` et dans `categories`.
- Les badges sont limités à **Best-seller**, **Essentiel** et **Promo**. Le badge `Promo` doit être accompagné d’un `oldPriceFcfa` supérieur au prix actuel.
- `description` sert de résumé court sur la carte et dans la fiche ; `usage` alimente le bloc **Mode d’emploi**.
- Les prix sont affichés au format français avec l’unité **FCFA**. Vérifiez les tarifs avant chaque mise en ligne.
- Les formulations restent descriptives et orientées routine bien-être : pas d’allégation de guérison ni de promesse médicale.

### 3. Remplacer les photos produits

Toutes les photos produits se trouvent dans :

```text
public/images/products/
```

Les **16 fichiers réels** actuellement associés aux **16 fiches** sont :

| Fichier photo | Produit associé |
| --- | --- |
| `1797682349204.jpg` | Fields of Greens — 80 comprimés |
| `1797682428208.jpg` | Aloe Vera Gel — 1 L |
| `1797682512620.jpg` | Arctic Sea — 120 capsules |
| `1797683080457.jpg` | Déodorant Ever-Shield — 92 g |
| `1797683154702.jpg` | Aloe Berry Nectar — 1 L |
| `1797683290844.jpg` | Programme C9 — rituel 9 jours |
| `1797683355499.jpg` | Vitolize Homme — 60 gélules |
| `1797683413248.jpg` | CardioHealth CoQ10 — 30 sachets |
| `1797683505858.jpg` | FAB Original — 269 ml |
| `1797683618484.jpg` | FAB X sans sucre — 250 ml |
| `1797683723492.jpg` | FastBreak — barre cacahuète |
| `1797683782980.jpg` | Collagène marin — 30 sachets |
| `1797683835118.jpg` | Tonique Aloe Activator — 130 ml |
| `1797684045454.jpg` | Savon visage & corps avocat |
| `1797684140834.jpg` | Savon liquide aloès — 473 ml |
| `1797684450070.jpg` | Infusion fleur d’aloès — 25 sachets |

Pour changer de visuel :

1. Déposez une photo locale dans `public/images/products/` (format portrait ou carré, fond clair de préférence, idéalement sous 250 Ko).
2. Mettez à jour `imageUrl` dans la fiche correspondante avec un chemin commençant par `/images/products/`.
3. Gardez **un produit par photo réelle** : le catalogue compte actuellement 16 fiches pour 16 fichiers `.jpg`.
4. Si une photo est supprimée ou renommée par erreur, le composant `src/components/ProductImage.jsx` intercepte `onError` et affiche automatiquement le visuel local de secours `/images/placeholder-produit.svg`.

Deux visuels éditoriaux sont ajoutés en plus des photos produits : `public/images/og-forever-eclat.jpg` pour les partages sociaux et `public/images/placeholder-produit.svg` pour le repli. Aucun ancien SVG de démonstration ne subsiste dans `public/images/`.

### 4. Mettre à jour les métadonnées et l’identité visuelle

- Dans `index.html` : `lang="fr"`, titre, description, `theme-color` à `#FAFAFA`, balises Open Graph et Twitter, lien du manifeste.
- Logo principal : `public/logo.png.jpeg`, fourni par la boutique et affiché dans l’en-tête collant et le pied de page par `src/components/BrandLogo.jsx` (texte alternatif **Forever éclat boutique**, dimensions carrées, `object-fit: contain`). En cas d’échec de chargement, le composant bascule sur le monogramme local `public/favicon.svg`.
- Icônes dérivées du logo : `public/favicon.ico`, `public/icons/logo-favicon-32.png`, `public/icons/logo-apple-touch-icon.png`, `public/icons/logo-192.png`, `public/icons/logo-512.png` et `public/icons/logo-maskable-512.png`.
- Dans `public/manifest.webmanifest` : nom, nom court, description, couleurs et références des icônes `logo-192.png`, `logo-512.png` et `logo-maskable-512.png`.
- Dans `public/images/og-forever-eclat.jpg` : visuel de partage 1200 × 630 px.

Pour changer de logo, remplacez `public/logo.png.jpeg` par une image carrée, puis régénérez les icônes dérivées aux mêmes dimensions et noms. Le logo reste affiché à taille fixe et ne déforme jamais l’image grâce à `object-fit: contain`.

### 5. Tester la commande

Ajoutez un produit au panier, ouvrez **Voir mon panier**, renseignez le nom complet, la commune ou le quartier, le repère précis et le moyen de paiement, puis cliquez sur **Commander sur WhatsApp**.

Le bouton ouvre :

```text
https://wa.me/2250141497704?text=…
```

**Checklist des 5 minutes :** identité et coordonnées → photos et fiches → catégories et badges → métadonnées et icônes → test du panier et du message WhatsApp → `npm run build`.

## Ajouter à l’écran d’accueil

Le catalogue est une **PWA installable** grâce à son manifeste minimal et à ses icônes dérivées du logo : 192 px, 512 px, maskable et Apple Touch.

- **Android — Chrome** : ouvrez l’adresse du site, touchez le menu **⋮**, puis **Ajouter à l’écran d’accueil** ou **Installer l’application**.
- **iPhone — Safari** : ouvrez l’adresse du site, touchez **Partager**, puis **Sur l’écran d’accueil**.
- **Ordinateur — Chrome ou Edge** : utilisez l’icône d’installation dans la barre d’adresse ou le menu **Installer Forever éclat**.

L’installation ajoute un raccourci en plein écran avec le nom **Forever éclat** et le thème clair `#FAFAFA`. Une connexion internet reste nécessaire pour afficher les fiches et ouvrir WhatsApp ; aucun mode hors-ligne n’est promis. L’installation nécessite **HTTPS** : Vercel la fournit automatiquement.

## Déploiement sur Vercel

1. Importez le dépôt ou le dossier dans Vercel.
2. Si le projet est dans un dépôt plus large, indiquez **Root Directory** : `forever-eclat-boutique`.
3. **Framework Preset** : **Vite**.
4. **Install Command** : `npm install`.
5. **Build Command** : `npm run build`.
6. **Output Directory** : `dist`.
7. Cliquez sur **Deploy** puis ouvrez l’adresse HTTPS fournie.
8. Pour un aperçu social optimal, remplacez `/images/og-forever-eclat.jpg` par l’URL absolue de votre domaine dans les balises `og:image` et `twitter:image` de `index.html`.

Le dossier `dist/` peut aussi être envoyé sur Netlify, Cloudflare Pages, GitHub Pages ou tout hébergement statique. Aucun PHP ni serveur Node.js n’est requis en production.

## Fonctionnement de la boutique

### Vitrine

- En-tête **collant** avec logo client, nom, localisation, horaires et statut **Ouvert / Fermé** calculé en direct.
- Bandeau éditorial clair, titre en serif et visuel du produit favori.
- Recherche instantanée sur le nom, la catégorie, la description, le mode d’emploi, le format et le badge.
- Filtres par catégorie : **Tout**, **Bien-être & Aloe**, **Soins Visage & Corps**, **Nutrition & Minceur**, **Packs & Promos**.
- Grille responsive : **2 colonnes sur mobile**, 3 sur tablette, **4 sur desktop**.
- Cartes blanches à filets fins, badges champagne ou noirs, prix FCFA, prix barré pour les promotions.
- Fiche produit en modale : photo, catégorie, prix, format, description, **Mode d’emploi**, livraison, paiements et horaires.
- Barre panier flottante avec **Voir mon panier** dès qu’un article est ajouté.

### Panier et commande

- Tiroir panier persistant : quantités modifiables, suppression des lignes, sous-total et nombre d’articles.
- Panier mémorisé dans `localStorage` sous la clé `forever-eclat-cart:2250141497704`.
- Formulaire français avec validation et focus automatique sur le premier champ à corriger :
  - **Nom complet**
  - **Mode de réception** : `Livraison` ou `Retrait`
  - **Commune / Quartier** : Cocody, Marcory, Plateau, Yopougon, Koumassi, Treichville, Adjamé, Abobo, Port-Bouët, Bingerville, Songon ou **Autre ville**
  - précision libre si **Autre ville** est choisi
  - **Repère précis** pour la livraison
  - **Moyen de paiement** : Wave, Orange Money, MTN MoMo ou Cash à la livraison
- Aucun paiement n’est encaissé par le site : le vendeur confirme les frais et le règlement directement sur WhatsApp.
- Exemple de reçu généré :

```text
Bonjour Forever éclat boutique 👋

Je souhaite passer commande. Voici le récapitulatif :

🛍️ *MA COMMANDE*
• 1 × Aloe Vera Gel — 1 L — 22 000 FCFA

Sous-total : *22 000 FCFA*

📍 *MODE DE RÉCEPTION* : Livraison
Commune / Quartier : Cocody
Repère précis : Immeuble Les Palmiers, en face de la pharmacie
Frais de livraison : à confirmer sur WhatsApp — 1 000 à 2 500 FCFA selon la commune à Abidjan (retrait ou expédition possible)

💳 *MOYEN DE PAIEMENT* : Orange Money
👤 *NOM COMPLET* : Awa Koné

Merci, à très vite !
```

En mode **Retrait**, le reçu remplace le bloc livraison par le mode de réception et le point de retrait à confirmer sur WhatsApp. En mode **Autre ville**, la localité saisie apparaît dans le récapitulatif.

### Accessibilité et confort

- Navigation clavier, focus visible et libellés français explicites.
- Modales et tiroir panier : piège de focus, fermeture avec **Échap**, clic sur le voile et focus rendu à l’élément d’origine.
- Respect de `prefers-reduced-motion`.
- Images avec texte alternatif, dimensions réservées et repli local.
- Contrastes élevés : encre `#111111`, texte secondaire `#555555`, accents champagne utilisés avec parcimonie.

## Structure du projet

```text
forever-eclat-boutique/
├─ public/
│  ├─ icons/                       # icônes PWA et Apple dérivées du logo
│  ├─ logo.png.jpeg                # logo fourni par la boutique
│  ├─ images/
│  │  ├─ products/                 # 16 photos produits réelles (.jpg)
│  │  ├─ og-forever-eclat.jpg      # visuel de partage 1200 × 630
│  │  └─ placeholder-produit.svg   # repli local en cas de photo manquante
│  ├─ favicon.ico                  # favicon multi-tailles dérivé du logo
│  ├─ favicon.svg                  # monogramme local de repli
│  └─ manifest.webmanifest
├─ src/
│  ├─ components/                  # BrandLogo, Header, Hero, ProductCard, ProductImage, CartDrawer…
│  ├─ data/
│  │  └─ catalogConfig.js          # ⭐ configuration client
│  ├─ lib/
│  │  ├─ catalog.js                # formatage FCFA, horaires, reçu WhatsApp, repli image
│  │  └─ useDialogFocus.js         # accessibilité des modales et du tiroir
│  ├─ App.jsx                      # état du catalogue et du panier
│  ├─ main.jsx
│  └─ styles.css                   # thème clair luxe, CSS mobile-first
├─ docs/                           # aperçus pour ce README
├─ index.html
├─ vite.config.js
├─ package.json
└─ README.md
```

## Scripts disponibles

| Commande | Description |
| --- | --- |
| `npm run dev` | Serveur de développement avec rechargement |
| `npm run build` | Build optimisé dans `dist/` |
| `npm run preview` | Prévisualisation du build de production |

## Bon à savoir

- Le panier local est mémorisé par navigateur ; il ne suit pas le client d’un autre appareil.
- Les frais de livraison ne sont pas calculés automatiquement : la fourchette est affichée et le vendeur la confirme sur WhatsApp.
- Le catalogue n’a pas de backend. Pour gérer un stock réel ou un historique de commandes, ajoutez une API (Firebase, Supabase, etc.).
- Les compléments alimentaires présentés ne remplacent pas une alimentation variée et équilibrée ni un mode de vie sain.
- Après toute modification de `catalogConfig.js`, d’une photo, du logo ou d’une icône, relancez `npm run build` avant de redéployer.

Bonnes ventes à Abidjan.
