"use client";

import Link from "next/link";
import { motion } from "motion/react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { especialidades } from "@/content/especialidades";
import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { whatsappHref, defaultWhatsappMessage } from "@/lib/whatsapp";
import { StickyCTA } from "./StickyCTA";
import { Megamenu } from "./Megamenu";

type HeaderMode = "dark" | "light";

// Páginas que se renderizan SIN hero oscuro: el Header arranca en modo claro.
// Las rutas son identificadores estructurales (URLs), no copy de negocio.
const LIGHT_ROUTES: string[] = ["/privacidad"];

// Encabezado transparente sobre el hero, barra blanca al hacer scroll.
// `mode` prop opcional — si no se pasa, deriva del pathname (LIGHT_ROUTES o dark por defecto).
// El scroll siempre gana para legibilidad: tras 40px, barra blanca con texto brand-deep.
export function Header({ mode }: { mode?: HeaderMode } = {}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isLightMode = mode ? mode === "light" : LIGHT_ROUTES.includes(pathname);
  const overHeroDark = false;

  const nav: { label: string; href: string; mega?: boolean }[] = [
    { label: "Inicio", href: "/" },
    { label: "Especialidades", href: "/especialidades", mega: true },
    { label: "Equipo", href: "/equipo" },
    { label: "La clínica", href: "/clinica" },
    { label: "Opiniones", href: "/opiniones" },
  ];

  const logo = (
    <Link href="/" className="flex items-center">
      <Image
        src="/imagenes/logo.png"
        alt={site.name}
        width={315}
        height={104}
        className="h-[81px] sm:h-[99px] w-auto object-contain"
        priority
      />
    </Link>
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          overHeroDark
            ? "bg-transparent border-b border-transparent"
            : "backdrop-blur-[10px] bg-white/85 shadow-sm border-b border-line"
        }`}
      >
        <div className="container-max container-px flex items-center gap-4 h-16 sm:h-20">
          {logo}
          <nav className="hidden lg:flex items-center gap-1 ml-6" aria-label="Navegación principal">
            {nav.map((item) =>
              item.mega ? (
                <Megamenu
                  key={item.href}
                  label={item.label}
                  items={especialidades}
                  overDark={overHeroDark}
                />
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative inline-flex items-center px-3 py-2 rounded text-body transition-colors after:hidden before:hidden after:content-none before:content-none ${
                    overHeroDark
                      ? "text-white/75 hover:bg-white/10 hover:text-white"
                      : "text-ink hover:bg-brand-soft hover:text-brand-deep"
                  } ${pathname === item.href ? (overHeroDark ? "text-white font-medium" : "text-brand-deep font-medium") : ""}`}
                  style={{ listStyleType: "none", outline: "none", boxShadow: "none", textDecoration: "none" }}
                >
                  {item.label}
                  {pathname === item.href && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute -bottom-1 left-1 right-1"
                      transition={{ type: "spring", stiffness: 400, damping: 35 }}
                    >
                      <svg
                        className="w-full underline-draw"
                        viewBox="0 0 200 12"
                        preserveAspectRatio="none"
                        aria-hidden
                        style={{ height: "6px", overflow: "visible" }}
                      >
                        <path d="M2 9 Q 50 2, 100 6 T 198 4" stroke={overHeroDark ? "white" : "var(--accent)"} strokeWidth="2.5" vectorEffect="non-scaling-stroke" fill="none" strokeLinecap="round" />
                      </svg>
                    </motion.div>
                  )}
                </Link>
              )
            )}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <a
              href={whatsappHref(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Escríbenos por WhatsApp"
              className={`hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-pill transition-colors ${
                overHeroDark
                  ? "text-white border border-white/35 hover:bg-white/10"
                  : "text-brand-bright border-1.5 border-brand-bright hover:bg-brand-soft"
              }`}
            >
              <Icon name="whatsapp" size={20} />
            </a>
            <Link
              href="/agenda"
              className="btn-primary-pill text-small px-3 shadow-accent"
              style={{ minHeight: "44px", paddingInline: "1rem" }}
            >
              <Icon name="calendar" size={18} />
              <span className="hidden sm:inline">Agenda tu hora</span>
              <span className="sm:hidden">Agenda</span>
            </Link>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Abrir menú"
              aria-expanded={menuOpen}
              className={`lg:hidden h-11 w-11 inline-flex items-center justify-center rounded transition-colors cursor-pointer ${
                overHeroDark ? "text-white hover:bg-white/10" : "text-brand-deep hover:bg-brand-soft"
              }`}
            >
              <Icon name={menuOpen ? "x" : "menu"} size={22} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        nav={nav}
        pathname={pathname}
      />
      <StickyCTA />
    </>
  );
}

function MobileMenu({
  open,
  onClose,
  nav,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  nav: { label: string; href: string; mega?: boolean }[];
  pathname: string;
}) {
  return (
    <div
      className={`fixed inset-0 z-30 lg:hidden transition-all duration-300 ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
      aria-hidden={!open}
    >
      <div className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={onClose} />
      <div
        className={`absolute right-0 top-0 bottom-0 w-[min(88vw,420px)] bg-white shadow-lg flex flex-col p-6 pt-8 overflow-y-auto transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-6">
          <span className="font-display text-brand-deep text-h3">Menú</span>
          <button
            onClick={onClose}
            aria-label="Cerrar menú"
            className="h-11 w-11 inline-flex items-center justify-center rounded hover:bg-brand-soft cursor-pointer"
          >
            <Icon name="x" size={22} className="rotate-180" />
          </button>
        </div>
        <nav className="flex flex-col gap-1" aria-label="Navegación móvil">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-3 rounded text-body border-b border-line ${
                pathname === item.href ? "text-brand-deep font-semibold" : "text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <span className="text-small eyebrow px-3 pt-4 pb-2">Especialidades</span>
          {especialidades.map((e) => (
            <Link
              key={e.slug}
              href={`/especialidades/${e.slug}`}
              className="px-3 py-2.5 rounded text-small text-ink hover:bg-brand-soft hover:text-brand-deep transition-colors"
            >
              {e.nombre}
            </Link>
          ))}
        </nav>
        <div className="mt-6 flex flex-col gap-2">
          <Link
            href="/agenda"
            className="btn-primary-pill w-full"
            style={{ minHeight: "52px" }}
          >
            <Icon name="calendar" size={18} />
            Agenda tu hora
          </Link>
        </div>
      </div>
    </div>
  );
}

// Logotipo textual literal-free: usa el contenido de content/site (import arriba).