import Image from "next/image";
import { Icon } from "./Icon";

type PlaceholderProps = {
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  label?: string;
};

export function Placeholder({ alt, className = "", width = 600, height = 600, label }: PlaceholderProps) {
  return (
    <div
      className={`rounded overflow-hidden bg-brand-soft border border-line flex flex-col items-center justify-center gap-3 ${className}`}
      role="img"
      aria-label={alt}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <Icon name="sparkle" size={28} className="text-brand-bright" />
      <span className="font-sans text-small text-muted text-center px-4 text-center">
        {label ?? "imagen pendiente"}
      </span>
    </div>
  );
}

type ImageSlotProps = {
  src?: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
  placeholderLabel?: string;
};

export function ImageSlot({
  src,
  alt,
  width = 1200,
  height = 800,
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  placeholderLabel,
}: ImageSlotProps) {
  if (!src) {
    return <Placeholder alt={alt} width={width} height={height} className={className} label={placeholderLabel} />;
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      sizes={sizes}
      className={`rounded object-cover bg-brand-soft ${className}`}
    />
  );
}