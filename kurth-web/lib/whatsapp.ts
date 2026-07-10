import { site } from "@/content/site";

const PHONE = site.phoneRaw;

// Construye wa.me con mensaje precargado por página.
export function whatsappHref(message: string): string {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}

// Mensajes por defecto (cada página override desde content.whatsappMsg).
export const defaultWhatsappMessage =
  "Hola, me gustaría información para agendar una hora de evaluación.";