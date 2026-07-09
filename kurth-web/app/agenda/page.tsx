import { agenda } from "@/content/agenda";
import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { Section, SectionHeading } from "@/components/ui/Section";
import { HeroSplit } from "@/components/ui/HeroSplit";
import { CTADual } from "@/components/conversion/CTADual";
import { LeadForm } from "@/components/conversion/LeadForm";
import { whatsappHref } from "@/lib/whatsapp";
import { MapEmbed } from "@/components/ui/MapEmbed";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agenda tu hora · Vitacura | Clínica Kurth",
  description:
    "Agenda tu hora. WhatsApp directo o déjanos tus datos y te contactamos dentro del horario de atención para coordinar.",
  alternates: { canonical: "/agenda" },
};

export default function AgendaPage() {
  return (
    <>
      {/* Hero navy glow compacto */}
      <HeroSplit treatment="dark" height="normal" imageAlt="Agenda tu hora en la Clínica Kurth">
        <h1 className="font-display font-medium text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.1] tracking-[-0.02em] max-w-[640px] mb-5">
          Agenda tu hora.
        </h1>
        <p className="font-sans font-light text-[0.95rem] leading-[1.7] max-w-[520px] opacity-70">
          {agenda.hero.sub}
        </p>
      </HeroSplit>

      <Section bg="surface-light">
        <div className="grid gap-5 sm:grid-cols-2">
          {/* WhatsApp */}
          <div className="rounded-2xl bg-white p-6 shadow border border-line flex flex-col">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-pill bg-brand-soft text-brand-bright">
                <Icon name="whatsapp" size={22} />
              </span>
              <h2 className="font-display text-h3 text-brand-deep">{agenda.opciones[0].modo}</h2>
            </div>
            <p className="mt-3 text-body text-muted flex-1">{agenda.opciones[0].desc}</p>
            <a
              href={whatsappHref(agenda.hero.whatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 btn-primary-pill w-full sm:w-auto"
            >
              <Icon name="whatsapp" size={18} /> {agenda.opciones[0].ctaWh}
            </a>
          </div>
          {/* Formulario */}
          <div className="rounded-2xl bg-white p-6 shadow border border-line flex flex-col">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-pill bg-brand-soft text-brand-bright">
                <Icon name="mail" size={22} />
              </span>
              <h2 className="font-display text-h3 text-brand-deep">{agenda.opciones[1].modo}</h2>
            </div>
            <p className="mt-3 text-body text-muted flex-1">{agenda.opciones[1].desc}</p>
            <a
              href="#form"
              className="mt-5 btn-outline-teal w-full sm:w-auto"
            >
              <Icon name="arrow-right" size={18} /> {agenda.opciones[1].ctaWh}
            </a>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading h2="Déjanos tus datos." intro="Te contactamos dentro del horario de atención para coordinar tu hora." />
        <div className="mt-10 max-w-2xl mx-auto">
          <LeadForm pageOrigin="/agenda" />
        </div>
      </Section>

      <Section bg="surface-light">
        <SectionHeading h2={agenda.queEsperar.h2} />
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {agenda.queEsperar.steps.map((s, i) => (
            <div key={i} className="rounded-2xl bg-white p-6 shadow-sm border border-line h-full">
              <div className="font-display font-medium text-[3rem] leading-[1] tracking-[-0.04em] text-brand-bright/15 select-none mb-2">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="font-display text-h4 text-brand-deep">{s.titulo}</div>
              <p className="mt-2 text-small text-muted">{s.texto}</p>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <CTADual whatsappMsg={agenda.hero.whatsappMsg} page="/agenda" location="que-esperar" />
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-h2 text-brand-deep">{site.addressShort}</h2>
            <p className="mt-2 text-body text-muted">{site.address}</p>
            <ul className="mt-5 space-y-2 text-body">
              <li>
                <a href={`tel:${site.phoneRaw}`} className="text-ink hover:text-brand-deep inline-flex items-center gap-2">
                  <Icon name="phone" size={20} className="text-brand-bright" /> {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="text-ink hover:text-brand-deep inline-flex items-center gap-2">
                  <Icon name="mail" size={20} className="text-brand-bright" /> {site.email}
                </a>
              </li>
            </ul>
            <div className="mt-7 border-t border-line pt-5">
              <h3 className="font-display text-h4 text-brand-deep mb-2">Horario de atención</h3>
              <ul className="space-y-1 text-body text-muted">
                {site.hours.map((h) => (
                  <li key={h.days}>
                    {h.days}: <span className="tabular">{h.opens}–{h.closes}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-7">
            <MapEmbed />
          </div>
        </div>
      </Section>
    </>
  );
}
