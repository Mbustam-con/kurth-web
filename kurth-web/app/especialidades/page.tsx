import Link from "next/link";
import { especialidades, especialidadesAltoTicket, especialidadesEstandar } from "@/content/especialidades";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { HeroSplit } from "@/components/ui/HeroSplit";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { CTADual } from "@/components/conversion/CTADual";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Especialidades dentales en Vitacura | Clínica Kurth",
  description:
    "Ortodoncia/Invisalign, implantes, estética, rehabilitación, odontopediatría y 5 especialidades más. 13 especialistas en una sola clínica en Vitacura.",
  alternates: { canonical: "/especialidades" },
};

export default function EspecialidadesHubPage() {
  return (
    <>
      {/* Hero navy glow (sin foto) */}
      <HeroSplit treatment="dark" height="normal" imageAlt="Especialidades de la Clínica Kurth">
        <div className="eyebrow text-brand-bright mb-3">ESPECIALIDADES</div>
        <h1 className="font-display font-medium text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.1] tracking-[-0.02em] max-w-[640px] mb-5">
          10 especialidades en una sola clínica.
        </h1>
        <p className="font-sans font-light text-[0.95rem] leading-[1.7] max-w-[460px] mb-8 opacity-70">
          No tiene sentido derivarte afuera cuando lo que necesitas está aquí. Estas son las áreas en las que trabajamos.
        </p>
      </HeroSplit>

      <Section bg="surface-light">
        <h2 className="font-display text-h2 text-brand-deep mb-2">Tratamientos principales</h2>
        <p className="text-body text-muted mb-10">Cuatro áreas donde más conviene planificar con calma.</p>
        <Grid list={especialidadesAltoTicket} />
      </Section>

      <Section>
        <h2 className="font-display text-h2 text-brand-deep mb-2">Resto de especialidades</h2>
        <p className="text-body text-muted mb-10">Prevención, control y áreas que resuelven problemas puntuales.</p>
        <Grid list={especialidadesEstandar} />
      </Section>

      <Section bg="navy">
        <div className="container-narrow text-center">
          <h2 className="font-display text-h2 text-white">¿No estás seguro qué necesitas?</h2>
          <p className="mt-4 text-body text-white/80">Escríbenos. En la evaluación te orientamos hacia la especialidad correcta — sin presión, sin sobrediagnóstico.</p>
          <div className="mt-8 inline-flex">
            <CTADual whatsappMsg="Hola, me gustaría agendar una hora, pero no estoy seguro de qué especialidad necesito. ¿Me orientan?" page="/especialidades" location="bloque-final" align="center" variant="onDark" />
          </div>
        </div>
      </Section>
    </>
  );
}

function Grid({ list }: { list: typeof especialidades }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((e, i) => (
        <Reveal key={e.slug} delay={i * 50}>
          <ServiceCard
            href={`/especialidades/${e.slug}`}
            imageSrc={e.imagenes.hero}
            imageAlt={e.nombre}
            imagePlaceholderLabel={e.nombre}
            icon={(e.tarjetaInicio?.icon as Parameters<typeof Icon>[0]["name"]) ?? "tooth"}
            title={e.nombre}
            desc={e.tarjetaInicio?.beneficio}
            linkLabel="Conocer"
          />
        </Reveal>
      ))}
    </div>
  );
}
