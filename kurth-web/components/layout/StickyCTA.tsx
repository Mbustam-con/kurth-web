"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { whatsappHref } from "@/lib/whatsapp";
import { defaultWhatsappMessage } from "@/lib/whatsapp";
import { site } from "@/content/site";

// Barra inferior fija en móvil con el CTA dual.
// Aparece tras pasar el hero; en /agenda se oculta al llegar al formulario.
export function StickyCTA() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const formEl = document.getElementById("form");
      const formTop = formEl ? formEl.getBoundingClientRect().top + window.scrollY : Infinity;
      const agenda = pathname === "/agenda";
      setVisible(y > 480 && !(agenda && y + window.innerHeight > formTop + 200));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 lg:hidden bg-white/95 backdrop-blur border-t border-line shadow-sm"
      role="region"
      aria-label="Acciones rápidas"
    >
      <div className="grid grid-cols-2 gap-2 p-2 safe-padding">
        <a
          href={whatsappHref(defaultWhatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline-teal text-small px-2"
          style={{ paddingInline: "0.75rem" }}
        >
          <Icon name="whatsapp" size={18} />
          WhatsApp
        </a>
        <Link
          href="/agenda#form"
          className="btn-primary-pill text-small px-2"
          style={{ paddingInline: "0.75rem" }}
        >
          <Icon name="calendar" size={18} />
          Agenda tu hora
        </Link>
      </div>
      <span className="sr-only">{site.name}</span>
    </div>
  );
}