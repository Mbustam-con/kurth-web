"use client";

import { useState } from "react";
import type { FaqItem } from "@/content/types";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export function FaqAccordion({ faq }: { faq: FaqItem[] }) {
  return (
    <div className="max-w-3xl mx-auto divide-y divide-line border-y border-line">
      {faq.map((item, i) => (
        <Reveal key={i} delay={i * 30}>
          <FaqRow item={item} />
        </Reveal>
      ))}
    </div>
  );
}

function FaqRow({ item }: { item: FaqItem }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full text-left py-5 flex items-center gap-4 cursor-pointer group"
      >
        <span className="font-display text-h4 text-brand-deep flex-1">{item.q}</span>
        <span
          className={`shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-pill border border-line text-brand-bright transition-transform ${
            open ? "rotate-180 bg-brand-soft" : ""
          }`}
        >
          <Icon name="chevron-down" size={16} />
        </span>
      </button>
      {open && (
        <div className="pb-5 text-body text-muted leading-relaxed pr-12">{item.a}</div>
      )}
    </div>
  );
}