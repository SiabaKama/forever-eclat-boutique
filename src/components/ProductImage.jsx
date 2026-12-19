import { useEffect, useState } from "react";
import { PRODUCT_IMAGE_FALLBACK } from "../lib/catalog";

/**
 * Affiche une photo produit et bascule vers le visuel local de secours
 * si le fichier est introuvable ou ne peut pas être chargé.
 */
export default function ProductImage({
  src,
  alt,
  className = "",
  ...props
}) {
  const [currentSrc, setCurrentSrc] = useState(src || PRODUCT_IMAGE_FALLBACK);

  useEffect(() => {
    setCurrentSrc(src || PRODUCT_IMAGE_FALLBACK);
  }, [src]);

  return (
    <img
      {...props}
      className={className}
      src={currentSrc}
      alt={alt}
      onError={() => setCurrentSrc(PRODUCT_IMAGE_FALLBACK)}
      data-fallback={currentSrc === PRODUCT_IMAGE_FALLBACK ? "true" : undefined}
    />
  );
}
