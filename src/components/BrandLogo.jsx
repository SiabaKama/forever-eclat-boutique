import { useEffect, useState } from "react";

export const BRAND_LOGO_SRC = "/logo.png.jpeg";
export const BRAND_LOGO_FALLBACK = "/favicon.svg";
export const BRAND_LOGO_ALT = "Forever éclat boutique";

/**
 * Affiche le logo fourni par la boutique et bascule vers le monogramme
 * local si l'image est introuvable ou ne peut pas être chargée.
 */
export default function BrandLogo({
  src = BRAND_LOGO_SRC,
  alt = BRAND_LOGO_ALT,
  className = "",
  ...props
}) {
  const [currentSrc, setCurrentSrc] = useState(src || BRAND_LOGO_FALLBACK);

  useEffect(() => {
    setCurrentSrc(src || BRAND_LOGO_FALLBACK);
  }, [src]);

  return (
    <img
      {...props}
      className={className}
      src={currentSrc}
      alt={alt}
      draggable="false"
      onError={() =>
        setCurrentSrc((current) =>
          current === BRAND_LOGO_FALLBACK ? current : BRAND_LOGO_FALLBACK,
        )
      }
      data-fallback={currentSrc === BRAND_LOGO_FALLBACK ? "true" : undefined}
    />
  );
}
