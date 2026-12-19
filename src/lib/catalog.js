/* Helpers partagés : formatage, recherche, horaires et commande WhatsApp. */

export const PRODUCT_IMAGE_FALLBACK = "/images/placeholder-produit.svg";

/**
 * Remplace une photo indisponible par le visuel de secours local.
 * Le drapeau data évite toute boucle si le visuel de secours échoue aussi.
 */
export function handleProductImageError(event) {
  const image = event.currentTarget;
  if (image.dataset.fallbackApplied === "true") return;
  image.dataset.fallbackApplied = "true";
  image.src = PRODUCT_IMAGE_FALLBACK;
}

const DAY_INDEX = {
  sun: 0,
  mon: 1,
  tue: 2,
  wed: 3,
  thu: 4,
  fri: 5,
  sat: 6,
};

export function formatFcfa(amount) {
  const value = Number(amount) || 0;
  const formatted = new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: 0,
  })
    .format(value)
    .replace(/[\u00a0\u202f]/g, " ");

  return `${formatted} FCFA`;
}

export function normalizeText(value = "") {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u00a0\u202f]/g, " ")
    .toLowerCase()
    .trim();
}

export function getInitials(name = "") {
  const words = String(name).trim().split(/\s+/).filter(Boolean);
  if (!words.length) return "FE";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export function shortNeighborhood(neighborhood = "") {
  return String(neighborhood).split(/\s+[—–-]\s+/)[0].trim();
}

export function getBadgeTone(badge = "") {
  const value = normalizeText(badge);
  if (value.includes("%") || value.includes("promo")) return "promo";
  if (
    value.includes("best") ||
    value.includes("populaire") ||
    value.includes("coeur")
  )
    return "popular";
  if (value.includes("derniere") || value.includes("bientot")) return "low";
  if (value.includes("nouveau")) return "new";
  return "stock";
}

function timeToMinutes(value) {
  const [hours, minutes] = String(value || "")
    .split(":")
    .map(Number);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return null;
  return hours * 60 + minutes;
}

/**
 * Calcule le statut d'ouverture dans le fuseau horaire de la boutique.
 * Gère aussi les horaires qui passent minuit.
 */
export function getOpenStatus(hours = {}, date = new Date()) {
  const label = hours.label || "";
  const days = Array.isArray(hours.days) ? hours.days : [];
  const openMinutes = timeToMinutes(hours.opensAt);
  const closeMinutes = timeToMinutes(hours.closesAt);

  if (
    !days.length ||
    openMinutes === null ||
    closeMinutes === null ||
    !hours.timeZone
  ) {
    return { isOpen: false, label: "Fermé", detail: label };
  }

  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: hours.timeZone,
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).formatToParts(date);

    const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
    const day = DAY_INDEX[String(values.weekday).toLowerCase()];
    const minutes = Number(values.hour) * 60 + Number(values.minute);

    if (day === undefined || !Number.isFinite(minutes)) {
      return { isOpen: false, label: "Fermé", detail: label };
    }

    let isOpen = false;

    if (closeMinutes <= openMinutes) {
      // Service de nuit : la fin de service appartient à la veille.
      const beforeClose = minutes < closeMinutes;
      const serviceDay = beforeClose ? (day + 6) % 7 : day;
      isOpen = days.includes(serviceDay) && (minutes >= openMinutes || beforeClose);
    } else {
      isOpen = days.includes(day) && minutes >= openMinutes && minutes < closeMinutes;
    }

    return { isOpen, label: isOpen ? "Ouvert" : "Fermé", detail: label };
  } catch {
    return { isOpen: false, label: "Fermé", detail: label };
  }
}

export function buildOrderMessage(config, items, customer) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.priceFcfa * item.quantity,
    0,
  );

  const lines = [
    `Bonjour ${config.businessName} 👋`,
    "",
    "Je souhaite passer commande. Voici le récapitulatif :",
    "",
    "🛍️ *MA COMMANDE*",
    ...items.map(
      (item) =>
        `• ${item.quantity} × ${item.product.name.replace(
          /[\u00a0\u202f]/g,
          " ",
        )} — ${formatFcfa(
          item.product.priceFcfa * item.quantity,
        )}`,
    ),
    "",
    `Sous-total : *${formatFcfa(subtotal)}*`,
    "",
  ];

  if (customer.deliveryMethod === "Retrait") {
    lines.push(
      "📍 *MODE DE RÉCEPTION* : Retrait",
      `Point de retrait : ${config.pickupPoint}`,
      "",
    );
  } else {
    const location =
      customer.commune === "Autre ville" && customer.otherCity
        ? `${customer.otherCity.trim()} (autre ville)`
        : customer.commune;
    const deliveryDetails = String(config.deliveryFeeNote || "").replace(
      /^Livraison\s*:\s*/i,
      "",
    );

    lines.push(
      "📍 *MODE DE RÉCEPTION* : Livraison",
      `Commune / Quartier : ${location}`,
      `Repère précis : ${customer.landmark}`,
      `Frais de livraison : à confirmer sur WhatsApp — ${deliveryDetails}`,
      "",
    );
  }

  lines.push(
    `💳 *MOYEN DE PAIEMENT* : ${customer.paymentMethod}`,
    `👤 *NOM COMPLET* : ${customer.name}`,
    "",
    "Merci, à très vite !",
  );

  return lines.join("\n");
}

export function buildWhatsAppUrl(number, message) {
  const digits = String(number || "").replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
