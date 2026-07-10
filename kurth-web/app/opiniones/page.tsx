import { opiniones, googleProfileUrl, googleReviewUrl } from "@/content/opiniones";
import { site } from "@/content/site";
import { Stars } from "@/components/ui/Stars";
import { ReviewCard } from "@/components/ui/ReviewCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { HeroSplit } from "@/components/ui/HeroSplit";
import { CTADual } from "@/components/conversion/CTADual";
import { Icon } from "@/components/ui/Icon";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Opiniones de pacientes · 5,0★ Google | Clínica Kurth",
  description: `Reseñas reales de pacientes: ${site.trust.rating}★ en Google con ${site.trust.reviewCount} reseñas. La confianza que Clínica Kurth ha ganado en Vitacura.`,
  alternates: { canonical: "/opiniones" },
};

export default function OpinionesPage() {
  return (
    <>
      {/* Hero navy glow (sin foto) */}
      <HeroSplit treatment="dark" height="normal" imageAlt="Opiniones de pacientes de la Clínica Kurth">
        <div className="eyebrow text-brand-bright mb-3">OPINIONES</div>
        <h1 className="font-display font-medium text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.1] tracking-[-0.02em] max-w-[640px] mb-5">
          Lo que dicen quienes ya se atienden aquí.
        </h1>
        <p className="font-sans font-light text-[0.95rem] leading-[1.7] max-w-[460px] mb-6 opacity-70">
          Cientos de pacientes dejan en Google lo que les hicimos sentir. Esta es una selección curada; el resto está en nuestro perfil de Google.
        </p>
        <div className="inline-flex items-center gap-3 rounded-pill bg-white/10 border border-white/20 px-4 py-2">
          <Stars count={5} size={18} />
          <span className="font-sans font-semibold text-white text-small">
            {site.trust.rating} · {site.trust.reviewCount} reseñas en Google
          </span>
        </div>
      </HeroSplit>

      <Section bg="surface-light">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {opiniones.map((r, i) => (
            <Reveal key={i} delay={i * 40}>
              <ReviewCard review={r} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="container-narrow text-center">
          <h2 className="font-display text-h2 text-brand-deep">Lee las {site.trust.reviewCount} reseñas en Google</h2>
          <p className="mt-4 text-body text-muted">Cada una es un paciente real. Agradecemos cada palabra.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-pill"
            >
              <Icon name="star" size={18} /> Ver perfil en Google
            </a>
            {!googleReviewUrl.includes("⚠️VALIDAR") && (
              <a
                href={googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-teal"
              >
                <Icon name="send" size={18} /> Déjanos tu opinión
              </a>
            )}
          </div>
        </div>
      </Section>

      <Section bg="navy">
        <div className="container-narrow text-center">
          <h2 className="font-display text-h2 text-white">¿Es tu turno?</h2>
          <p className="mt-4 text-body text-white/80">Agenda con calma. Muchas reseñas empezaron igual que tú.</p>
          <div className="mt-8 inline-flex">
            <CTADual
              whatsappMsg="Hola, me gustaría información para agendar una hora de evaluación."
              page="/opiniones"
              location="bloque-final"
              align="center"
              variant="onDark"
            />
          </div>
        </div>
      </Section>
    </>
  );
}
