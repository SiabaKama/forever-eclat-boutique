import { useEffect, useMemo, useRef, useState } from "react";
import catalogConfig from "./data/catalogConfig";
import {
  buildWhatsAppUrl,
  getOpenStatus,
  normalizeText,
} from "./lib/catalog";
import BrandLogo from "./components/BrandLogo";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";
import CartDrawer from "./components/CartDrawer";
import CartBar from "./components/CartBar";
import Toast from "./components/Toast";
import {
  CreditCardIcon,
  PinIcon,
  SearchIcon,
  SparkleIcon,
  TruckIcon,
  WhatsAppIcon,
  XIcon,
} from "./components/Icons";

const config = catalogConfig;
const STORAGE_KEY = `forever-eclat-cart:${config.whatsappNumber}`;

function readStoredCart() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    if (!stored || typeof stored !== "object" || Array.isArray(stored)) return {};

    const validProducts = new Set(config.products.map((product) => product.id));
    return Object.fromEntries(
      Object.entries(stored).filter(
        ([id, quantity]) =>
          validProducts.has(id) &&
          Number.isInteger(quantity) &&
          quantity > 0 &&
          quantity <= 99,
      ),
    );
  } catch {
    return {};
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState("Tout");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState(readStoredCart);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [now, setNow] = useState(() => new Date());
  const toastTimer = useRef(null);

  const status = useMemo(() => getOpenStatus(config.hours, now), [now]);
  const featuredProduct = config.products[0] || null;

  const cartItems = useMemo(
    () =>
      config.products.flatMap((product) => {
        const quantity = cart[product.id] || 0;
        return quantity > 0 ? [{ product, quantity }] : [];
      }),
    [cart],
  );

  const itemCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) => sum + item.product.priceFcfa * item.quantity,
        0,
      ),
    [cartItems],
  );

  const filteredProducts = useMemo(() => {
    const search = normalizeText(searchQuery);
    return config.products.filter((product) => {
      const matchesCategory =
        activeCategory === "Tout" || product.category === activeCategory;
      if (!matchesCategory) return false;
      if (!search) return true;

      return normalizeText(
        `${product.name} ${product.category} ${product.description} ${
          product.usage || ""
        } ${product.format || ""} ${product.badge}`,
      ).includes(search);
    });
  }, [activeCategory, searchQuery]);

  const contactUrl = useMemo(
    () =>
      buildWhatsAppUrl(
        config.whatsappNumber,
        `Bonjour ${config.businessName}, j'aimerais avoir quelques informations sur vos produits.`,
      ),
    [],
  );

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Le panier reste fonctionnel si le stockage local est indisponible.
    }
  }, [cart]);

  useEffect(() => {
    document.documentElement.style.setProperty("--accent", config.accentColor);
    document.title = `${config.businessName} — ${config.tagline}`;
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        "content",
        `${config.businessName} à Abidjan : ${config.tagline}. Commandez sur WhatsApp. ${config.deliveryFeeNote}.`,
      );
    }
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute("content", "#FAFAFA");
  }, []);

  useEffect(
    () => () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    },
    [],
  );

  const hasOverlay = Boolean(selectedProduct) || isCartOpen;

  useEffect(() => {
    if (!hasOverlay) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [hasOverlay]);

  function notify(message) {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = window.setTimeout(() => setToast(""), 2400);
  }

  function addItem(productId) {
    const product = config.products.find((item) => item.id === productId);
    setCart((current) => ({
      ...current,
      [productId]: Math.min((current[productId] || 0) + 1, 99),
    }));
    if (product) notify(`${product.name} a été ajouté au panier`);
  }

  function incrementItem(productId) {
    setCart((current) => ({
      ...current,
      [productId]: Math.min((current[productId] || 0) + 1, 99),
    }));
  }

  function decrementItem(productId) {
    setCart((current) => {
      const nextQuantity = (current[productId] || 0) - 1;
      const next = { ...current };
      if (nextQuantity <= 0) delete next[productId];
      else next[productId] = nextQuantity;
      return next;
    });
  }

  function removeItem(productId) {
    setCart((current) => {
      const next = { ...current };
      delete next[productId];
      return next;
    });
  }

  function openProduct(product) {
    setSelectedProduct(product);
  }

  function openCart() {
    setSelectedProduct(null);
    setIsCartOpen(true);
  }

  function resetFilters() {
    setActiveCategory("Tout");
    setSearchQuery("");
  }

  function browseFromCart() {
    setIsCartOpen(false);
    window.setTimeout(() => {
      document
        .getElementById("catalogue")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }

  return (
    <div className="app" id="top" style={{ "--accent": config.accentColor }}>
      <Header
        config={config}
        status={status}
        cartCount={itemCount}
        onOpenCart={openCart}
      />

      <main>
        <div className="page-shell">
          <Hero
            config={config}
            status={status}
            featuredProduct={featuredProduct}
            onOpenProduct={openProduct}
          />
        </div>

        <section
          className="catalogue page-shell"
          id="catalogue"
          aria-labelledby="catalogue-title"
        >
          <div className="catalogue-heading">
            <div>
              <p className="section-kicker">
                <SparkleIcon size={12} />
                La sélection
              </p>
              <h2 id="catalogue-title">
                {activeCategory === "Tout" ? "Nos essentiels" : activeCategory}
              </h2>
            </div>
            <p className="result-count" aria-live="polite">
              {filteredProducts.length} produit
              {filteredProducts.length > 1 ? "s" : ""}
            </p>
          </div>

          <div className="catalogue-controls">
            <div className="search-box">
              <SearchIcon size={19} />
              <label className="sr-only" htmlFor="catalog-search">
                Rechercher un produit
              </label>
              <input
                id="catalog-search"
                type="search"
                inputMode="search"
                placeholder="Rechercher un gel, un soin, une infusion…"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                autoComplete="off"
              />
              {searchQuery ? (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setSearchQuery("")}
                  aria-label="Effacer la recherche"
                >
                  <XIcon size={15} />
                </button>
              ) : null}
            </div>

            <div
              className="category-scroller"
              role="group"
              aria-label="Filtrer par catégorie"
            >
              {config.categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`category-pill ${
                    activeCategory === category ? "is-active" : ""
                  }`.trim()}
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  quantity={cart[product.id] || 0}
                  onAdd={addItem}
                  onIncrement={incrementItem}
                  onDecrement={decrementItem}
                  onOpen={openProduct}
                />
              ))}
            </div>
          ) : (
            <div className="empty-results">
              <span className="empty-results__icon" aria-hidden="true">
                <SearchIcon size={26} />
              </span>
              <h3>Aucun produit trouvé</h3>
              <p>
                Essayez un autre mot-clé ou parcourez toutes les catégories de
                la boutique.
              </p>
              <button
                type="button"
                className="ghost-button"
                onClick={resetFilters}
              >
                Effacer les filtres
              </button>
            </div>
          )}
        </section>

        <section
          className="service-strip page-shell"
          aria-label="Informations pratiques"
        >
          <article className="service-card">
            <span className="service-card__icon" aria-hidden="true">
              <TruckIcon size={21} />
            </span>
            <div>
              <h3>Livraison en Côte d'Ivoire</h3>
              <p>{config.deliveryFeeNote}</p>
            </div>
          </article>

          <article className="service-card">
            <span className="service-card__icon" aria-hidden="true">
              <CreditCardIcon size={21} />
            </span>
            <div>
              <h3>Paiement flexible</h3>
              <p>{config.paymentMethods.join(" · ")}</p>
            </div>
          </article>

          <article className="service-card">
            <span className="service-card__icon" aria-hidden="true">
              <WhatsAppIcon size={21} />
            </span>
            <div>
              <h3>Commande simple sur WhatsApp</h3>
              <p>
                Votre panier et vos coordonnées sont repris dans un message
                prêt à envoyer.
              </p>
            </div>
          </article>
        </section>

        <section className="page-shell">
          <div className="contact-banner">
            <div className="contact-banner__copy">
              <p className="section-kicker section-kicker--light">
                À votre écoute
              </p>
              <h2>Un conseil avant de choisir ?</h2>
              <p>
                Disponibilité, utilisation ou livraison : écrivez-nous sur
                WhatsApp. Nous vous répondons avec plaisir pendant nos horaires
                d'ouverture.
              </p>
            </div>
            <a
              className="contact-button"
              href={contactUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={19} />
              Discuter sur WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell site-footer__inner">
          <div className="footer-brand">
            <BrandLogo
              className="footer-logo"
              width="80"
              height="80"
              loading="lazy"
              decoding="async"
            />
            <div>
              <strong>{config.businessName}</strong>
              <p>{config.tagline}</p>
            </div>
          </div>

          <div className="footer-info">
            <p>
              <PinIcon size={14} />
              <span>{config.neighborhood}</span>
            </p>
            <p>{config.hours.label}</p>
            <p>Prix affichés en FCFA</p>
          </div>

          <div className="footer-legal">
            <p>{config.healthNote}</p>
            <p className="footer-bottom">
              © {new Date().getFullYear()} {config.businessName} · Tous droits
              réservés · Abidjan, Côte d'Ivoire
            </p>
          </div>
        </div>
      </footer>

      <CartBar itemCount={itemCount} total={subtotal} onOpen={openCart} />

      <Toast message={hasOverlay ? "" : toast} />

      {selectedProduct ? (
        <ProductModal
          key={selectedProduct.id}
          product={selectedProduct}
          config={config}
          quantity={cart[selectedProduct.id] || 0}
          onClose={() => setSelectedProduct(null)}
          onAdd={addItem}
        />
      ) : null}

      {isCartOpen ? (
        <CartDrawer
          config={config}
          items={cartItems}
          subtotal={subtotal}
          onClose={() => setIsCartOpen(false)}
          onIncrement={incrementItem}
          onDecrement={decrementItem}
          onRemove={removeItem}
          onBrowse={browseFromCart}
        />
      ) : null}
    </div>
  );
}
