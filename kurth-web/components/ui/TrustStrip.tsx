import { site } from "@/content/site";
import { Stars } from "@/components/ui/Stars";

// Franja de confianza global (DEV-SPEC §6).
export function TrustStrip() {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-small text-muted">
      <span className="inline-flex items-center gap-2">
        <Stars count={5} size={14} /> {site.trust.rating} · {site.trust.reviewCount} reseñas en Google
      </span>
      <span className="hidden sm:inline text-line">·</span>
      <span>{site.trust.years} años</span>
      <span className="hidden sm:inline text-line">·</span>
      <span>{site.trust.team} especialistas</span>
      <span className="hidden sm:inline text-line">·</span>
      <span>{site.trust.patients} pacientes</span>
    </div>
  );
}