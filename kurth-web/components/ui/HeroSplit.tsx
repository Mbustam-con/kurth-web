import { ReactNode } from "react";
import { ImageSlot } from "./ImageSlot";

type HeroSplitProps = {
  /** Modo cálido: hero claro, foto opcional, overlay brand-soft. Para odontopediatría. */
  treatment?: "dark" | "warm";
  /** Foto full-bleed opcional. Si no se pasa, render glow de fondo. */
  imageSrc?: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  imagePriority?: boolean;
  /** Altura: home/alto-ticket usan 'tall' (80–90vh); inner pages usan 'normal' (50–60vh). */
  height?: "tall" | "normal";
  /** Contenido textual sobre hero (badge, eyebrow, H1, subline, cta, tags). */
  children: ReactNode;
  /** Aligned bottom-left by default (DENTORA). */
  align?: "start" | "center";
  className?: string;
  /** Placeholder para la foto si no existe aún. */
  /** Placeholder para la foto si no existe aún. */
  imagePlaceholderLabel?: string;
  /** Alineación del foco de la imagen (ej: object-right) */
  imagePosition?: string;
};

// Hero full-bleed DENTORA-style. Sobre dark: overlay left-right + bottom fade.
// Warm: claro con brand-soft. Glow: navy+radial teal (sin foto) o warm+radial (sin foto).
export function HeroSplit({
  treatment = "dark",
  imageSrc,
  imageAlt,
  imageWidth = 1920,
  imageHeight = 1080,
  imagePriority = false,
  height = "normal",
  children,
  align = "start",
  className = "",
  imagePlaceholderLabel,
  imagePosition = "",
}: HeroSplitProps) {
  const isWarm = treatment === "warm";
  const heightCls =
    height === "tall"
      ? "min-h-[80vh] sm:min-h-[90vh]"
      : "min-h-[50vh] sm:min-h-[60vh]";

  const alignInner = align === "center" ? "items-center text-center" : "items-start text-left";

  // Color del texto sobre el hero: warm → ink (oscuro); dark/glow → blanco.
  // Se aplica al wrapper; los hijos que no fijan color heredan vía currentColor.
  const textColorCls = isWarm ? "text-ink" : "text-white";

  return (
    <section
      className={`relative ${heightCls} overflow-hidden flex ${alignInner} ${className}`}
    >
      {imageSrc ? (
        // Foto full-bleed + overlay según treatment
        <>
          <div className="absolute inset-0 w-full h-full z-0">
            <ImageSlot
              src={imageSrc}
              alt={imageAlt}
              width={imageWidth}
              height={imageHeight}
              priority={imagePriority}
              sizes="100vw"
              placeholderLabel={imagePlaceholderLabel}
              className={`!rounded-none w-full h-full object-cover ${imagePosition}`}
            />
          </div>
          <div className={`absolute inset-0 z-[1] ${isWarm ? "hero-warm-overlay" : "hero-photo-overlay"}`} aria-hidden />
          <div
            className={`absolute inset-x-0 bottom-0 z-[1] h-[18%] ${isWarm ? "hero-fade-bottom-warm" : "hero-fade-bottom-dark"}`}
            aria-hidden
          />
        </>
      ) : (
        // Sin foto → glow
        <div className={`absolute inset-0 z-0 ${isWarm ? "hero-glow-warm" : "hero-glow-dark"}`} aria-hidden />
      )}

      <div
        className={`relative z-10 container-max container-px w-full pb-14 pt-28 ${textColorCls}`}
      >
        {children}
      </div>
    </section>
  );
}