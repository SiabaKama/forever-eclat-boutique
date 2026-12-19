import { formatFcfa } from "../lib/catalog";
import {
  ArrowRightIcon,
  SparkleIcon,
  TruckIcon,
} from "./Icons";
import ProductImage from "./ProductImage";

export default function Hero({ config, status, featuredProduct, onOpenProduct }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__content">
        <p className="hero__eyebrow">
          <SparkleIcon size={13} />
          <span>{config.hero.eyebrow}</span>
        </p>

        <h1 className="hero__title" id="hero-title">
          {config.hero.headline}
          <br />
          <em>{config.hero.headlineAccent}</em>
        </h1>

        <p className="hero__description">{config.hero.description}</p>

        <div className="hero__actions">
          <a className="hero__cta" href="#catalogue">
            {config.hero.ctaLabel}
            <ArrowRightIcon size={17} />
          </a>
          <span className="hero__reply">
            <span
              className={`hero__reply-dot ${
                status.isOpen ? "is-open" : "is-closed"
              }`}
              aria-hidden="true"
            />
            {status.isOpen
              ? "Réponse en direct sur WhatsApp"
              : "Réponse dès la réouverture"}
          </span>
        </div>

        <p className="hero__delivery">
          <TruckIcon size={17} />
          <span>{config.deliveryFeeNote}</span>
        </p>
      </div>

      {featuredProduct ? (
        <div className="hero__visual">
          <button
            type="button"
            className="hero__product"
            onClick={() => onOpenProduct(featuredProduct)}
            aria-label={`Voir la fiche de ${featuredProduct.name}`}
          >
            <span className="hero__arch">
              <span className="hero__arch-label">
                Le favori de la boutique
              </span>
              <ProductImage
                className="hero__image"
                src={featuredProduct.imageUrl}
                alt={featuredProduct.name}
                width="640"
                height="800"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </span>
            <span className="hero__caption">
              <span className="hero__caption-index" aria-hidden="true">
                01
              </span>
              <span className="hero__caption-copy">
                <span className="hero__caption-label">
                  Signature hydratation
                </span>
                <strong>{featuredProduct.name}</strong>
              </span>
              <span className="hero__caption-price">
                {formatFcfa(featuredProduct.priceFcfa)}
              </span>
            </span>
          </button>
        </div>
      ) : null}
    </section>
  );
}
