import Link from "next/link";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { especialidades, especialidadesAltoTicket, especialidadesEstandar } from "@/content/especialidades";
import { equipo } from "@/content/equipo";
import { opiniones, googleProfileUrl } from "@/content/opiniones";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { TrustStrip } from "@/components/ui/TrustStrip";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CTADual } from "@/components/conversion/CTADual";
import { LeadForm } from "@/components/conversion/LeadForm";
import { ReviewCard } from "@/components/ui/ReviewCard";
import { EquipoCard } from "@/components/ui/EquipoCard";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { HeroSplit } from "@/components/ui/HeroSplit";
import { HeroHomeContent } from "@/components/sections/HeroHomeContent";
import { StatCounter } from "@/components/ui/StatCounter";
import { ServiceCard } from "@/components/ui/ServiceCard";

export default function HomePage() {
  const hero = home.hero;
  const featured = [
    ...especialidadesAltoTicket,
    especialidadesEstandar.find((e) => e.slug === "odontopediatria")!,
  ];
  const opinionesHome = opiniones.slice(0, 4);
  const equipoDestacado = [
    equipo.find((p) => p.slug === "isabel-kurth")!,
    equipo.find((p) => p.slug === "ricardo-munoz")!,
    equipo.find((p) => p.slug === "jose-eugenio-figueroa")!,
    equipo.find((p) => p.slug === "javiera-hosiasson")!,
  ].filter(Boolean);

  return (
    <>
      {/* 1 · Hero full-bleed dark con foto real */}
      <HeroSplit
        treatment="dark"
        height="tall"
        imageSrc="/images/kurth-real/hero_premium_smile.png"
        imageAlt="Paciente sonriendo en Clínica Kurth"
        imageWidth={1920}
        imageHeight={1080}
        imagePriority
        imagePlaceholderLabel="Clínica Kurth"
        imagePosition="translate-x-[15%] lg:translate-x-[25%] [mask-image:linear-gradient(to_right,transparent,black_20%)]"
        className="bg-navy"
      >
        <HeroHomeContent

          h1={hero.h1}
          h1Highlight={hero.h1Highlight}
          sub={hero.sub}
          tagPills={hero.tagPills}
          whatsappMsg={hero.whatsappMsg}
        />
      </HeroSplit>

      {/* 2 · Stats row animado — datos REALES de content/site.ts */}
      <Section bg="default">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 py-6 border-y border-line">
          <div className="lg:w-[160px] lg:shrink-0 lg:self-center">
            <p className="font-sans font-light text-small text-muted leading-[1.6]">
              {home.stats.introLabel}
            </p>
          </div>
          <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {home.stats.items.map((s, i) => (
              <Reveal key={i} delay={i * 60} className="flex flex-col">
                <div className="font-display font-medium text-[clamp(1.8rem,3vw,2.2rem)] tracking-[-0.02em] leading-[1] text-brand-deep">
                  <StatCounter value={s.value} suffix={s.suffix ?? ""} />
                </div>
                <div className="mt-1 font-sans font-light text-small text-muted">{s.label}</div>
              </Reveal>
            ))}
          </div>
          <div className="hidden lg:block w-[200px] h-[150px] rounded-2xl overflow-hidden shrink-0 self-center">
            <ImageSlot
              src="/images/kurth-real/clinic-location.jpg"
              alt="Interior de la Clínica Kurth"
              width={400}
              height={300}
              sizes="200px"
              className="!rounded-2xl w-full h-full object-cover"
            />
          </div>
        </div>
      </Section>

      {/* 3 · Especialidades destacadas — ServiceCard grid con hover photo-scale */}
      <Section bg="surface-light">
        <SectionHeading
          h2="Todo lo que tu sonrisa necesita, en un solo lugar."
          intro="10 especialidades y 13 especialistas coordinados en la misma clínica: no te derivamos afuera."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {featured.length > 0 && (
            <div className="lg:col-span-5">
              <Reveal delay={0}>
                <ServiceCard
                  href={`/especialidades/${featured[0].slug}`}
                  imageSrc={featured[0].imagenes.hero}
                  imageAlt={featured[0].nombre}
                  imagePlaceholderLabel={featured[0].nombre}
                  icon={(featured[0].tarjetaInicio?.icon as Parameters<typeof Icon>[0]["name"]) ?? "tooth"}
                  title={featured[0].nombre}
                  desc={featured[0].tarjetaInicio?.beneficio}
                  linkLabel="Conocer"
                  className="h-full"
                />
              </Reveal>
            </div>
          )}
          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {featured.slice(1).map((e, i) => (
              <Reveal key={e.slug} delay={(i + 1) * 50}>
                <Link
                  href={`/especialidades/${e.slug}`}
                  className="group flex flex-col h-full rounded-2xl bg-white p-5 border border-line shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-pill bg-brand-soft text-brand-deep">
                      <Icon name={(e.tarjetaInicio?.icon as Parameters<typeof Icon>[0]["name"]) ?? "tooth"} size={20} />
                    </span>
                    <h3 className="font-display font-medium text-[1.1rem] leading-tight text-brand-deep group-hover:text-brand-bright transition-colors">
                      {e.nombre}
                    </h3>
                  </div>
                  <p className="font-sans font-light text-[0.85rem] text-muted flex-1 line-clamp-2">
                    {e.tarjetaInicio?.beneficio}
                  </p>
                  <span className="mt-4 font-sans text-[0.8rem] font-semibold tracking-wide text-brand-deep uppercase group-hover:text-brand-bright transition-colors inline-flex items-center gap-1">
                    Conocer <Icon name="arrow-right" size={14} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mt-8 flex justify-end">
          <Link
            href="/especialidades"
            className="inline-flex items-center gap-2 font-sans font-semibold text-[0.9rem] text-brand-bright hover:text-brand-deep transition-colors"
          >
            Ver todas las especialidades <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </Section>

      {/* 4 · Por qué Kurth — navy asymmetric (Impeccable fix) */}
      <Section bg="navy">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <SectionHeading h2={home.porQueKurth.h2} onDark />
            <div className="mt-10 rounded-2xl overflow-hidden shadow-2xl relative aspect-[4/5] w-full hidden sm:block">
              <ImageSlot 
                src="/images/esp/odontologia-general.jpg" 
                alt="Por qué Clínica Kurth" 
                width={800}
                height={1000}
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-1000 ease-out"
              />
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col lg:mt-6">
            {home.porQueKurth.items.map((p, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="py-8 sm:py-10 border-b border-white/10 last:border-b-0">
                  <h3 className="font-display text-[1.65rem] text-white tracking-wide">{p.titulo}</h3>
                  <p className="mt-4 font-sans font-light text-[1rem] text-white/65 leading-[1.75] max-w-[540px]">
                    {p.texto}
                  </p>
                </div>
              </Reveal>
            ))}
            <div className="mt-8">
              <CTADual
                whatsappMsg={home.hero.whatsappMsg}
                page="/"
                location="por-que-kurth"
                variant="onDark"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* 5 · Equipo — retratos premium */}
      <Section>
        <SectionHeading
          h2={home.equipo.h2}
          intro="13 especialistas certificados. Que sepan tu nombre no es decoración: es nuestra identidad."
        />
        <div className="mt-12 grid gap-4 sm:gap-5 grid-cols-2 lg:grid-cols-4">
          {equipoDestacado.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <EquipoCard profesional={p} />
            </Reveal>
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/equipo"
            className="inline-flex items-center gap-2 font-sans font-semibold text-[0.9rem] text-brand-bright hover:text-brand-deep transition-colors"
          >
            {home.equipo.ctaLabel} <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </Section>

      {/* 6 · Opiniones — layout asimétrico con cita destacada */}
      <Section bg="surface-light">
        <SectionHeading
          h2={home.opiniones.h2}
          intro="La confianza de cientos de pacientes hoy está en Google."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* Cita destacada (la primera, más larga) */}
          <div className="lg:col-span-5">
            <Reveal>
              <ReviewCard review={opinionesHome[0]} featured />
            </Reveal>
          </div>
          {/* Resto de citas */}
          <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {opinionesHome.slice(1).map((r, i) => (
              <Reveal key={i} delay={(i + 1) * 80}>
                <ReviewCard review={r} />
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-6">
          <a
            href={googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-sans font-semibold text-[0.9rem] text-brand-bright hover:text-brand-deep transition-colors"
          >
            Lee las {site.trust.reviewCount} reseñas en Google <Icon name="arrow-right" size={16} />
          </a>
          <Link
            href="/opiniones"
            className="inline-flex items-center gap-2 font-sans text-[0.9rem] text-muted hover:text-ink transition-colors"
          >
            Ver selección curada <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </Section>

      {/* 7 · Cómo agendar — Editorial centrado (sin cajas 01/02/03) */}
      <Section bg="navy">
        <div className="max-w-3xl mx-auto text-center py-12 sm:py-20">
          <h2 className="font-display font-medium text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.03em] text-white">
            Tu primera evaluación es sin costo.
          </h2>
          <p className="mt-6 font-sans font-light text-[1.1rem] text-white/70 leading-relaxed max-w-2xl mx-auto">
            Da el primer paso hacia tu nueva sonrisa. Escríbenos y agenda tu escáner 3D inicial en segundos.
          </p>
          <div className="mt-12 flex flex-col items-center gap-6">
            <CTADual
              whatsappMsg={home.hero.whatsappMsg}
              page="/"
              location="como-agendar"
              variant="onDark"
              align="center"
            />
          </div>
        </div>
      </Section>

      {/* 8 · Bloque de conversión — texto + LeadForm */}
      <Section>
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <h2 className="font-display text-h2 text-brand-deep">{home.conversion.h2}</h2>
            <p className="mt-4 text-body text-muted">{home.conversion.sub}</p>
            <div className="mt-6">
              <CTADual
                whatsappMsg={home.conversion.whatsappMsg}
                page="/"
                location="bloque-conversion"
              />
            </div>
            <div className="mt-6">
              <TrustStrip />
            </div>
          </div>
          <div className="lg:col-span-6">
            <LeadForm pageOrigin="/" />
          </div>
        </div>
      </Section>

      {/* 9 · Photo CTA banner DENTORA-style */}
      <section className="relative bg-navy py-16 flex items-center">
        <div className="relative z-10 container-max container-px w-full flex flex-wrap justify-between items-center gap-8">
          <div className="max-w-[560px]">
            <h2 className="font-display font-medium text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.15] tracking-[-0.02em] text-white">
              {home.photoCta.h2}
            </h2>
            <p className="mt-2 font-sans font-light text-[0.88rem] text-white/70 leading-[1.65]">
              {home.photoCta.sub}
            </p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <Link href="/agenda" className="btn-primary-pill">
              <Icon name="calendar" size={18} />
              Agenda tu hora
            </Link>
            <a
              href={`tel:${site.phoneRaw}`}
              className="btn-ghost-on-dark"
            >
              <Icon name="phone" size={18} />
              {site.phone}
            </a>
          </div>
        </div>
      </section>

      {/* 10 · Ubicación */}
      <Section bg="alt">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-h2 text-brand-deep">Vitacura, fácil de llegar.</h2>
            <p className="mt-4 text-body text-muted">{site.address}</p>
            <ul className="mt-6 space-y-3 text-body">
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
            <div className="mt-8 border-t border-line pt-6">
              <h3 className="font-display text-h4 text-brand-deep mb-2">Horario de atención</h3>
              <ul className="space-y-1 text-body text-muted">
                {site.hours.map((h) => (
                  <li key={h.days}>
                    {h.days}: <span className="tabular">{h.opens}–{h.closes}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="https://www.google.com/maps?saddr=My+Location&daddr=Cl%C3%ADnica+Odontol%C3%B3gica+Kurth+Vitacura"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 btn-outline-teal"
            >
              <Icon name="map" size={18} /> Cómo llegar
            </a>
          </div>
          <div className="lg:col-span-7">
            <MapEmbed />
          </div>
        </div>
      </Section>

      {/* 11 · Final CTA — navy con píldora teal (AA). Trust line con claims REALES. */}
      <Section bg="navy">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display font-medium text-[clamp(2rem,4vw,3.5rem)] tracking-[-0.025em] text-white leading-tight">
            {home.finalCta.h2}
          </h2>
          <p className="mt-5 font-sans font-light text-[0.92rem] text-white/85 leading-relaxed">
            {home.finalCta.sub}
          </p>
          <div className="flex gap-4 justify-center flex-wrap mt-10">
            <Link href="/agenda" className="btn-primary-pill">
              <Icon name="calendar" size={18} />
              Agenda tu hora
            </Link>
            <a
              href={`tel:${site.phoneRaw}`}
              className="btn-ghost-on-dark"
            >
              <Icon name="phone" size={18} />
              {site.phone}
            </a>
          </div>
          <div className="flex justify-center gap-x-8 gap-y-2 flex-wrap mt-8">
            {home.finalCta.trustLine.map((t, i) => (
              <span key={i} className="font-sans font-light text-small text-white/85 inline-flex items-center gap-1.5">
                <Icon name="check" size={14} className="text-white" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
