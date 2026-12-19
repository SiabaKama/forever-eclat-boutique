import { createPortal } from "react-dom";
import useDialogFocus from "../lib/useDialogFocus";
import { formatFcfa, getBadgeTone } from "../lib/catalog";
import {
  ClockIcon,
  CreditCardIcon,
  PlusIcon,
  TruckIcon,
  XIcon,
} from "./Icons";
import ProductImage from "./ProductImage";

export default function ProductModal({
  product,
  config,
  quantity = 0,
  onClose,
  onAdd,
}) {
  const panelRef = useDialogFocus(onClose);

  if (!product) return null;

  const tone = getBadgeTone(product.badge);

  return createPortal(
    <div
      className="overlay product-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="product-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        ref={panelRef}
        tabIndex={-1}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Fermer la fiche produit"
          data-autofocus
        >
          <XIcon size={19} />
        </button>

        <div className="product-modal__media">
          <ProductImage
            className="product-modal__image"
            src={product.imageUrl}
            alt={product.name}
            width="800"
            height="800"
          />
          <span className={`product-badge product-badge--${tone}`}>
            {product.badge}
          </span>
        </div>

        <div className="product-modal__content">
          <p className="modal-eyebrow">Fiche produit · {product.category}</p>
          <h2 id="product-modal-title">{product.name}</h2>

          <div className="modal-price-row">
            <span className="modal-price">{formatFcfa(product.priceFcfa)}</span>
            {product.oldPriceFcfa ? (
              <s className="modal-old-price">
                {formatFcfa(product.oldPriceFcfa)}
              </s>
            ) : null}
            {product.format ? (
              <span className="modal-format">{product.format}</span>
            ) : null}
          </div>

          <p className="modal-description">{product.description}</p>

          {product.usage ? (
            <div className="modal-usage">
              <h3>Mode d'emploi</h3>
              <p>{product.usage}</p>
            </div>
          ) : null}

          <ul className="modal-facts">
            <li>
              <TruckIcon size={17} />
              <span>{config.deliveryFeeNote}</span>
            </li>
            <li>
              <CreditCardIcon size={17} />
              <span>{config.paymentMethods.join(" · ")}</span>
            </li>
            <li>
              <ClockIcon size={17} />
              <span>{config.hours.label}</span>
            </li>
          </ul>

          <div className="modal-actions">
            <button
              type="button"
              className="modal-add-button"
              onClick={() => {
                onAdd(product.id);
                onClose();
              }}
            >
              <PlusIcon size={18} />
              Ajouter au panier
              <span>{formatFcfa(product.priceFcfa)}</span>
            </button>
            {quantity > 0 ? (
              <p className="modal-cart-note">
                Déjà {quantity} dans votre panier
              </p>
            ) : (
              <p className="modal-cart-note">
                Retrait ou expédition possibles — détails confirmés sur
                WhatsApp.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
