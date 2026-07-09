# AGENTS.md — kurth-web (sitio Clínica Kurth)

> Memoria del subproyecto `kurth-web/`. Se lee por defecto al iniciar una sesión aquí dentro.

## Stack

- **Next.js 16.2.9 · React 19.2.4 · TypeScript · Tailwind v4 (PostCSS)**
- **`motion` ^12.x** (paquete `motion/react`) — para stagger/blur-up en heroes. Solo en client components (`"use client"`). Respeta `useReducedMotion()`.
- **Esta es una versión más nueva que la que dice el DEV-SPEC (que menciona 14/15).** Sigue las APIs de Next 16 (App Router, `next.config.ts` con TS, `next/font/google`, Metadata API). Si una guía te dice "Esto NO es el Next.js que conoces", lee `node_modules/next/dist/docs/` antes de asumir APIs.
- `next/font` con `Fraunces` (titular) y `Hanken Grotesk` (cuerpo). **PROHIBIDO** Inter/Roboto/Poppins/Plus Jakarta Sans como principal (la dirección visual es "DENTORA adaptado a Kurth", no DENTORA literal).
- **`next lint` fue removido en Next 16** — `npm run lint` está roto en el scaffold. Queda `npm run typecheck` y `npm run build` como verificación primaria. Lint flat-config requiere setup aparte.
- Deploy: Vercel. Solo 1 serverless endpoint (`app/api/lead/route.ts`).

## Regla imviolables (no romper)

1. **Cero strings de negocio dentro de componentes.** Todo el copy, FAQ, perfiles, especialidades, mensajes de WhatsApp y datos de marca viven en `content/*.ts`. Verificable con `grep -rn 'Agenda\|Invisalign\|Kurth\|Vitacura' components/` → debe devolver **0 matches** (solo literales de UI genéricos). Migrar a CMS headless = cambiar la fuente de los mismos objetos tipados, cero refactor de componentes.
2. **Un solo CTA de conversión:** `/agenda`. WhatsApp es CTA aquí (distinto a las landings de campaña). El botón WhatsApp dispara con mensaje precargado distinto por página (`{whatsappMsg}` en `content/*`).
3. **Mobile-first.** Diseño a 360–390px sin overflow, StickyCTA dual en móvil.
4. **Idioma:** español de Chile, "tú", cercano, claro. Sin tecnicismos.
5. **Ley 21.719 de fábrica:** checkbox de consentimiento sin pre-marcar que bloquea el envío, política en `/privacidad`, GA4 solo carga tras opt-in del banner de cookies.
6. **Anti-AI-slop** (ver `design-system/kurth-web/MASTER.md` y DEV-SPEC §3.4): sin degradados morados, sin azules Tailwind por defecto, sin hero centrado genérico con 3 tarjetas idénticas y emojis, sin sombras negras duras. Asimetría (7/5), serif con carácter, dorado escaso (máx 10%).
7. **Sin emojis como iconos.** `Icon` (Lucide stroke 1.5). Solo íconos SVG.
8. **No tocar los docs de estrategia** que viven en la raíz del workspace (`Upwise_*.md`). Son insumos.
9. **No commitear** sin instrucción explícita del usuario.

## Dónde se edita cada cosa

| Para cambiar... | Edita |
| -- | -- |
| Datos de marca (nombre, teléfono, dirección, horas, visión) | `content/site.ts` |
| Copy del inicio | `content/home.ts` |
| Una especialidad (copy, FAQ, precios, hero, galería) | `content/especialidades/<slug>.ts` |
| Añadir una especialidad nueva | Crea `content/especialidades/<slug>.ts` + agrégalo al array en `content/especialidades/index.ts` |
| Perfil del equipo | `content/equipo/<slug>.ts` (o amplía los placeholders en `content/equipo/index.ts`) |
| Reseñas en `/opiniones` | `content/opiniones.ts` |
| Copy de agenda | `content/agenda.ts` |
| Historia de la clínica | `content/clinica.ts` |
| Sistema de diseño (color, sombras, tipografía) | `app/globals.css` (fuente de verdad) |
| Prompts de imagen | `IMAGE-PROMPTS.md` (copia de DEV-SPEC §16) |

## Variables de entorno

```
RESEND_API_KEY=re_xxx           # proveedor del email del formulario
LEAD_TO_EMAIL=clinicakurth@gmail.com   # a quién llegan los leads
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX  # GA4 (carga solo tras consentimiento)
```

Crea `.env.local` con estos valores para correr local.

## Comandos

```bash
npm install
npm run dev         # http://localhost:3000
npm run build
npm run lint
npm run typecheck   # tsc --noEmit
```

## ⚠️ Pendientes de validación con la clínica (marcados con `⚠️ VALIDAR` en todo el content)

- Horario de atención oficial
- Promesa de 2 horas hábiles
- Historia de la clínica (texto de `/clinica`)
- Respuestas clínicas de FAQ
- Formas de pago y convenios reales
- Casos antes/después (sin consentimiento → la sección no se renderiza)
- Bios y fotos de los 11 profesionales restantes del equipo
- Texto legal final de privacidad (revisar con abogado)
- Cifra de reseñas (243 hoy) — actualizar al publicar
- URLs del Wix actual para las redirecciones 301
- `place_id` de Google para esquema y botón "déjanos tu opinión"

## Cómo handoff

El DEV-SPEC canónico está en la raíz del workspace: `../Upwise_Web_DEV-SPEC_Clinica_Kurth.md`. Este repo ya tiene el scaffold y el design system listos — no rescaffoldear. Construye o itera las rutas y componentes nuevos según el spec, respetando las reglas de arriba.