import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidad (Ley 21.719) | Clínica Kurth",
  description:
    "Política de Privacidad de Clínica Odontológica Kurth conforme a la Ley 21.719 de Protección de Datos Personales de Chile.",
  alternates: { canonical: "/privacidad" },
  robots: { index: true, follow: true },
};

export default function PrivacidadPage() {
  return (
    <>
      <section className="pt-28 pb-10 sm:pt-36">
        <div className="container-max container-px container-narrow">
          <div className="eyebrow">PRIVACIDAD</div>
          <h1 className="font-display text-display text-brand-deep mt-3">Política de Privacidad</h1>
          <p className="mt-4 text-body text-muted">
            Conforme a la Ley 21.719 de Protección de Datos Personales de Chile. ⚠️ VALIDAR texto final con abogado.
          </p>
        </div>
      </section>

      <Section bg="alt">
        <div className="container-narrow space-y-8 text-body text-ink leading-relaxed">
          <Block title="1. Responsable del tratamiento">
            <p>
              El responsable del tratamiento de tus datos personales es <strong>{site.name}</strong>, con domicilio en {site.address}.
              Contacto: <a href={`mailto:${site.email}`} className="text-brand-bright underline underline-offset-2">{site.email}</a> · <a href={`tel:${site.phoneRaw}`} className="text-brand-bright underline underline-offset-2">{site.phone}</a>.
            </p>
          </Block>

          <Block title="2. Datos que tratamos">
            <p>Cuando agendes o consultas a través de este sitio, recogemos:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Nombre</li>
              <li>Teléfono / WhatsApp</li>
              <li>Email (si lo dejas)</li>
              <li>Especialidad o comentario que escribas</li>
              <li>Parámetros de campaña (UTM) si llegas desde un anuncio — para medir qué tan útil fue</li>
              <li>No recogemos datos sensibles (salud) a través de este sitio.</li>
            </ul>
          </Block>

          <Block title="3. Finalidad">
            <p>Usamos tus datos únicamente para:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Coordinar tu hora y contactarte para confirmar o reagendar.</li>
              <li>Responder lo que nos preguntaste.</li>
              <li>Medir de forma agregada qué tan útil fue el sitio y los anuncios.</li>
            </ul>
            <p className="mt-2">No los usamos para enviar marketing sin tu consentimiento adicional.</p>
          </Block>

          <Block title="4. Base de licitud">
            <p>
              Tratamos tus datos con base en tu <strong>consentimiento</strong>, expresado al marcar el checkbox del formulario
              (Ley 21.719). Puedes retirarlo en cualquier momento sin que afecte la legalidad del tratamiento ya hecho.
            </p>
          </Block>

          <Block title="5. Destinatarios y proveedores tecnológicos">
            <p>
              Para enviar y recibir emails enviamos tu solicitud a través de un proveedor de email bajo encargo (Resend),
              con cifrado en tránsito. Para medir usamos Google Analytics con IP anonimizada, y solo si aceptas el banner de cookies.
              No vendemos ni cedemos tus datos a terceros.
            </p>
          </Block>

          <Block title="6. Plazo de conservación">
            <p>
              Conservamos tus datos el tiempo necesario para responder a tu solicitud y, en todo caso, durante el plazo legal
              aplicable. Si no agendas, los borramos a los 12 meses desde tu último contacto.
            </p>
          </Block>

          <Block title="7. Derechos ARCO">
            <p>Puedes ejercer en cualquier momento tus derechos de:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Acceso</strong>: saber qué datos tenemos de ti.</li>
              <li><strong>Rectificación</strong>: corregir lo que esté mal o desactualizado.</li>
              <li><strong>Eliminación</strong>: pedir que borremos tus datos.</li>
              <li><strong>Oposición</strong>: pedir que dejemos de tratarlos.</li>
            </ul>
            <p className="mt-2">
              Para ejercerlos, escríbenos a <a href={`mailto:${site.email}`} className="text-brand-bright underline underline-offset-2">{site.email}</a>.
            </p>
          </Block>

          <Block title="8. Cookies y medición">
            <p>
              Cargamos Google Analytics solo si aceptas el banner de cookies. Si rechazas, el sitio sigue funcionando igual — solo deja de medirse.
              Puedes cambiar tu decisión borrando el consentimiento en el almacenamiento del navegador y recargando la página.
            </p>
          </Block>

          <Block title="9. Cambios a esta política">
            <p>
              Si cambiamos esta política, lo publicaremos aquí con la fecha actualizada. Si el cambio afecta datos que ya tenemos, te avisaremos por el canal de contacto que dejaste.
            </p>
          </Block>

          <p className="text-small text-muted">
            Última actualización: julio 2026. ⚠️ VALIDAR fecha y revisión con abogado antes de publicar.
          </p>
        </div>
      </Section>

      <Section>
        <div className="container-narrow text-center">
          <h2 className="font-display text-h2 text-brand-deep">¿Quieres ejercer un derecho o tienes una duda?</h2>
          <p className="mt-4 text-body text-muted">Escríbenos. Te respondemos sin vueltas.</p>
          <a
            href={`mailto:${site.email}`}
            className="mt-6 btn-primary-pill"
          >
            <Icon name="mail" size={18} /> {site.email}
          </a>
        </div>
      </Section>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-h3 text-brand-deep mb-2">{title}</h2>
      {children}
    </div>
  );
}
