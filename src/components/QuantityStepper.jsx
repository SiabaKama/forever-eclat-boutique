import { MinusIcon, PlusIcon } from "./Icons";

export default function QuantityStepper({
  quantity,
  onIncrement,
  onDecrement,
  productName = "ce produit",
  className = "",
}) {
  return (
    <div
      className={`qty-stepper ${className}`.trim()}
      aria-label={`Quantité de ${productName}`}
    >
      <button
        type="button"
        className="qty-stepper__button"
        onClick={onDecrement}
        aria-label={
          quantity <= 1
            ? `Retirer ${productName} du panier`
            : `Réduire la quantité de ${productName}`
        }
      >
        <MinusIcon size={15} />
      </button>
      <span className="qty-stepper__count" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        className="qty-stepper__button"
        onClick={onIncrement}
        aria-label={`Ajouter une unité de ${productName}`}
      >
        <PlusIcon size={15} />
      </button>
    </div>
  );
}
