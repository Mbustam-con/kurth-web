"use client";

import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/content/site";
import { especialidades } from "@/content/especialidades";
import { specialistEspecialidadesTop } from "@/content/equipo";
import { whatsappHref, defaultWhatsappMessage } from "@/lib/whatsapp";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// WhatsApp flotante en desktop (móvil va en StickyCTA).
export function WhatsAppButton() {
  if (typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches) return null;
  return (
    <a
      href={whatsappHref(defaultWhatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="hidden lg:flex fixed bottom-6 right-6 z-20 h-14 w-14 items-center justify-center rounded-pill bg-brand-bright text-navy shadow-accent hover:-translate-y-0.5 transition-all"
    >
      <Icon name="whatsapp" size={26} />
    </a>
  );
}

export function Footer() {
  const pathname = usePathname();
  useEffect(() => {}, [pathname]);

  const top = specialistEspecialidadesTop();

  return (
    <footer className="bg-navy text-white/90 mt-24">
      <div className="container-max container-px section-py">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="mb-4">
              <Image
                src="/imagenes/logo.png"
                alt={site.name}
                width={315}
                height={104}
                className="h-[90px] w-auto object-contain brightness-0 invert"
                priority={false}
              />
            </div>
            <p className="text-small text-white/70 mt-3">{site.vision}</p>
            <div className="flex gap-3 mt-5">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="h-10 w-10 inline-flex items-center justify-center rounded-pill border border-white/20 hover:bg-white/10 transition-colors"
              >
                <Icon name="instagram" size={18} />
              </a>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="h-10 w-10 inline-flex items-center justify-center rounded-pill border border-white/20 hover:bg-white/10 transition-colors"
              >
                <Icon name="facebook" size={18} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="eyebrow text-white/60">Especialidades</div>
            <ul className="mt-3 space-y-2">
              {top.map((e) => (
                <li key={e.slug}>
                  <Link href={`/especialidades/${e.slug}`} className="text-small text-white/80 hover:text-white">
                    {e.nombre}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/especialidades" className="text-small text-white/80 hover:text-white underline underline-offset-2">
                  Ver todas
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <div className="eyebrow text-white/60">Sitio</div>
            <ul className="mt-3 space-y-2">
              <li><Link href="/equipo" className="text-small text-white/80 hover:text-white">Equipo</Link></li>
              <li><Link href="/clinica" className="text-small text-white/80 hover:text-white">La clínica</Link></li>
              <li><Link href="/opiniones" className="text-small text-white/80 hover:text-white">Opiniones</Link></li>
              <li><Link href="/agenda" className="text-small text-white/80 hover:text-white">Agenda</Link></li>
              <li><Link href="/privacidad" className="text-small text-white/80 hover:text-white">Privacidad</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="eyebrow text-white/60">Contacto</div>
            <ul className="mt-3 space-y-3 text-small text-white/80">
              <li className="flex gap-2">
                <Icon name="map" size={18} className="shrink-0" />
                <span>{site.address}</span>
              </li>
              <li>
                <a href={`tel:${site.phoneRaw}`} className="hover:text-white inline-flex items-center gap-2">
                  <Icon name="phone" size={18} /> {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-white inline-flex items-center gap-2">
                  <Icon name="mail" size={18} /> {site.email}
                </a>
              </li>
            </ul>

            <div className="mt-5 border-t border-white/10 pt-4">
              <div className="eyebrow text-white/60">Horario</div>
              <ul className="mt-2 space-y-1 text-small text-white/80">
                {site.hours.map((h) => (
                  <li key={h.days}>
                    {h.days}: {h.opens}–{h.closes}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-small text-white/50">
          <div>© {new Date().getFullYear()} {site.name}. Todos los derechos reservados.</div>
          <div className="flex gap-4">
            <Link href="/privacidad" className="hover:text-white">Política de Privacidad</Link>
            <span>Sitio por Upwise Digital Solutions</span>
          </div>
        </div>
      </div>
    </footer>
  );
}