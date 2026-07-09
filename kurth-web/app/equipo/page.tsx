import { equipo } from "@/content/equipo";
import { EquipoCard } from "@/components/ui/EquipoCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { HeroSplit } from "@/components/ui/HeroSplit";
import { CTADual } from "@/components/conversion/CTADual";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Equipo de especialistas · Vitacura | Clínica Kurth",
  description:
    "13 especialistas y 10 especialidades en un solo equipo. Conoce a quienes cuidan tu sonrisa en Clínica Kurth, Vitacura.",
  alternates: { canonical: "/equipo" },
};

export default function EquipoHubPage() {
  return (
    <>
      {/* Hero navy glow (sin foto) */}
      <HeroSplit treatment="dark" height="normal" imageAlt="Equipo de la Clínica Kurth">
        <div className="eyebrow text-brand-bright mb-3">EL EQUIPO</div>
        <h1 className="font-display font-medium text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.1] tracking-[-0.02em] max-w-[640px] mb-5">
          13 especialistas, un solo equipo.
        </h1>
        <p className="font-sans font-light text-[0.95rem] leading-[1.7] max-w-[460px] mb-8 opacity-70">
          Que sepan tu nombre no es decoración: es la forma como trabajamos hace más de 35 años.
        </p>
      </HeroSplit>

      <Section bg="surface-light">
        <div className="grid gap-5 grid-cols-2 lg:grid-cols-4">
          {equipo.map((p, i) => (
            <Reveal key={p.slug} delay={i * 40}>
              <EquipoCard profesional={p} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section bg="navy">
        <div className="container-narrow text-center">
          <h2 className="font-display text-h2 text-white">¿Quieres hora con uno de ellos?</h2>
          <p className="mt-4 text-body text-white/80">Escríbenos por WhatsApp o déjanos tus datos. Te canalizamos con el especialista correcto.</p>
          <div className="mt-8 inline-flex">
            <div className="inline-flex">
              <CTADual
                whatsappMsg="Hola, vengo del sitio web. Quiero una hora con uno de los especialistas del equipo."
                page="/equipo"
                location="bloque-final"
                align="center"
                variant="onDark"
              />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
