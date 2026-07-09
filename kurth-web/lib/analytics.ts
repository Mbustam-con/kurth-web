// Analytics — GA4 vía gtag (cargado solo tras consentimiento de cookies).
// 5 eventos del embudo (DEV-SPEC §15).

export type TrackEvent =
  | { event: "whatsapp_click"; page: string; location: string }
  | { event: "cta_click"; page: string; location: string }
  | { event: "generate_lead"; especialidad?: string; page_origin: string; utm_source?: string; utm_medium?: string; utm_campaign?: string; utm_term?: string; utm_content?: string }
  | { event: "phone_click"; page: string }
  | { event: "map_click"; page: string };

declare global {
  interface Window {
    dataLayer: TrackEvent[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(event: TrackEvent): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(event);
}

// Carga gtag solo si hay consentimiento. Llamado por CookieBanner.
export function loadAnalytics(gaId: string): void {
  if (typeof window === "undefined" || !gaId) return;
  if (window.gtag) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function (...args: unknown[]) {
    window.dataLayer!.push({ event: "_gtag", args } as unknown as TrackEvent);
  };
  window.gtag("js", new Date());
  window.gtag("config", gaId, { anonymize_ip: true });
}

// UTMs → sessionStorage al aterrizar; inyecta el form.
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
export type UtmMap = Partial<Record<(typeof UTM_KEYS)[number], string>>;

export function captureUtms(): UtmMap {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const utms: UtmMap = {};
  for (const key of UTM_KEYS) {
    const val = params.get(key);
    if (val) utms[key] = val;
  }
  if (typeof Storage !== "undefined") {
    const existing = sessionStorage.getItem("kurth_utms");
    if (existing) {
      try {
        const parsed: UtmMap = JSON.parse(existing);
        for (const key of UTM_KEYS) {
          if (!utms[key] && parsed[key]) utms[key] = parsed[key];
        }
      } catch {
        // ignore
      }
    }
    if (Object.keys(utms).length > 0) {
      sessionStorage.setItem("kurth_utms", JSON.stringify(utms));
    }
  }
  return utms;
}

export function getUtms(): UtmMap {
  if (typeof window === "undefined" || typeof Storage === "undefined") return {};
  const raw = sessionStorage.getItem("kurth_utms");
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}