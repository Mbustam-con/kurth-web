"use client";

import { useEffect, useRef, useState } from "react";

type StatCounterProps = {
  // Valor a animar. Acepta strings con formato Chile: "+3.000", "5,0", "243", "98".
  // Si no es numérico parseable (ej: "2k+", "5,0 ★"), se renderiza string estático sin animar.
  value: string | number;
  suffix?: string;
  prefix?: string;
  durationMs?: number;
  decimals?: number;
  className?: string;
};

// Easing cubic-bezier(0.25, 0.1, 0.25, 1) — idéntico al plan DENTORA.
function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

// Parser: "+3.000" → 3000, "5,0" → 5.0 (1 decimal), "243" → 243, "98%" → 98
// Devuelve null si no es numérico (ej: "2k+", "5,0 ★") → el componente renderiza el string sin animar.
function parseValue(raw: string | number): {
  numeric: number;
  decimals: number;
} | null {
  if (typeof raw === "number") return { numeric: raw, decimals: 0 };
  // Normalizar: quita +, %, $, espacios, separa el número del resto.
  let s = raw.trim();
  // Quita un + o % al inicio o final
  s = s.replace(/^[+%]+/, "").replace(/[+%]+$/, "").trim();
  // Formato Chile: "." miles, "," decimales
  if (s.includes(".") && s.includes(",")) {
    // Ambos: "3.000,5" → 3000.5
    const parts = s.replace(/\./g, "").replace(",", ".");
    const n = Number(parts);
    if (Number.isFinite(n)) {
      const dec = parts.includes(".") ? parts.split(".")[1].length : 0;
      return { numeric: n, decimals: dec };
    }
    return null;
  }
  if (s.includes(",")) {
    // Solo coma → "5,0" → 5.0 (decimal)
    const n = Number(s.replace(",", "."));
    if (Number.isFinite(n)) {
      const dec = s.split(",")[1]?.length ?? 0;
      return { numeric: n, decimals: dec };
    }
    return null;
  }
  if (s.includes(".")) {
    const dots = (s.match(/\./g) || []).length;
    if (dots > 1) {
      // "1.000.000" → miles repetidos → solo miles
      const n = Number(s.replace(/\./g, ""));
      if (Number.isFinite(n)) return { numeric: n, decimals: 0 };
      return null;
    }
    // Un solo "." → miramos el contexto: si lo que sigue al punto son 3 dígitos y no quedan otros, suele ser miles (1.000).
    const afterDot = s.split(".")[1];
    if (afterDot && afterDot.length === 3) {
      const n = Number(s.replace(".", ""));
      if (Number.isFinite(n)) return { numeric: n, decimals: 0 };
    }
    // Sino → decimal (3.5 → 3.5)
    const n = Number(s);
    if (Number.isFinite(n)) return { numeric: n, decimals: s.split(".")[1].length };
    return null;
  }
  const n = Number(s);
  if (Number.isFinite(n)) return { numeric: n, decimals: 0 };
  return null;
}

// Formatea el número de vuelta al formato Chile: coma decimal, punto miles.
// decimals=-1 → automático desde input.
function formatChile(n: number, decimals: number): string {
  return n.toLocaleString("es-CL", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function StatCounter({
  value,
  suffix = "",
  prefix = "",
  durationMs = 1400,
  decimals: decimalsProp,
  className = "",
}: StatCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<string>("0");
  const started = useRef(false);

  useEffect(() => {
    const parsed = parseValue(value);
    if (!parsed) {
      // No es numérico → render string estático (ej: "2k+", "5,0 ★")
      setDisplay(String(value));
      return;
    }
    const { numeric: target, decimals: parsedDecimals } = parsed;
    const decimals = decimalsProp ?? parsedDecimals;

    // Reduced motion: inmediato al valor final
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(formatChile(target, decimals));
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setDisplay(formatChile(target, decimals));
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / durationMs);
            const eased = easeOutCubic(t);
            setDisplay(formatChile(target * eased, decimals));
            if (t < 1) requestAnimationFrame(tick);
            else setDisplay(formatChile(target, decimals));
          };
          requestAnimationFrame(tick);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value, durationMs, decimalsProp]);

  return (
    <span ref={ref} className={`stat-counter ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}