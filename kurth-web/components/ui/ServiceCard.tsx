import Link from "next/link";
import { ImageSlot } from "./ImageSlot";
import { Icon } from "./Icon";

type ServiceCardProps = {
  href: string;
  imageSrc?: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  imagePlaceholderLabel?: string;
  /** Price chip opcional (ej: "DESDE $69.900/MES"). */
  priceChip?: string;
  title: string;
  desc?: string;
  /** Etiqueta del link al final (default: "Conocer"). */
  linkLabel?: string;
  icon?: Parameters<typeof Icon>[0]["name"];
  className?: string;
};

// Tarjeta de servicio DENTORA-style.
// Hover: card lift -5px + inner image scale 1.05 (photo contenedor con overflow hidden).
// Nota: NO escala el card completo — solo el <img> interno (especificación DENTORA).
export function ServiceCard({
  href,
  imageSrc,
  imageAlt,
  imageWidth = 600,
  imageHeight = 800,
  imagePlaceholderLabel,
  priceChip,
  title,
  desc,
  linkLabel = "Conocer tratamiento",
  className = "",
}: ServiceCardProps) {
  return (
    <Link
      href={href}
      className={`group flex flex-col items-center text-center ${className}`}
    >
      <div className="w-full aspect-[3/4] overflow-hidden bg-brand-soft rounded-lg mb-6 relative">
        <ImageSlot
          src={imageSrc}
          alt={imageAlt}
          width={imageWidth}
          height={imageHeight}
          placeholderLabel={imagePlaceholderLabel}
          sizes="(max-width: 768px) 100vw, 33vw"
          className="!rounded-none w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {priceChip && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10">
            <span className="inline-flex bg-navy/80 backdrop-blur-sm text-white text-[0.65rem] font-semibold tracking-[0.08em] px-3 py-1 rounded-pill uppercase">
              {priceChip}
            </span>
          </div>
        )}
      </div>
      
      <h3 className="font-display font-medium text-h3 text-brand-deep mb-3 transition-colors group-hover:text-brand-bright">
        {title}
      </h3>
      
      {desc && (
        <p className="font-sans font-light text-[0.95rem] text-muted leading-[1.6] max-w-sm">
          {desc}
        </p>
      )}
      
      {linkLabel && (
        <span className="mt-5 inline-flex items-center gap-2 font-sans text-small font-semibold tracking-wide text-brand-deep uppercase transition-all group-hover:text-brand-bright">
          <span className="relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[1px] after:bg-brand-bright/30 after:scale-x-0 after:origin-right group-hover:after:scale-x-100 group-hover:after:origin-left after:transition-transform after:duration-300">
            {linkLabel}
          </span>
        </span>
      )}
    </Link>
  );
}