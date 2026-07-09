import { Stars } from "@/components/ui/Stars";
import type { Testimonio } from "@/content/types";

/**
 * ReviewCard — Tarjeta de testimonio editorial.
 *
 * Diseño limpio: fondo sutil, cita con comillas tipográficas,
 * nombre y tratamiento en la parte inferior.
 * Sin caja blanca genérica con borde.
 */
export function ReviewCard({
  review,
  featured = false,
}: {
  review: Testimonio;
  featured?: boolean;
}) {
  return (
    <article
      className={`flex flex-col gap-4 h-full ${
        featured
          ? "p-8 sm:p-10 rounded-2xl bg-navy text-white"
          : "p-6 sm:p-8 rounded-2xl bg-surface-light"
      }`}
    >
      {/* Estrellas */}
      <Stars count={review.rating} className={featured ? "text-accent" : ""} />

      {/* Cita */}
      <blockquote
        className={`font-sans leading-[1.7] flex-1 ${
          featured
            ? "text-[1.15rem] font-light text-white/90"
            : "text-[0.95rem] font-light text-ink/80"
        }`}
      >
        <span
          className={`font-display text-[2rem] leading-[0] mr-1 ${
            featured ? "text-accent" : "text-brand-bright"
          }`}
          aria-hidden
        >
          &ldquo;
        </span>
        {review.text}
      </blockquote>

      {/* Autor */}
      <div className="mt-auto pt-4 border-t border-current/10">
        <div
          className={`font-sans font-semibold text-[0.88rem] ${
            featured ? "text-white" : "text-ink"
          }`}
        >
          {review.author}
        </div>
        {review.tratamiento && (
          <div
            className={`font-sans text-[0.78rem] mt-0.5 ${
              featured ? "text-white/55" : "text-muted"
            }`}
          >
            {review.tratamiento}
          </div>
        )}
      </div>
    </article>
  );
}