"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/content/site";

// Hero del home Premium: full-bleed oscuro con foto, animación en bloque (crossfade).
// Sin eyebrow (anti-slop) ni stagger palabra por palabra.

type HeroHomeContentProps = {
  h1: string;
  h1Highlight?: string;
  sub: string;
  tagPills: string[];
  whatsappMsg: string;
};

export function HeroHomeContent({
  h1,
  h1Highlight,
  sub,
  tagPills,
}: HeroHomeContentProps) {
  const reduce = useReducedMotion();
  
  // Animación unificada (bloque por bloque, no palabra por palabra).
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: "blur(0px)",
      transition: { duration: reduce ? 0 : 0.8, ease: "easeOut" } 
    }
  };

  // Resaltado de la palabra clave con SVG.
  const h1Lower = h1.toLowerCase();
  const highlightLower = h1Highlight?.toLowerCase() ?? "";
  
  const tokens: { word: string; highlight: boolean }[] = [];
  h1.split(/\s+/).forEach((word) => 
    tokens.push({ 
      word, 
      highlight: !!highlightLower && h1Lower.includes(highlightLower) && word.toLowerCase().replace(/[^a-záéíóúüñ]/gi, "") === highlightLower.replace(/[^a-záéíóúüñ]/gi, "") 
    })
  );

  return (
    <motion.div 
      className="max-w-[680px]"
      initial="hidden"
      animate="visible"
      variants={{
        visible: { transition: { staggerChildren: 0.15 } }
      }}
    >
      {/* 1. Titular Desnudo (sin eyebrow) */}
      <motion.h1 
        variants={fadeUp}
        className="font-display text-[clamp(2.8rem,6vw,5.5rem)] leading-[1.05] tracking-[-0.02em] mb-6"
      >
        {tokens.map((t, idx) => (
          <span
            key={idx}
            className={t.highlight ? "relative inline-block whitespace-nowrap mr-[0.25em]" : "inline-block mr-[0.25em]"}
          >
            {t.word}
            {t.highlight && (
              <svg
                className="absolute left-0 -bottom-1 w-full underline-draw"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path d="M2 9 Q 50 2, 100 6 T 198 4" stroke="var(--accent)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              </svg>
            )}
          </span>
        ))}
      </motion.h1>

      {/* 2. Subtítulo */}
      <motion.p
        variants={fadeUp}
        className="font-sans font-light text-[1.05rem] text-white/70 leading-[1.65] max-w-[480px] mb-10"
      >
        {sub}
      </motion.p>

      {/* 3. CTA Premium */}
      <motion.div
        variants={fadeUp}
        className="flex flex-wrap gap-5 items-center mb-12"
      >
        <Link href="/agenda" className="btn-primary-pill">
          Agenda tu evaluación
        </Link>
        <div className="flex items-center gap-3">
          <span className="w-8 h-[1px] bg-white/20 hidden sm:block" />
          <a
            href={`tel:${site.phoneRaw}`}
            className="font-sans font-medium text-[0.85rem] text-white/70 hover:text-white transition-colors uppercase tracking-widest"
          >
            Llámanos
          </a>
        </div>
      </motion.div>

      {/* 4. Tags */}
      <motion.div
        variants={fadeUp}
        className="flex flex-wrap gap-3"
      >
        {tagPills.map((tag, i) => (
          <span key={i} className="font-sans font-medium text-[0.75rem] text-white/50 tracking-wide uppercase">
            {tag}
          </span>
        ))}
      </motion.div>
    </motion.div>
  );
}