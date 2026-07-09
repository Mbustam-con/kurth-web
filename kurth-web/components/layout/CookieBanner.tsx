"use client";

import { useConsent } from "@/lib/consent";

export function CookieBanner() {
  const { consent, setConsent } = useConsent();
  if (consent !== null) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Consentimiento de cookies"
      className="fixed inset-x-0 bottom-0 z-50 m-3 sm:m-4"
    >
      <div className="container-max container-px">
        <div className="rounded-lg bg-white shadow-lg border border-line p-5 sm:p-6 flex flex-col gap-4 sm:flex-row sm:items-center">
          <p className="text-small text-muted flex-1 max-w-2xl">
            Usamos cookies para medir el rendimiento del sitio y mejorar tu experiencia. Sin ellas seguimos funcionando;
            solo medimos estadísticas agregadas. Verás este cartel una sola vez.{" "}
            <a href="/privacidad" className="text-brand-bright underline underline-offset-2">
              Política de Privacidad
            </a>
            .
          </p>
          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => setConsent("denied")}
              className="rounded-pill border-1.5 border-line text-muted bg-white px-5 py-2.5 text-small font-semibold hover:bg-bg-alt transition-colors min-h-[44px] cursor-pointer"
            >
              Rechazar
            </button>
            <button
              onClick={() => setConsent("granted")}
              className="rounded-pill bg-accent text-brand-deep px-5 py-2.5 text-small font-semibold shadow-accent hover:-translate-y-0.5 transition-all min-h-[44px] cursor-pointer"
            >
              Aceptar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}