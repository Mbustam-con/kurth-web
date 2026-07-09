"use client";

import Link from "next/link";
import { useState, FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { trackEvent, getUtms } from "@/lib/analytics";
import { site } from "@/content/site";
import { especialidades } from "@/content/especialidades";

type Status = "idle" | "submitting" | "success" | "error";

const PHONE_CL = /^(\+?56)?\s?9\s?\d{4}\s?\d{4}$/;

// LeadForm — única pieza que cierra el loop de conversión.
// Consentimiento Ley 21.719 sin pre-marcar que bloquea el envío.
// Honeypot oculto. UTMs inyectados. Estado de éxito con promesa.
export function LeadForm({ pageOrigin }: { pageOrigin: string }) {
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<string[]>([]);
  const [honeypot, setHoneypot] = useState("");
  const [name, setName] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs: string[] = [];
    const fd = new FormData(e.currentTarget);
    const nombre = String(fd.get("nombre") || "").trim();
    const telefono = String(fd.get("telefono") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const especialidad = String(fd.get("especialidad") || "");
    const comentario = String(fd.get("comentario") || "").trim();

    if (!nombre) errs.push("Tu nombre.");
    if (!PHONE_CL.test(telefono.replace(/\s+/g, " ").trim())) errs.push("Teléfono en formato chileno (+56 9 1234 5678).");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.push("Email válido (o déjalo en blanco).");
    if (!consent) errs.push("Debes aceptar el consentimiento.");
    if (honeypot) return;
    if (errs.length) {
      setErrors(errs);
      return;
    }
    setErrors([]);
    setStatus("submitting");
    setName(nombre);

    const utms = getUtms();
    const payload = {
      nombre,
      telefono,
      email,
      especialidad,
      comentario,
      page_origin: pageOrigin,
      utm_source: utms.utm_source,
      utm_medium: utms.utm_medium,
      utm_campaign: utms.utm_campaign,
      utm_term: utms.utm_term,
      utm_content: utms.utm_content,
      website_field: honeypot, // anti-spam
    };

    try {
      const r = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!r.ok) throw new Error("bad");
      setStatus("success");
      trackEvent({
        event: "generate_lead",
        especialidad: especialidad || undefined,
        page_origin: pageOrigin,
        utm_source: utms.utm_source,
        utm_medium: utms.utm_medium,
        utm_campaign: utms.utm_campaign,
        utm_term: utms.utm_term,
        utm_content: utms.utm_content,
      });
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-brand-soft p-6 sm:p-8 border border-line">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-pill bg-ok text-white">
            <Icon name="check" size={20} />
          </span>
          <h3 className="font-display text-h2 text-brand-deep">¡Listo, {name}!</h3>
        </div>
        <p className="mt-3 text-body text-ink">
          Recibimos tu solicitud. Te contactamos dentro del horario de atención para coordinar tu hora.
        </p>
        <p className="mt-3 text-small text-muted">
          ¿Prefieres no esperar? Escríbenos directo por WhatsApp — te respondemos en horario de atención.
        </p>
        <a
          href={`https://wa.me/${site.phoneRaw.replace(/\+/, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-pill border-1.5 border-brand-bright text-brand-bright bg-white/70 px-5 py-2.5 text-small font-semibold hover:bg-brand-soft transition-colors min-h-[44px]"
        >
          <Icon name="whatsapp" size={18} /> WhatsApp directo
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate id="form" className="rounded-2xl bg-white p-6 sm:p-8 shadow-lg border border-line">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Tu nombre" name="nombre" required>
          <input id="nombre" name="nombre" required autoComplete="name" className="kurth-input" />
        </Field>
        <Field label="Teléfono / WhatsApp" name="telefono" required hint="+56 9 1234 5678">
          <input id="telefono" name="telefono" required inputMode="tel" autoComplete="tel" className="kurth-input" placeholder="+56 9 …" />
        </Field>
        <Field label="¿Qué necesitas?" name="especialidad" hint="Opcional">
          <select id="especialidad" name="especialidad" className="kurth-input" defaultValue="">
            <option value="">Control / no estoy seguro</option>
            {especialidades.map((e) => (
              <option key={e.slug} value={e.nombre}>
                {e.nombre}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Email" name="email" hint="Opcional — si quieres auto-respuesta">
          <input id="email" name="email" type="email" autoComplete="email" className="kurth-input" />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Comentario" name="comentario" hint="Opcional">
            <textarea id="comentario" name="comentario" rows={3} className="kurth-input" />
          </Field>
        </div>
        {/* Honeypot anti-spam */}
        <div aria-hidden="true" className="absolute -left-[9999px]">
          <label>
            No llenar
            <input tabIndex={-1} autoComplete="off" name="website_field" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
          </label>
        </div>
      </div>

      <label className="mt-5 flex gap-3 items-start text-small text-muted cursor-pointer">
        <input
          type="checkbox"
          name="consent"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-5 w-5 accent-brand-bright cursor-pointer shrink-0"
          required
        />
        <span className="leading-relaxed">
          Autorizo a {site.name} a contactarme por teléfono, WhatsApp o email para coordinar mi atención. He leído la{" "}
          <Link href="/privacidad" className="text-brand-bright underline underline-offset-2">
            Política de Privacidad
          </Link>{" "}
          y entiendo cómo se tratan mis datos. (Ley 21.719)
        </span>
      </label>

      {errors.length > 0 && (
        <div role="alert" aria-live="polite" className="mt-4 rounded p-3 bg-accent-soft border border-accent/40 text-small text-brand-deep">
          <ul className="list-disc pl-5 space-y-0.5">
            {errors.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      {status === "error" && (
        <div role="alert" aria-live="polite" className="mt-4 rounded p-3 bg-accent-soft border border-accent/40 text-small text-brand-deep">
          No pudimos enviar tu solicitud ahora. Por favor escríbenos directo por WhatsApp o intenta de nuevo en un momento.
        </div>
      )}

      <button
        type="submit"
        disabled={!consent || status === "submitting"}
        className="mt-5 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-pill bg-accent text-brand-deep font-sans font-semibold px-6 py-3.5 text-body shadow-accent hover:-translate-y-0.5 hover:shadow-lg transition-all min-h-[52px] disabled:opacity-50 disabled:hover:translate-y-0 disabled:cursor-not-allowed cursor-pointer"
      >
        <Icon name="send" size={18} />
        {status === "submitting" ? "Enviando…" : "Enviar solicitud"}
      </button>

      <input type="hidden" name="page_origin" value={pageOrigin} />

      <style jsx>{`
        :global(.kurth-input) {
          width: 100%;
          padding: 12px 16px;
          border: 1px solid var(--line);
          border-radius: var(--radius-sm);
          background: var(--bg-alt);
          color: var(--ink);
          font-size: var(--step-0);
          font-family: var(--font-sans);
          min-height: 52px;
          transition: border-color 200ms ease, box-shadow 200ms ease;
        }
        :global(.kurth-input:focus) {
          outline: none;
          border-color: var(--brand-bright);
          box-shadow: 0 0 0 3px rgba(22, 135, 167, 0.18);
        }
        :global(.kurth-input::placeholder) {
          color: var(--muted);
        }
      `}</style>
    </form>
  );
}

function Field({
  label,
  name,
  required,
  hint,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-small font-semibold text-ink mb-1.5">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      {children}
      {hint && <div className="mt-1 text-small text-muted">{hint}</div>}
    </div>
  );
}