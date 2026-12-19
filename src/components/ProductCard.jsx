import { formatFcfa, getBadgeTone } from "../lib/catalog";
import { PlusIcon } from "./Icons";
import ProductImage from "./ProductImage";
import QuantityStepper from "./QuantityStepper";

export default function ProductCard({
  product,
  quantity,
  onAdd,
  onIncrement,
  onDecrement,
  onOpen,
}) {
  const tone = getBadgeTone(product.badge);

  return (
    <article
      className={`product-card ${quantity > 0 ? "is-in-cart" : ""}`.trim()}
    >
      <button
        type="button"
        className="product-card__media"
        onClick={() => onOpen(product)}
        aria-label={`Voir la fiche de ${product.name}`}
      >
        <ProductImage
          className="product-card__image"
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          decoding="async"
          width="800"
          height="800"
        />
        <span className={`product-badge product-badge--${tone}`}>
          {product.badge}
        </span>
        <span className="product-card__peek">Voir la fiche</span>
      </button>

      <div className="product-card__body">
        <p className="product-card__category">{product.category}</p>
        <h3 className="product-card__name">
          <button type="button" onClick={() => onOpen(product)}>
            {product.name}
          </button>
        </h3>
        <p className="product-card__summary">{product.description}</p>

        <div className="product-card__footer">
          <div className="product-card__prices">
            <span className="product-card__price">
              {formatFcfa(product.priceFcfa)}
            </span>
            {product.oldPriceFcfa ? (
              <s className="product-card__old-price">
                {formatFcfa(product.oldPriceFcfa)}
              </s>
            ) : null}
          </div>

          {quantity > 0 ? (
            <QuantityStepper
              quantity={quantity}
              productName={product.name}
              onIncrement={() => onIncrement(product.id)}
              onDecrement={() => onDecrement(product.id)}
              className="qty-stepper--card"
            />
          ) : (
            <button
              type="button"
              className="add-button"
              onClick={() => onAdd(product.id)}
              aria-label={`Ajouter ${product.name} au panier`}
            >
              <PlusIcon size={15} />
              <span>Ajouter</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
