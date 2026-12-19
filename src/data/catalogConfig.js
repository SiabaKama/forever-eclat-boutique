/**
 * ─────────────────────────────────────────────────────────────
 *  CONFIGURATION DU CATALOGUE — FOREVER ÉCLAT BOUTIQUE
 *  Toute la boutique se personnalise depuis ce fichier.
 *  Guide de rebranding express : voir README.md
 * ─────────────────────────────────────────────────────────────
 */

const catalogConfig = {
  // ── Identité ───────────────────────────────────────────────
  businessName: "Forever éclat boutique",
  tagline:
    "Produits Forever Living authentiques — Bien-être, soins & vitalité",
  neighborhood: "Abidjan — Livraison partout en Côte d'Ivoire",
  accentColor: "#111111",
  whatsappNumber: "2250141497704", // Format international, sans "+" ni espaces
  pickupPoint:
    "À Abidjan — le point exact vous est confirmé sur WhatsApp après validation de la commande",

  // ── Informations pratiques ─────────────────────────────────
  deliveryFeeNote:
    "Livraison : 1 000 à 2 500 FCFA selon la commune à Abidjan (retrait ou expédition possible)",
  paymentMethods: ["Wave", "Orange Money", "MTN MoMo", "Cash à la livraison"],
  hours: {
    label: "Lun – Sam · 8h30 à 19h30",
    days: [1, 2, 3, 4, 5, 6], // 0 = dimanche, 1 = lundi… 6 = samedi
    opensAt: "08:30",
    closesAt: "19:30",
    timeZone: "Africa/Abidjan",
  },

  // ── Message d'accueil ──────────────────────────────────────
  hero: {
    eyebrow: "Bien-être · Soins · Vitalité",
    headline: "Votre éclat naturel,",
    headlineAccent: "jour après jour.",
    description:
      "Des essentiels Forever Living pour hydrater, prendre soin de soi et accompagner votre routine : aloès à boire, soins du corps et nutrition, à découvrir à Abidjan et partout en Côte d'Ivoire.",
    ctaLabel: "Découvrir la sélection",
  },

  // ── Filtres & livraison ────────────────────────────────────
  categories: [
    "Tout",
    "Bien-être & Aloe",
    "Soins Visage & Corps",
    "Nutrition & Minceur",
    "Packs & Promos",
  ],
  deliveryZones: [
    "Cocody",
    "Marcory",
    "Plateau",
    "Yopougon",
    "Koumassi",
    "Treichville",
    "Adjamé",
    "Abobo",
    "Port-Bouët",
    "Bingerville",
    "Songon",
    "Autre ville",
  ],

  // ── Note de prudence (affichée en pied de page) ─────────────
  healthNote:
    "Les compléments alimentaires ne remplacent pas une alimentation variée et équilibrée ni un mode de vie sain. En cas de doute, demandez conseil à un professionnel de santé.",

  // ── Produits — 16 photos réelles, 16 fiches ────────────────
  products: [
    {
      id: "aloe-vera-gel-1l",
      name: "Aloe Vera Gel — 1\u00a0L",
      category: "Bien-être & Aloe",
      priceFcfa: 22000,
      badge: "Best-seller",
      format: "1 L",
      description:
        "Gel d'aloès à boire, sans sucre, à savourer frais au quotidien.",
      usage:
        "Secouez la bouteille, servez frais et buvez jusqu'à 120 ml par jour, seul ou avec un jus. À conserver au réfrigérateur après ouverture.",
      imageUrl: "/images/products/1797682428208.jpg",
    },
    {
      id: "aloe-berry-nectar-1l",
      name: "Aloe Berry Nectar — 1\u00a0L",
      category: "Bien-être & Aloe",
      priceFcfa: 22000,
      badge: "Best-seller",
      format: "1 L",
      description:
        "Boisson à l'aloès, à la pomme et à la canneberge, à déguster bien fraîche.",
      usage:
        "Secouez puis servez frais, jusqu'à 120 ml par jour. Réfrigérez après ouverture et consommez rapidement.",
      imageUrl: "/images/products/1797683154702.jpg",
    },
    {
      id: "fields-of-greens-80",
      name: "Fields of Greens — 80\u00a0comprimés",
      category: "Bien-être & Aloe",
      priceFcfa: 11500,
      badge: "Essentiel",
      format: "80 comprimés",
      description:
        "Formule végétale à base d'herbe d'orge, de blé et de luzerne, en comprimés.",
      usage:
        "Prenez les comprimés avec un grand verre d'eau au cours d'un repas, en suivant les indications du fabricant.",
      imageUrl: "/images/products/1797682349204.jpg",
    },
    {
      id: "arctic-sea-120",
      name: "Arctic Sea — 120\u00a0capsules",
      category: "Bien-être & Aloe",
      priceFcfa: 26000,
      badge: "Best-seller",
      format: "120 capsules",
      description:
        "Oméga-3 issus d'huiles de poisson et de calamar, pratiques en capsules.",
      usage:
        "Prenez deux capsules par jour avec un repas, selon les recommandations du fabricant. À tenir hors de portée des enfants.",
      imageUrl: "/images/products/1797682512620.jpg",
    },
    {
      id: "cardiohealth-coq10-30",
      name: "CardioHealth CoQ10 — 30\u00a0sachets",
      category: "Bien-être & Aloe",
      priceFcfa: 29000,
      badge: "Essentiel",
      format: "30 sachets",
      description:
        "Formule CoQ10 en sachets faciles à emporter, pour votre routine bien-être.",
      usage:
        "Versez le contenu d'un sachet dans 200 ml d'eau, mélangez puis buvez de préférence au moment d'un repas.",
      imageUrl: "/images/products/1797683413248.jpg",
    },
    {
      id: "infusion-fleurs-aloes-25",
      name: "Infusion fleur d'aloès — 25\u00a0sachets",
      category: "Bien-être & Aloe",
      priceFcfa: 9500,
      badge: "Essentiel",
      format: "25 sachets",
      description:
        "Infusion sans caféine aux fleurs d'aloès, à savourer chaude ou glacée.",
      usage:
        "Laissez infuser un sachet 3 à 5 minutes dans de l'eau chaude, puis retirez-le. À boire chaude ou glacée, selon votre envie.",
      imageUrl: "/images/products/1797684450070.jpg",
    },
    {
      id: "deodorant-ever-shield",
      name: "Déodorant Ever-Shield — 92\u00a0g",
      category: "Soins Visage & Corps",
      priceFcfa: 7000,
      badge: "Essentiel",
      format: "92,1 g",
      description:
        "Déodorant stick doux au parfum discret, à appliquer sur une peau propre et sèche.",
      usage:
        "Appliquez sur les aisselles propres et sèches. Faites monter le stick en tournant la molette, puis replacez le capuchon après usage.",
      imageUrl: "/images/products/1797683080457.jpg",
    },
    {
      id: "tonique-aloe-activator",
      name: "Tonique Aloe Activator — 130\u00a0ml",
      category: "Soins Visage & Corps",
      priceFcfa: 14000,
      badge: "Best-seller",
      format: "130 ml",
      description:
        "Tonique visage frais à l'aloès, à intégrer à votre rituel de soin matin et soir.",
      usage:
        "Après le nettoyage, appliquez quelques gouttes sur le visage avec un coton, puis poursuivez avec votre soin hydratant.",
      imageUrl: "/images/products/1797683835118.jpg",
    },
    {
      id: "savon-avocat-aloes",
      name: "Savon visage & corps avocat",
      category: "Soins Visage & Corps",
      priceFcfa: 5900,
      oldPriceFcfa: 6500,
      badge: "Promo",
      format: "142 g",
      description:
        "Savon doux au parfum de citron, pour le visage et le corps.",
      usage:
        "Faites mousser avec un peu d'eau, massez délicatement puis rincez. Évitez le contact avec les yeux.",
      imageUrl: "/images/products/1797684045454.jpg",
    },
    {
      id: "savon-liquide-aloes-473",
      name: "Savon liquide aloès — 473\u00a0ml",
      category: "Packs & Promos",
      priceFcfa: 14900,
      oldPriceFcfa: 16500,
      badge: "Promo",
      format: "473 ml",
      description:
        "Savon liquide hydratant à l'aloès pour les mains et le corps.",
      usage:
        "Versez une petite dose dans la main ou sur un gant, faites mousser puis rincez abondamment.",
      imageUrl: "/images/products/1797684140834.jpg",
    },
    {
      id: "collagen-marin-30",
      name: "Collagène marin — 30\u00a0sachets",
      category: "Packs & Promos",
      priceFcfa: 59900,
      oldPriceFcfa: 69000,
      badge: "Promo",
      format: "30 × 15 ml",
      description:
        "Collagène marin enrichi en vitamine C, biotine et zinc, en sachets prêts à boire.",
      usage:
        "Buvez un sachet par jour, de préférence le matin, seul ou mélangé à de l'eau fraîche. Suivez les indications du fabricant.",
      imageUrl: "/images/products/1797683782980.jpg",
    },
    {
      id: "vitolize-homme-60",
      name: "Vitolize Homme — 60\u00a0gélules",
      category: "Nutrition & Minceur",
      priceFcfa: 26000,
      badge: "Essentiel",
      format: "60 gélules",
      description:
        "Complément de vitalité masculine à base de zinc, de sélénium et d'extraits de plantes.",
      usage:
        "Prenez deux gélules par jour avec un verre d'eau, selon les recommandations du fabricant.",
      imageUrl: "/images/products/1797683355499.jpg",
    },
    {
      id: "fastbreak-barre-56",
      name: "FastBreak — barre cacahuète",
      category: "Nutrition & Minceur",
      priceFcfa: 5000,
      badge: "Essentiel",
      format: "56 g",
      description:
        "Barre énergétique croustillante au beurre de cacahuète, à glisser dans le sac.",
      usage:
        "À déguster avant ou après l'effort, ou comme en-cas gourmand au cours de la journée.",
      imageUrl: "/images/products/1797683723492.jpg",
    },
    {
      id: "fab-original-269",
      name: "FAB Original — 269\u00a0ml",
      category: "Packs & Promos",
      priceFcfa: 4500,
      oldPriceFcfa: 5000,
      badge: "Promo",
      format: "269 ml",
      description:
        "Boisson énergisante à l'aloès et aux vitamines ajoutées, à déguster bien fraîche.",
      usage:
        "À boire frais et avec modération, de préférence avant une activité physique. Déconseillée aux enfants et aux femmes enceintes ou allaitantes.",
      imageUrl: "/images/products/1797683505858.jpg",
    },
    {
      id: "fab-x-sans-sucre-250",
      name: "FAB X sans sucre — 250\u00a0ml",
      category: "Nutrition & Minceur",
      priceFcfa: 5000,
      badge: "Essentiel",
      format: "250 ml",
      description:
        "Version sans sucre de la boisson FAB, avec aloès, guarana et vitamines B.",
      usage:
        "À boire frais et avec modération. Contient de la caféine : déconseillée aux enfants et aux femmes enceintes ou allaitantes.",
      imageUrl: "/images/products/1797683618484.jpg",
    },
    {
      id: "programme-c9-9-jours",
      name: "Programme C9 — rituel 9\u00a0jours",
      category: "Packs & Promos",
      priceFcfa: 104500,
      badge: "Best-seller",
      format: "Kit 9 jours",
      description:
        "Kit complet de 9 jours : boissons, fibres et compléments pour une routine encadrée.",
      usage:
        "Suivez le programme de 9 jours tel qu'indiqué dans la notice. À accompagner d'une alimentation équilibrée et d'une bonne hydratation ; demandez conseil en cas de doute.",
      imageUrl: "/images/products/1797683290844.jpg",
    },
  ],
};

export default catalogConfig;
