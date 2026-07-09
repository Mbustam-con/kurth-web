import Link from "next/link";
import Image from "next/image";
import type { Profesional } from "@/content/types";

/**
 * EquipoCard — Retrato premium con overlay de nombre.
 * 
 * Usa next/image para optimización automática (WebP/AVIF, srcset, lazy).
 * Diseño: foto dominante, nombre y cargo sobre degradado oscuro inferior.
 * Hover: zoom sutil de la foto (sin "brincar" la tarjeta).
 */
export function EquipoCard({ profesional }: { profesional: Profesional }) {
  return (
    <Link
      href={`/equipo/${profesional.slug}`}
      className="group relative block rounded-2xl overflow-hidden aspect-[3/4] bg-brand-soft"
    >
      {/* Foto optimizada con next/image */}
      {profesional.foto ? (
        <Image
          src={profesional.foto}
          alt={profesional.nombre}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-[3rem] text-brand-bright/60">
            {profesional.iniciales}
          </span>
        </div>
      )}

      {/* Overlay degradado inferior */}
      <div
        className="absolute inset-x-0 bottom-0 h-2/5 z-[1]"
        style={{
          background:
            "linear-gradient(to top, rgba(6,12,20,0.85) 0%, rgba(6,12,20,0.4) 60%, transparent 100%)",
        }}
        aria-hidden
      />

      {/* Nombre y especialidad */}
      <div className="absolute inset-x-0 bottom-0 z-[2] p-4 sm:p-5">
        <div className="font-display text-[1.05rem] text-white leading-tight tracking-wide">
          {profesional.nombre}
        </div>
        <div className="font-sans text-[0.78rem] text-white/60 mt-1">
          {profesional.especialidadPrincipal}
        </div>
      </div>
    </Link>
  );
}