import { site } from "@/content/site";

export function Stars({ count = 5, className = "", size = 16 }: { count?: number; className?: string; size?: number }) {
  return (
    <span
      className={`inline-flex items-center gap-1 ${className}`}
      aria-label={`${site.trust.rating} estrellas en Google`}
    >
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className="text-accent">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </span>
  );
}