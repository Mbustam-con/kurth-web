"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { whatsappHref } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { site } from "@/content/site";

type CTADualProps = {
  whatsappMsg: string;
  page: string; // analytics: página donde aparece
  location: string; // analytics: sección/hero/etc.
  primaryHref?: string; // default: /agenda  (o "#form" si ya en /agenda, que lo pida el caller)
  primaryLabel?: string; // default: "Agenda tu hora"
  whatsappLabel?: string; // default: "Escríbenos por WhatsApp"
  variant?: "default" | "onDark" | "onPrimary";
  align?: "start" | "center";
  className?: string;
};

// Patrón de conversión de TODO el sitio (DEV-SPEC §6.1).
export function CTADual({
  whatsappMsg,
  page,
  location,
  primaryHref = "/agenda",
  primaryLabel = "Agenda tu hora",
  whatsappLabel = "Escríbenos por WhatsApp",
  variant = "default",
  align = "start",
  className = "",
}: CTADualProps) {
  const router = useRouter();

  const onWhatsapp = () => {
    trackEvent({ event: "whatsapp_click", page, location });
  };
  const onPrimary = () => {
    trackEvent({ event: "cta_click", page, location });
    if (primaryHref.startsWith("/")) router.push(primaryHref);
  };

  const baseBtn =
    "inline-flex items-center justify-center gap-2 font-sans font-semibold rounded-pill transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-bright min-h-[52px] px-6 py-3.5 text-body";

  // CTA principal: SIEMPRE teal pill con texto navy (AA: #0BB8B8 + #060C14 ≈ 7.6:1).
  // Sobre la sección final teal, usamos navy bg + texto blanco (variant onPrimary).
  const primary =
    variant === "onPrimary"
      ? "bg-navy text-white shadow-accent hover:-translate-y-0.5"
      : "bg-brand-bright text-navy shadow-accent hover:-translate-y-0.5";
  const secondary =
    variant === "onDark"
      ? "border-1.5 border-white/40 text-white bg-white/5 hover:bg-white/12"
      : variant === "onPrimary"
      ? "border border-white/40 text-white bg-white/5 hover:bg-white/12"
      : "border-1.5 border-brand-bright text-navy bg-white/70 hover:bg-brand-soft hover:-translate-y-0.5";

  const alignCls = align === "center" ? "justify-center" : "justify-start";

  return (
    <div className={`flex flex-col sm:flex-row gap-3 ${alignCls} ${className}`}>
      <Link href={primaryHref} onClick={onPrimary} className={`${baseBtn} ${primary}`}>
        <Icon name="calendar" size={18} />
        {primaryLabel}
      </Link>
      <a
        href={whatsappHref(whatsappMsg)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onWhatsapp}
        className={`${baseBtn} ${secondary}`}
      >
        <Icon name="whatsapp" size={18} />
        {whatsappLabel}
      </a>
    </div>
  );
}