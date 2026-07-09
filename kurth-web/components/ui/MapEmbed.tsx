"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

// Mapa embebido lazy-loaded (solo carga cuando entra al viewport) — crítico para LCP.
// Query default tomado del content (no hardcodeado aquí).
export function MapEmbed({ query = site.mapQuery }: { query?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  const src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setLoad(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setLoad(true);
          obs.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="rounded overflow-hidden bg-brand-soft border border-line min-h-[280px] sm:min-h-[360px] relative"
      aria-label="Mapa de ubicación"
      role="region"
    >
      {load ? (
        <iframe
          title="Mapa de la clínica"
          src={src}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full min-h-[280px] sm:min-h-[360px]"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-small text-muted">
          Cargando mapa…
        </div>
      )}
    </div>
  );
}