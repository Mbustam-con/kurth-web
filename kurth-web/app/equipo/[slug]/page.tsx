import { notFound } from "next/navigation";
import Link from "next/link";
import { equipo, getProfesional } from "@/content/equipo";
import { getEspecialidad } from "@/content/especialidades";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { CTADual } from "@/components/conversion/CTADual";
import { LeadForm } from "@/components/conversion/LeadForm";
import { HeroSplit } from "@/components/ui/HeroSplit";
import { physicianSchema, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/content/site";
import type { Metadata } from "next";

export const dynamicParams = false;
export function generateStaticParams() {
  return equipo.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProfesional(slug);
  if (!p) return {};
  return {
    title: `${p.nombre} — ${p.especialidadPrincipal} en Vitacura`,
    description: `${p.nombre}, ${p.especialidadPrincipal} en Clínica Kurth. ${p.bio ?? ""}`.slice(0, 160),
    alternates: { canonical: `/equipo/${p.slug}` },
  };
}

export default async function ProfesionalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProfesional(slug);
  if (!p) notFound();

  const especialidades = p.especialidades.map((s) => getEspecialidad(s)).filter(Boolean);
  const jsonLd = [
    physicianSchema({ name: p.nombre, medicalSpecialty: p.especialidadPrincipal, credentials: p.credenciales, url: `${site.url}/equipo/${p.slug}`, image: p.foto }),
    breadcrumbSchema([{ name: "Inicio", url: site.url }, { name: "Equipo", url: `${site.url}/equipo` }, { name: p.nombre, url: `${site.url}/equipo/${p.slug}` }]),
  ];

  const whatsappMsg = `Hola, vengo del sitio web. Quiero una hora con ${p.nombreCorto}.`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero dark full-bleed con foto del profesional */}
      <HeroSplit
        treatment="dark"
        height="normal"
        imageSrc={p.foto}
        imageAlt={p.nombre}
        imageWidth={1200}
        imageHeight={1200}
        imagePriority
      >
        <Link href="/equipo" className="inline-flex items-center gap-2 text-small text-white/70 hover:text-white mb-6 transition-colors">
          <Icon name="arrow-right" size={14} className="rotate-180" /> Volver al equipo
        </Link>
        <div className="eyebrow text-brand-bright mb-3">{p.especialidadPrincipal.toUpperCase()}</div>
        <h1 className="font-display font-medium text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.1] tracking-[-0.02em] max-w-[640px] mb-5">
          {p.nombre}
        </h1>
        {p.bio && <p className="font-sans font-light text-[0.95rem] leading-[1.7] max-w-[520px] mb-8 opacity-70">{p.bio}</p>}

        {p.credenciales.length > 0 && (
          <div className="mb-6 max-w-[520px]">
            <div className="eyebrow text-brand-bright mb-3">Credenciales</div>
            <ul className="space-y-2">
              {p.credenciales.map((c, i) => (
                <li key={i} className="flex gap-3 text-body text-white/85">
                  <Icon name="check" size={18} className="text-brand-bright shrink-0 mt-1" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {especialidades.length > 0 && (
          <div className="mb-6">
            <div className="eyebrow text-brand-bright mb-3">Trata en</div>
            <div className="flex flex-wrap gap-2">
              {especialidades.map((e) => (
                <Link
                  key={e!.slug}
                  href={`/especialidades/${e!.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-pill bg-white/8 border border-white/20 text-white/85 px-3.5 py-1.5 text-small font-semibold hover:bg-white/15 transition-colors"
                >
                  {e!.nombre}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div>
          <CTADual whatsappMsg={whatsappMsg} page={`/equipo/${p.slug}`} location="hero" primaryLabel="Agenda conmigo" whatsappLabel={`WhatsApp a ${p.nombreCorto}`} variant="onDark" />
        </div>
      </HeroSplit>

      <Section>
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <div className="eyebrow text-brand-bright">SOLICITAR HORA</div>
            <h2 className="font-display text-h2 text-brand-deep mt-3">Agenda con {p.nombreCorto}.</h2>
            <p className="mt-4 text-body text-muted">Déjanos tus datos. Te canalizamos con {p.nombreCorto} dentro del horario de atención.</p>
            <div className="mt-6">
              <CTADual whatsappMsg={whatsappMsg} page={`/equipo/${p.slug}`} location="conversion" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <LeadForm pageOrigin={`/equipo/${p.slug}`} />
          </div>
        </div>
      </Section>
    </>
  );
}