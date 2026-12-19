import { formatFcfa } from "../lib/catalog";
import { ArrowRightIcon, BagIcon } from "./Icons";

export default function CartBar({ itemCount, total, onOpen }) {
  if (itemCount <= 0) return null;

  return (
    <aside className="cart-bar has-items" aria-label="Résumé du panier">
      <button
        type="button"
        className="cart-bar__summary"
        onClick={onOpen}
        aria-label={`Panier : ${itemCount} article${
          itemCount > 1 ? "s" : ""
        }, ${formatFcfa(total)}`}
      >
        <span className="cart-bar__icon" aria-hidden="true">
          <BagIcon size={19} />
          <span className="cart-bar__count">{itemCount}</span>
        </span>
        <span className="cart-bar__copy" aria-live="polite">
          <strong>
            {itemCount} article{itemCount > 1 ? "s" : ""}
          </strong>
          <span>{formatFcfa(total)}</span>
        </span>
      </button>

      <button type="button" className="cart-bar__cta" onClick={onOpen}>
        Voir mon panier
        <ArrowRightIcon size={16} />
      </button>
    </aside>
  );
}
