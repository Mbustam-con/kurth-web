import { ReactNode } from "react";

export type SectionBg = "default" | "alt" | "warm" | "dark" | "navy" | "primary" | "surface-light";

export function Section({
  children,
  className = "",
  bg,
  id,
}: {
  children: ReactNode;
  className?: string;
  bg?: SectionBg;
  id?: string;
}) {
  const bgCls =
    bg === "alt"
      ? "bg-bg-alt"
      : bg === "warm"
      ? "bg-bg-warm"
      : bg === "dark"
      ? "bg-brand-deep text-white"
      : bg === "navy"
      ? "bg-navy text-white"
      : bg === "primary"
      ? "bg-brand-bright text-white"
      : bg === "surface-light"
      ? "bg-surface-light"
      : "";
  return (
    <section id={id} className={`section-py ${bgCls} ${className}`}>
      <div className="container-max container-px">{children}</div>
    </section>
  );
}

export function SectionHeading({
  h2,
  intro,
  align = "start",
  onDark = false,
  onPrimary = false,
}: {
  h2: string;
  intro?: string;
  align?: "start" | "center";
  onDark?: boolean;
  onPrimary?: boolean;
}) {
  const alignCls = align === "center" ? "text-center mx-auto" : "";
  const headingColor = onDark || onPrimary ? "text-white" : "text-brand-deep";
  const subColor = onPrimary ? "text-white/80" : onDark ? "text-white/80" : "text-muted";
  
  return (
    <div className={`max-w-3xl ${alignCls}`}>
      <h2 className={`font-display text-h2 ${headingColor}`}>{h2}</h2>
      {intro && <p className={`mt-4 text-body ${subColor}`}>{intro}</p>}
    </div>
  );
}