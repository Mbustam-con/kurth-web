import { notFound } from "next/navigation";
import Link from "next/link";
import { especialidades, getEspecialidad } from "@/content/especialidades";
import { especialistasPorEspecialidad } from "@/content/equipo";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { TrustStrip } from "@/components/ui/TrustStrip";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CTADual } from "@/components/conversion/CTADual";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { EquipoCard } from "@/components/ui/EquipoCard";
import { LeadForm } from "@/components/conversion/LeadForm";
import { HeroSplit } from "@/components/ui/HeroSplit";
import { faqSchema, breadcrumbSchema, medicalProcedureSchema } from "@/lib/schema";
import { site } from "@/content/site";
import type { Metadata } from "next";

export const dynamicParams = false;

export function generateStaticParams() {
  return especialidades.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const e = getEspecialidad(slug);
  if (!e) return {};
  return {
    title: e.seo.title,
    description: e.seo.description,
    alternates: { canonical: `/especialidades/${e.slug}` },
    openGraph: { title: e.seo.title, description: e.seo.description, url: `${site.url}/especialidades/${e.slug}` },
  };
}

export default async function EspecialidadPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = getEspecialidad(slug);
  if (!e) notFound();

  const especialistas = especialistasPorEspecialidad(e.slug);
  const jsonLd = [faqSchema(e.faq), medicalProcedureSchema({ name: e.nombre, url: `${site.url}/especialidades/${e.slug}`, description: e.seo.description }), breadcrumbSchema([{ name: "Inicio", url: site.url }, { name: "Especialidades", url: `${site.url}/especialidades` }, { name: e.nombre, url: `${site.url}/especialidades/${e.slug}` }])];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero full-bleed — dark (default) o warm (odontopediatría) */}
      <HeroSplit
        treatment={e.hero.treatment ?? "dark"}
        height="normal"
        imageSrc={e.imagenes.hero}
        imageAlt={e.nombre}
        imageWidth={1600}
        imageHeight={1000}
        imagePriority
        imagePlaceholderLabel={e.nombre}
      >
        {e.hero.badge && (
          <span className="inline-flex items-center gap-2 rounded-pill mb-5 px-3 py-1.5 bg-brand-bright/15 border border-brand-bright/40">
            <Icon name="sparkle" size={14} className="text-brand-bright" />
            <span className="font-sans font-semibold text-small text-brand-bright">
              {e.hero.badge}
            </span>
          </span>
        )}
        <h1 className="font-display font-medium text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.1] tracking-[-0.02em] max-w-[640px] mb-5">
          {e.hero.h1}
        </h1>
        <p className="font-sans font-light text-[0.95rem] leading-[1.7] max-w-[460px] mb-8 opacity-70">
          {e.hero.sub}
        </p>
        <div className="mb-4">
          <CTADual
            whatsappMsg={e.whatsappMsg}
            page={`/especialidades/${e.slug}`}
            location="hero"
            variant={e.hero.treatment === "warm" ? "default" : "onDark"}
          />
        </div>
      </HeroSplit>

      {/* ¿Es para ti? — solo alto ticket */}
      {e.plantilla === "alto-ticket" && e.esParaTi && (
        <Section bg="alt">
          <SectionHeading h2="Si te reconoces en alguna de estas, conversemos." />
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {e.esParaTi.map((p, i) => (
              <Reveal key={i} delay={i * 40}>
                <div className="flex gap-3 rounded bg-white p-4 border border-line shadow-sm h-full">
                  <Icon name="check" size={20} className="text-ok shrink-0 mt-0.5" />
                  <span className="text-body text-ink">{p}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* Qué tratamos — estándar */}
      {e.plantilla === "estandar" && e.queTratamos && (
        <Section bg="alt">
          <SectionHeading h2="Casos que vemos acá." />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {e.queTratamos.map((q, i) => (
              <Reveal key={i} delay={i * 40}>
                <div className="flex gap-3 rounded bg-white p-5 border border-line shadow-sm h-full">
                  <Icon name={q.icon} size={22} className="text-brand-bright shrink-0 mt-0.5" />
                  <div>
                    <div className="font-sans font-semibold text-body text-brand-deep">{q.titulo}</div>
                    <p className="text-small text-muted mt-1">{q.texto}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* Cómo funciona */}
      {e.pasos && (
        <Section>
          <SectionHeading
            h2="Paso a paso, sin misterio."
            intro="Saber lo que viene quita el miedo más que cualquier anestesia."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {e.pasos.map((s, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="rounded-2xl bg-white p-6 shadow-sm border border-line h-full hover:shadow-lg transition-shadow duration-300">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-pill bg-accent-soft text-brand-deep font-display font-semibold">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="mt-4 font-display text-h4 text-brand-deep">{s.titulo}</div>
                  <p className="mt-2 text-small text-muted leading-relaxed">{s.texto}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      )}
 
      {/* Por qué Kurth — navy */}
      {e.porQueKurth && (
        <Section bg="navy">
          <SectionHeading h2="Lo que sí te conviene saber." onDark />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {e.porQueKurth.map((p, i) => (
              <Reveal key={i} delay={i * 60}>
                <div className="group h-full rounded-2xl bg-white/[0.03] border border-white/8 backdrop-blur-sm p-6 hover:bg-white/[0.07] hover:border-accent/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="font-sans text-[0.72rem] font-bold tracking-widest text-accent mb-4">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div className="font-display text-h4 text-white group-hover:text-accent transition-colors duration-300">{p.titulo}</div>
                    <p className="mt-3 text-small text-white/60 leading-[1.65]">{p.texto}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10">
            <CTADual whatsappMsg={e.whatsappMsg} page={`/especialidades/${e.slug}`} location="por-que-kurth" variant="onDark" />
          </div>
        </Section>
      )}

      {/* El / Los especialista(s) */}
      {especialistas.length > 0 && (
        <Section>
          <SectionHeading h2={especialistas.length > 1 ? "Los especialistas que te tratan" : "El especialista que te trata"} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {especialistas.slice(0, 4).map((p, i) => (
              <Reveal key={p.slug} delay={i * 50}>
                <EquipoCard profesional={p} />
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* Antes/después (condicional — solo si hay content) */}
      {e.imagenes.antesDespues && e.imagenes.antesDespues.length > 0 && (
        <Section bg="warm">
          <SectionHeading h2="Casos reales. Con consentimiento de los pacientes." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {e.imagenes.antesDespues.map((c, i) => (
              <Reveal key={i} delay={i * 60}>
                <div className="rounded-lg overflow-hidden bg-white shadow border border-line">
                  <div className="aspect-square bg-brand-soft">
                    <ImageSlot src={c.image} alt={c.label} width={600} height={600} placeholderLabel={c.label} />
                  </div>
                  <div className="p-3 text-small text-muted">{c.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 text-small text-muted max-w-2xl">
            Todos los casos son de pacientes reales, publicados con su consentimiento informado firmado.
          </p>
        </Section>
      )}

      {/* Financiamiento — solo alto ticket */}
      {e.plantilla === "alto-ticket" && e.financiamiento && (
        <Section>
          <SectionHeading h2="Hablemos claro del valor." intro={e.financiamiento.mensaje} />
          <div className="mt-6 flex flex-wrap gap-2">
            {e.financiamiento.chips.map((c, i) => (
              <span key={i} className="inline-flex items-center gap-1.5 rounded-pill bg-brand-soft text-brand-deep px-3.5 py-1.5 text-small font-semibold">
                <Icon name="check" size={14} className="text-ok" /> {c}
              </span>
            ))}
          </div>
          <p className="mt-4 text-small text-muted max-w-2xl">{e.financiamiento.microcopy}</p>
        </Section>
      )}

      {/* FAQ — solo si se aporta contenido (no respuestas clínicas inventadas) */}
      {e.faq.length > 0 && (
        <Section bg="alt">
          <SectionHeading h2="Lo que la mayoría se pregunta." />
          <div className="mt-10">
            <FaqAccordion faq={e.faq} />
          </div>
        </Section>
      )}

      {/* Conversión */}
      <Section>
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-h2 text-brand-deep">Agenda tu hora.</h2>
            <p className="mt-4 text-body text-muted">Elige cómo prefieres: WhatsApp directo o déjanos tus datos y te contactamos nosotros.</p>
            <div className="mt-6">
              <CTADual whatsappMsg={e.whatsappMsg} page={`/especialidades/${e.slug}`} location="conversion" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <LeadForm pageOrigin={`/especialidades/${e.slug}`} />
          </div>
        </div>
      </Section>
    </>
  );
}