import { clinica } from "@/content/clinica";
import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CTADual } from "@/components/conversion/CTADual";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { HeroSplit } from "@/components/ui/HeroSplit";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "La clínica · Nuestra historia | Clínica Kurth Vitacura",
  description:
    "Más de 35 años en Vitacura. De una consulta a una clínica con 10 especialidades y 13 especialistas, sin perder el trato cercano.",
  alternates: { canonical: "/clinica" },
};

export default function ClinicaPage() {
  return (
    <>
      <HeroSplit
        treatment="dark"
        height="normal"
        imageSrc="/images/kurth-real/clinic-location.jpg"
        imageAlt="Clínica Kurth · Vitacura"
        imageWidth={1600}
        imageHeight={1000}
        imagePriority
      >
        <h1 className="font-display font-medium text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.1] tracking-[-0.02em] max-w-[640px] mb-5">
          {clinica.hero.h1}
        </h1>
        <p className="font-sans font-light text-[0.95rem] leading-[1.7] max-w-[460px] mb-8 opacity-70">
          {clinica.hero.sub}
        </p>
        <div>
          <CTADual whatsappMsg={clinica.hero.whatsappMsg} page="/clinica" location="hero" variant="onDark" />
        </div>
      </HeroSplit>

      <Section bg="alt">
        <SectionHeading h2="De una consulta a una clínica completa." />
        <div className="mt-8 grid gap-5">
          {clinica.historia.map((p, i) => (
            <Reveal key={i} delay={i * 60}>
              <p className="text-body text-ink leading-relaxed max-w-3xl">{p}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {clinica.cifras.map((c, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="rounded-2xl bg-white p-6 shadow-sm border border-line text-center hover:shadow-lg transition-shadow duration-300">
                <div className="font-display text-h2 text-brand-deep tabular">{c.titulo}</div>
                <div className="mt-1 text-small text-muted">{c.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section bg="warm">
        <SectionHeading h2={site.vision} />
        <p className="mt-4 text-body text-muted max-w-2xl">
          Esa es la frase que guía cada decisión: desde cómo saludamos hasta qué especialidad sumamos. Si no te ayuda a ti o a tu familia, no lo hacemos.
        </p>
      </Section>

      <Section>
        <SectionHeading h2="El equipamiento detrás del trato." intro="Tecnología que respeta al paciente: lo justo para diagnosticar bien y planificar con calma." />
        <div className="mt-8 grid sm:grid-cols-2 gap-4">
          {clinica.technologias.map((t, i) => (
            <Reveal key={i} delay={i * 40}>
              <div className="flex gap-3 rounded-2xl bg-white p-5 border border-line shadow-sm h-full hover:shadow-md transition-shadow duration-300">
                <Icon name="sparkle" size={22} className="text-brand-bright shrink-0 mt-0.5" />
                <span className="text-body text-ink">{t}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section bg="alt">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-h2 text-brand-deep">Cómo llegar.</h2>
            <p className="mt-4 text-body text-muted">{site.address}</p>
            <a
              href="https://www.google.com/maps?saddr=My+Location&daddr=Cl%C3%ADnica+Odontol%C3%B3gica+Kurth+Vitacura"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-pill border-1.5 border-brand-bright text-brand-bright px-5 py-2.5 text-small font-semibold hover:bg-brand-soft min-h-[44px]"
            >
              <Icon name="map" size={18} /> Cómo llegar
            </a>
          </div>
          <div className="lg:col-span-7">
            <MapEmbed />
          </div>
        </div>
      </Section>

      <Section>
        <div className="container-narrow text-center">
          <h2 className="font-display text-h2 text-brand-deep">Conversemos.</h2>
          <p className="mt-4 text-body text-muted">Escríbenos por WhatsApp o déjanos tus datos. Te orientamos sin presión.</p>
          <div className="mt-6 inline-flex">
            <CTADual whatsappMsg={clinica.hero.whatsappMsg} page="/clinica" location="bloque-final" align="center" />
          </div>
        </div>
      </Section>
    </>
  );
}
