"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useState, useRef, useEffect } from "react";
import type { Especialidad } from "@/content/types";
import { Icon } from "@/components/ui/Icon";
import { usePathname } from "next/navigation";

export function Megamenu({
  label,
  items,
  overDark = false,
}: {
  label: string;
  items: Especialidad[];
  overDark?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={`relative px-3 py-2 rounded text-body transition-colors inline-flex items-center gap-1 cursor-pointer ${
          overDark
            ? "text-white/75 hover:bg-white/10 hover:text-white"
            : "text-ink hover:bg-brand-soft hover:text-brand-deep"
        } ${pathname.startsWith("/especialidades") ? (overDark ? "text-white font-semibold" : "text-brand-deep font-semibold") : ""}`}
      >
        {label}
        <Icon name="chevron-down" size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
        {pathname.startsWith("/especialidades") && (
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
              <path d="M2 9 Q 50 2, 100 6 T 198 4" stroke={overDark ? "white" : "var(--accent)"} strokeWidth="2.5" vectorEffect="non-scaling-stroke" fill="none" strokeLinecap="round" />
            </svg>
          </motion.div>
        )}
      </button>
      {open && (
        <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[min(90vw,720px)] bg-white shadow-lg border border-line rounded-lg p-2 grid grid-cols-2 gap-1 z-50">
          {items.map((e) => (
            <Link
              key={e.slug}
              href={`/especialidades/${e.slug}`}
              className="px-3 py-2.5 rounded hover:bg-brand-soft transition-colors group"
            >
              <div className="font-sans font-semibold text-body text-ink group-hover:text-brand-deep">{e.nombre}</div>
              {e.tarjetaInicio && (
                <div className="text-small text-muted truncate">{e.tarjetaInicio.beneficio}</div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}