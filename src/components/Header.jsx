import BrandLogo from "./BrandLogo";
import { BagIcon, ClockIcon, PinIcon } from "./Icons";

export default function Header({ config, status, cartCount, onOpenCart }) {
  const brandWords = config.businessName.trim().split(/\s+/).filter(Boolean);
  const suffix = brandWords.length > 1 ? brandWords.pop() : "";
  const mainName = brandWords.join(" ");
  const itemsLabel = `${cartCount} article${cartCount > 1 ? "s" : ""}`;

  return (
    <header className="site-header">
      <div className="header-inner">
        <a
          className="brand"
          href="#top"
          aria-label={`${config.businessName} — retour à l'accueil`}
        >
          <BrandLogo
            className="brand-logo"
            width="64"
            height="64"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <span className="brand-copy">
            <span className="brand-name">
              {mainName}
              {suffix ? (
                <span className="brand-name__suffix"> {suffix}</span>
              ) : null}
            </span>
            <span className="brand-tagline">{config.tagline}</span>
          </span>
        </a>

        <div className="header-actions">
          <span
            className={`status-pill ${status.isOpen ? "is-open" : "is-closed"}`}
            role="status"
            title={`${status.label} · ${config.hours.label}`}
            aria-label={`Boutique ${status.label.toLowerCase()} — ${config.hours.label}`}
          >
            <span className="status-pill__dot" aria-hidden="true" />
            <span className="status-pill__label">{status.label}</span>
            <span className="status-pill__detail">{config.hours.label}</span>
          </span>

          <button
            type="button"
            className="header-cart"
            onClick={onOpenCart}
            aria-label={`Ouvrir le panier — ${itemsLabel}`}
          >
            <BagIcon size={18} />
            <span className="header-cart__label">Panier</span>
            {cartCount > 0 ? (
              <span className="header-cart__count" aria-hidden="true">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            ) : null}
          </button>
        </div>
      </div>

      <div className="header-sub">
        <span className="header-location" title={config.neighborhood}>
          <PinIcon size={13} />
          <span>{config.neighborhood}</span>
        </span>
        <span className="header-hours" title={config.hours.label}>
          <ClockIcon size={13} />
          <span>{config.hours.label}</span>
        </span>
      </div>
    </header>
  );
}
