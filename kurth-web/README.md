# kurth-web — nuevo sitio clinicakurth.cl

> Producido por Upwise Digital Solutions para Clínica Odontógica Kurth.
> DEV-SPEC canónico: `/Upwise_Web_DEV-SPEC_Clinica_Kurth.md` (carpeta padre)

Stack: **Next.js 16 · React 19 · TypeScript · Tailwind v4 · `next/font` · Resend · Vercel**.

## Correr local

```bash
npm install
cp .env.example .env.local   # rellena RESEND_API_KEY, LEAD_TO_EMAIL, NEXT_PUBLIC_GA_ID
npm run dev                  # http://localhost:3000
npm run build && npm start
npm run lint
npm run typecheck            # tsc --noEmit
```

## Dónde se edita cada cosa (capa `/content`)

El sitio **no tiene strings de negocio dentro de componentes**. Todo el copy vive en `content/*.ts` con tipos fuertes (`content/types.ts`). Editas el archivo, guardas, Vercel redespliega — sin tocar código.

| Para cambiar | Edita |
| -- | -- |
| Datos de marca (NAP, teléfono, email, horarios, redes) | `content/site.ts` |
| Mensaje de WhatsApp por página | `whatsappMsg` en cada `content/especialidades/*.ts`, `content/home.ts`, etc. |
| Copy del inicio (`/`) | `content/home.ts` |
| Una especialidad (hero, FAQ, precios, especialista) | `content/especialidades/<slug>.ts` |
| Añadir una especialidad nueva | 1) crea `content/especialidades/<nuevo-slug>.ts`; 2) agrégalo al array en `content/especialidades/index.ts`; 3) ya queda en el menú, hub y sitemap |
| Perfil del equipo | `content/equipo/<slug>.ts`; si es uno de los placeholders marcados `⚠️ VALIDAR`, reemplaza el objeto en `content/equipo/index.ts` por un archivo propio |
| Reseñas en `/opiniones` | `content/opiniones.ts` |
| Copy de `/agenda` | `content/agenda.ts` |
| Historia de `/clinica` | `content/clinica.ts` |

El sistema de diseño (color, tipografía, sombras, movimiento) vive en `app/globals.css` y se resume en `design-system/kurth-web/MASTER.md`.

## Variables de entorno

- `RESEND_API_KEY` — proveedor del email del formulario. Sin esto, el endpoint `/api/lead` responde 200 pero loguea error (modo demo).
- `LEAD_TO_EMAIL` — casilla de la clínica que recibe los leads (default: `clinicakurth@gmail.com`).
- `NEXT_PUBLIC_GA_ID` — GA4 (`G-XXXXXXX`). Solo se carga tras el opt-in del banner de cookies (Ley 21.719).

## API del formulario (`POST /api/lead`)

Envía dos emails vía Resend:
1. **A la clínica** (`LEAD_TO_EMAIL`): asunto "Nueva solicitud de hora — [Nombre] ([especialidad])", todos los campos + UTMs + página de origen.
2. **Auto-respuesta al paciente** (si dejó email): confirmación cálida con datos de la clínica y WhatsApp.

El código deja comentado el **punto de extensión** donde se conecta el CRM (GoHighLevel) en fase 3 — sin tocar el form.

## Deploy a Vercel

1. Importa este repo en Vercel.
2. Configura las 3 variables de entorno.
3. Build default de Next.js (sin configuración extra).
4. Conecta dominio `clinicakurth.cl`.
5. Tras publicar: rastrea `clinicakurth.cl/sitemap.xml` del Wix actual y completa las redirecciones 301 en `next.config.ts` (verificable en Google Search Console).

## Migrar a CMS headless (fase posterior)

La capa `/content` está diseñada para reemplazarse por un CMS sin reescribir componentes. Cada tipo está en `content/types.ts`. La fuente cambia; los componentes permanecen.

## Pendientes de validación con la clínica

Marcados con `⚠️ VALIDAR` en el content. Ver `AGENTS.md` para el inventario completo.