import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import useDialogFocus from "../lib/useDialogFocus";
import {
  buildOrderMessage,
  buildWhatsAppUrl,
  formatFcfa,
} from "../lib/catalog";
import {
  ChevronDownIcon,
  ShieldCheckIcon,
  StoreIcon,
  TrashIcon,
  TruckIcon,
  WhatsAppIcon,
  XIcon,
} from "./Icons";
import ProductImage from "./ProductImage";
import QuantityStepper from "./QuantityStepper";

const FIELD_ERROR_IDS = {
  name: "cart-name",
  commune: "cart-commune",
  otherCity: "cart-other-city",
  landmark: "cart-landmark",
  paymentMethod: "cart-payment-0",
};

export default function CartDrawer({
  config,
  items,
  subtotal,
  onClose,
  onIncrement,
  onDecrement,
  onRemove,
  onBrowse,
}) {
  const [form, setForm] = useState({
    name: "",
    commune: "",
    otherCity: "",
    landmark: "",
    deliveryMethod: "Livraison",
    paymentMethod: config.paymentMethods[0] || "Wave",
  });
  const [errors, setErrors] = useState({});
  const panelRef = useDialogFocus(onClose);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const message = buildOrderMessage(config, items, form);
  const whatsappUrl = buildWhatsAppUrl(config.whatsappNumber, message);
  const isPickup = form.deliveryMethod === "Retrait";

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      if (field === "commune") delete next.otherCity;
      return next;
    });
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) {
      next.name = "Indiquez votre nom complet pour la commande.";
    }
    if (!form.commune) {
      next.commune = "Choisissez une commune ou un quartier.";
    }
    if (form.commune === "Autre ville" && !form.otherCity.trim()) {
      next.otherCity = "Précisez votre ville ou votre quartier.";
    }
    if (!isPickup && !form.landmark.trim()) {
      next.landmark = "Ajoutez un repère précis pour faciliter la livraison.";
    }
    if (!form.paymentMethod) {
      next.paymentMethod = "Choisissez un moyen de paiement.";
    }
    return next;
  }

  function handleOrderClick(event) {
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      event.preventDefault();
      setErrors(nextErrors);
      const focusId = FIELD_ERROR_IDS[Object.keys(nextErrors)[0]];
      window.requestAnimationFrame(() => {
        document.getElementById(focusId)?.focus({ preventScroll: false });
      });
      return;
    }
    setErrors({});
  }

  function handleDeliveryChange(method) {
    setForm((current) => ({ ...current, deliveryMethod: method }));
    if (method === "Retrait") {
      setErrors((current) => {
        if (!current.landmark) return current;
        const next = { ...current };
        delete next.landmark;
        return next;
      });
    }
  }

  return createPortal(
    <div
      className="overlay drawer-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        ref={panelRef}
        tabIndex={-1}
      >
        <header className="cart-header">
          <div>
            <p className="cart-eyebrow">Votre sélection</p>
            <h2 id="cart-title">
              Mon panier
              {itemCount > 0 ? <span>{itemCount}</span> : null}
            </h2>
          </div>
          <button
            type="button"
            className="drawer-close"
            onClick={onClose}
            aria-label="Fermer le panier"
            data-autofocus
          >
            <XIcon size={20} />
          </button>
        </header>

        <div className="cart-scroll">
          {items.length === 0 ? (
            <div className="cart-empty">
              <span className="cart-empty__icon" aria-hidden="true">
                <StoreIcon size={30} />
              </span>
              <h3>Votre panier est vide</h3>
              <p>
                Parcourez la sélection et ajoutez vos essentiels bien-être.
                Votre commande prendra forme sur WhatsApp.
              </p>
              <button type="button" className="ghost-button" onClick={onBrowse}>
                Découvrir les produits
              </button>
            </div>
          ) : (
            <>
              <ul className="cart-items" aria-label="Articles dans le panier">
                {items.map(({ product, quantity }) => (
                  <li className="cart-line" key={product.id}>
                    <ProductImage
                      className="cart-line__image"
                      src={product.imageUrl}
                      alt=""
                      width="72"
                      height="72"
                      loading="lazy"
                    />
                    <div className="cart-line__content">
                      <div className="cart-line__heading">
                        <div>
                          <p>{product.category}</p>
                          <h3>{product.name}</h3>
                        </div>
                        <button
                          type="button"
                          className="remove-button"
                          onClick={() => onRemove(product.id)}
                          aria-label={`Retirer ${product.name} du panier`}
                        >
                          <TrashIcon size={16} />
                        </button>
                      </div>

                      <div className="cart-line__footer">
                        <span className="cart-line__price">
                          {formatFcfa(product.priceFcfa * quantity)}
                        </span>
                        <QuantityStepper
                          quantity={quantity}
                          productName={product.name}
                          onIncrement={() => onIncrement(product.id)}
                          onDecrement={() => onDecrement(product.id)}
                          className="qty-stepper--cart"
                        />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="cart-delivery-note">
                <TruckIcon size={16} />
                <span>{config.deliveryFeeNote}</span>
              </p>

              <form
                className="checkout-form"
                noValidate
                onSubmit={(event) => event.preventDefault()}
              >
                <section
                  className="checkout-section"
                  aria-labelledby="checkout-name"
                >
                  <div className="checkout-section__head">
                    <span>01</span>
                    <h3 id="checkout-name">Vos coordonnées</h3>
                  </div>

                  <div className="field">
                    <label htmlFor="cart-name">
                      Nom complet <span className="required">*</span>
                    </label>
                    <input
                      id="cart-name"
                      className={`text-input ${
                        errors.name ? "has-error" : ""
                      }`.trim()}
                      type="text"
                      autoComplete="name"
                      placeholder="Ex. : Awa Koné"
                      value={form.name}
                      onChange={(event) =>
                        updateField("name", event.target.value)
                      }
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? "cart-name-error" : undefined
                      }
                    />
                    {errors.name ? (
                      <p className="field-error" id="cart-name-error">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>
                </section>

                <section
                  className="checkout-section"
                  aria-labelledby="checkout-reception"
                >
                  <div className="checkout-section__head">
                    <span>02</span>
                    <h3 id="checkout-reception">Mode de réception</h3>
                  </div>

                  <fieldset className="delivery-fieldset">
                    <legend className="sr-only">Mode de réception</legend>
                    <div className="delivery-options">
                      <label
                        className={`delivery-option ${
                          !isPickup ? "is-selected" : ""
                        }`}
                      >
                        <input
                          className="sr-only"
                          type="radio"
                          name="delivery-method"
                          value="Livraison"
                          checked={!isPickup}
                          onChange={() => handleDeliveryChange("Livraison")}
                        />
                        <span
                          className="delivery-option__icon"
                          aria-hidden="true"
                        >
                          <TruckIcon size={18} />
                        </span>
                        <span>
                          <strong>Livraison</strong>
                          <small>Abidjan ou expédition</small>
                        </span>
                      </label>

                      <label
                        className={`delivery-option ${
                          isPickup ? "is-selected" : ""
                        }`}
                      >
                        <input
                          className="sr-only"
                          type="radio"
                          name="delivery-method"
                          value="Retrait"
                          checked={isPickup}
                          onChange={() => handleDeliveryChange("Retrait")}
                        />
                        <span
                          className="delivery-option__icon"
                          aria-hidden="true"
                        >
                          <StoreIcon size={18} />
                        </span>
                        <span>
                          <strong>Retrait</strong>
                          <small>Point confirmé sur WhatsApp</small>
                        </span>
                      </label>
                    </div>
                  </fieldset>

                  <div className="field">
                    <label htmlFor="cart-commune">
                      Commune / Quartier <span className="required">*</span>
                    </label>
                    <div className="select-wrap">
                      <select
                        id="cart-commune"
                        className={`text-input select-input ${
                          errors.commune ? "has-error" : ""
                        }`.trim()}
                        value={form.commune}
                        onChange={(event) =>
                          updateField("commune", event.target.value)
                        }
                        aria-invalid={Boolean(errors.commune)}
                        aria-describedby={
                          errors.commune
                            ? "cart-commune-error"
                            : isPickup
                              ? "cart-commune-hint"
                              : undefined
                        }
                      >
                        <option value="" disabled>
                          Choisir une commune / un quartier
                        </option>
                        {config.deliveryZones.map((zone) => (
                          <option key={zone} value={zone}>
                            {zone}
                          </option>
                        ))}
                      </select>
                      <ChevronDownIcon size={17} />
                    </div>
                    {errors.commune ? (
                      <p className="field-error" id="cart-commune-error">
                        {errors.commune}
                      </p>
                    ) : isPickup ? (
                      <p className="field-hint" id="cart-commune-hint">
                        Indiquez la zone qui vous convient pour organiser le
                        retrait.
                      </p>
                    ) : null}
                  </div>

                  {form.commune === "Autre ville" ? (
                    <div className="field">
                      <label htmlFor="cart-other-city">
                        Précisez la ville / le quartier{" "}
                        <span className="required">*</span>
                      </label>
                      <input
                        id="cart-other-city"
                        className={`text-input ${
                          errors.otherCity ? "has-error" : ""
                        }`.trim()}
                        type="text"
                        autoComplete="address-level2"
                        placeholder="Ex. : Yamoussoukro, Bouaké, Assinie…"
                        value={form.otherCity}
                        onChange={(event) =>
                          updateField("otherCity", event.target.value)
                        }
                        aria-invalid={Boolean(errors.otherCity)}
                        aria-describedby={
                          errors.otherCity
                            ? "cart-other-city-error"
                            : undefined
                        }
                      />
                      {errors.otherCity ? (
                        <p className="field-error" id="cart-other-city-error">
                          {errors.otherCity}
                        </p>
                      ) : null}
                    </div>
                  ) : null}

                  {!isPickup ? (
                    <div className="field">
                      <label htmlFor="cart-landmark">
                        Repère précis <span className="required">*</span>
                      </label>
                      <input
                        id="cart-landmark"
                        className={`text-input ${
                          errors.landmark ? "has-error" : ""
                        }`.trim()}
                        type="text"
                        autoComplete="street-address"
                        placeholder="Ex. : Immeuble Les Palmiers, en face de la pharmacie"
                        value={form.landmark}
                        onChange={(event) =>
                          updateField("landmark", event.target.value)
                        }
                        aria-invalid={Boolean(errors.landmark)}
                        aria-describedby={
                          errors.landmark
                            ? "cart-landmark-error"
                            : "cart-landmark-hint"
                        }
                      />
                      {errors.landmark ? (
                        <p className="field-error" id="cart-landmark-error">
                          {errors.landmark}
                        </p>
                      ) : (
                        <p className="field-hint" id="cart-landmark-hint">
                          Un repère connu nous aide à vous trouver plus vite.
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="pickup-card">
                      <StoreIcon size={18} />
                      <div>
                        <strong>Point de retrait</strong>
                        <p>{config.pickupPoint}</p>
                      </div>
                    </div>
                  )}
                </section>

                <section
                  className="checkout-section"
                  aria-labelledby="checkout-payment"
                >
                  <div className="checkout-section__head">
                    <span>03</span>
                    <h3 id="checkout-payment">Paiement</h3>
                  </div>

                  <fieldset className="payment-fieldset">
                    <legend className="sr-only">Moyen de paiement</legend>
                    <div className="payment-options">
                      {config.paymentMethods.map((method, index) => (
                        <label
                          key={method}
                          className={`payment-option ${
                            form.paymentMethod === method ? "is-selected" : ""
                          }`}
                        >
                          <input
                            className="sr-only"
                            id={`cart-payment-${index}`}
                            type="radio"
                            name="payment-method"
                            value={method}
                            checked={form.paymentMethod === method}
                            onChange={() =>
                              updateField("paymentMethod", method)
                            }
                          />
                          <span
                            className="payment-option__dot"
                            aria-hidden="true"
                          />
                          {method}
                        </label>
                      ))}
                    </div>
                    {errors.paymentMethod ? (
                      <p className="field-error" id="cart-payment-error">
                        {errors.paymentMethod}
                      </p>
                    ) : null}
                  </fieldset>

                  <p className="payment-note">
                    Vous réglez directement avec le vendeur. Aucun paiement
                    n'est encaissé sur ce site.
                  </p>
                </section>
              </form>
            </>
          )}
        </div>

        {items.length > 0 ? (
          <footer className="cart-footer">
            <div className="cart-total">
              <div>
                <span>Sous-total</span>
                <small>
                  {itemCount} article{itemCount > 1 ? "s" : ""}
                </small>
              </div>
              <strong>{formatFcfa(subtotal)}</strong>
            </div>

            <a
              className="order-button"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleOrderClick}
            >
              <WhatsAppIcon size={21} />
              Commander sur WhatsApp
            </a>

            <p className="cart-secure">
              <ShieldCheckIcon size={14} />
              Frais de livraison confirmés sur WhatsApp · Commande sans paiement
              en ligne
            </p>
          </footer>
        ) : null}
      </aside>
    </div>,
    document.body,
  );
}
