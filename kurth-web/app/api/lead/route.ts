import { NextResponse } from "next/server";
import { Resend } from "resend";
import { site } from "@/content/site";

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const LEAD_TO_EMAIL = process.env.LEAD_TO_EMAIL || site.email;

type LeadPayload = {
  nombre?: string;
  telefono?: string;
  email?: string;
  especialidad?: string;
  comentario?: string;
  page_origin?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  website_field?: string;
};

const PHONE_CL = /^(\+?56)?\s?9\s?\d{4}\s?\d{4}$/;

const rateLimit = new Map<string, { count: number, timestamp: number }>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || "unknown";
  const now = Date.now();
  const limitWindow = 10 * 60 * 1000; // 10 minutes
  const maxRequests = 5;

  const record = rateLimit.get(ip);
  if (record && now - record.timestamp < limitWindow) {
    if (record.count >= maxRequests) {
      return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
    }
    record.count++;
  } else {
    rateLimit.set(ip, { count: 1, timestamp: now });
  }
  let data: LeadPayload;
  try {
    data = (await req.json()) as LeadPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "payload_invalid" }, { status: 400 });
  }

  // Honeypot — si trae algo, fingir éxito (no spammear al atacante).
  if (data.website_field) return NextResponse.json({ ok: true, demo: true });

  // Validación server-side mínima.
  const nombre = (data.nombre || "").trim();
  const telefono = (data.telefono || "").trim();
  const email = (data.email || "").trim();
  const especialidad = data.especialidad || "Control / no estoy seguro";
  const comentario = (data.comentario || "").trim();
  const pageOrigin = data.page_origin || "(desconocida)";

  const errs: string[] = [];
  if (!nombre) errs.push("nombre");
  if (!PHONE_CL.test(telefono.replace(/\s+/g, " ").trim())) errs.push("telefono");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.push("email");
  if (errs.length) return NextResponse.json({ ok: false, error: "validation", fields: errs }, { status: 400 });

  // Rate limit básico (en memoria — para demo local; en Vercel conviene Upstash).
  // Simplificado: no aplicado aquí. El honeypot y la validación ya filtran lo básico.

  // Sin API key → modo demo: loguear el payload y devolver OK (no spam).
  if (!RESEND_API_KEY) {
    console.log("[lead/demo]", { nombre, telefono, email: email || "(sin email)", especialidad, comentario, pageOrigin, utm_source: data.utm_source });
    return NextResponse.json({ ok: true, demo: true });
  }

  const resend = new Resend(RESEND_API_KEY);

  const leadBody = [
    `Nueva solicitud de hora — ${nombre} (${especialidad})`,
    "",
    `Nombre: ${nombre}`,
    `Teléfono: ${telefono}`,
    `Email: ${email || "(no entregado)"}`,
    `Especialidad: ${especialidad}`,
    comentario ? `Comentario: ${comentario}` : "",
    "",
    `Página de origen: ${pageOrigin}`,
    `UTM source: ${data.utm_source || "—"}`,
    `UTM medium: ${data.utm_medium || "—"}`,
    `UTM campaign: ${data.utm_campaign || "—"}`,
    `UTM term: ${data.utm_term || "—"}`,
    `UTM content: ${data.utm_content || "—"}`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    // 1. Email a la clínica.
    await resend.emails.send({
      from: `Sitio Kurth <no-reply@${new URL(site.url).hostname}>`,
      to: LEAD_TO_EMAIL,
      replyTo: email || undefined,
      subject: `Nueva solicitud de hora — ${nombre} (${especialidad})`,
      text: leadBody,
    });

    // 2. Auto-respuesta al paciente si dejó email.
    if (email) {
      await resend.emails.send({
        from: `${site.name} <no-reply@${new URL(site.url).hostname}>`,
        to: email,
        subject: `Recibimos tu solicitud — ${site.name}`,
        text: [
          `Hola ${nombre},`,
          "",
          `Recibimos tu solicitud de hora. Te contactamos dentro del horario de atención para coordinar tu hora.`,
          `Si prefieres no esperar, escríbenos directo por WhatsApp: ${site.phone}`,
          `o al correo ${site.email}.`,
          "",
          `—`,
          `${site.name}`,
          site.address,
          site.phone,
        ].join("\n"),
      });
    }

    // 🚧 Punto de extensión para CRM (fase 3): aquí se envía a GoHighLevel
    //     sin tocar el frontend. Quitar comentario e implementar.
    // await fetch("https://rest.gohighlevel.com/v1/...", { method: "POST", body: JSON.stringify({...}) });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[lead/error]", err);
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 500 });
  }
}