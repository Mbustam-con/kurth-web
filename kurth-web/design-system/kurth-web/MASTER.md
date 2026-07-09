# Design System — Clínica Kurth (sitio completo)

> **FUENTE DE VERDAD:** `app/globals.css` + DEV-SPEC §3 (`Upwise_Web_DEV-SPEC_Clinica_Kurth.md`).
> Este archivo es un resumen operativo. Cualquier conflicto → gana el DEV-SPEC, salvo donde este archivo registra un pivote explícito del sistema (jul 2026: teal vibrante + CTA unificado).

**Dirección estética (jul 2026 — pivote DENTORA):** "Editorial clínico moderno con floors oscuros". La calma editorial de lujo sigue — pero ahora hay **secciones oscuras (`--navy` #060C14)** alternando con claras, **CTA unificado teal vibrante** (no dorado), y héroes full-bleed con foto en TODAS las páginas. La elegancia viene de la precisión (espaciado, tipografía, sombras sutiles), no de los efectos. La sonrisa sigue siendo el héroe.

- **Editorial** serifa (Fraunces) + grotesca humanista (Hanken Grotesk) intactas — **PROHIBIDO** Plus Jakarta Sans como reemplazo (NO es DENTORA literal; es DENTORA adaptado a la voz editorial de Kurth).
- **Voz:** clínica premium moderna, no fría. El diferenciador sigue siendo **calidez familiar** — la oscuridad se usa con fotografía cálida siempre.

## Color (60-30-10, reposicionado)

| Rol | Hex | Var |
| -- | -- | -- |
| Fondo | `#FFFFFF` | `--bg` |
| Fondo alt / secciones | `#F4F8F8` | `--bg-alt` |
| Fondo cálido (w warm) | `#EEF8FB` | `--bg-warm` |
| Surface light (services/FAQ) | `#EEF2F7` | `--surface-light` |
| Marca profundo (solo decorativo) | `#083F62` | `--brand-deep` |
| Marca | `#1687A7` | `--brand` |
| **Marca brillante (teal vibrante, nuevo DENTORA)** | **`#0BB8B8`** | `--brand-bright` |
| Marca soft | `#DFF5FA` | `--brand-soft` |
| **Navy (heroes/Process/Footer oscuros, nuevo DENTORA)** | **`#060C14`** | `--navy` |
| Navy soft | `#0A1520` | `--navy-soft` |
| Acento (microdetalles: ★, subrayado, eyebrows sobre dark) | `#C9A24B` | `--accent` |
| Acento soft | `#F3E8CC` | `--accent-soft` |
| Texto | `#14242B` | `--ink` |
| Muted | `#5C6B72` | `--muted` |
| Línea | `#E6ECEC` | `--line` |

**Regla (CAMBIO):** 60% blancos/neutros · 30% teal (`--brand-bright` + `--brand` + `--navy` oscuros) · ~10% oro **reservado ahora a microdetalles** (estrellas ★, `GoldUnderline` del H1 del home, eyebrow accent en secciones sobre dark). El **CTA principal ya no es dorado — es teal vibrante**.

## Tipografía

- **Titulares:** `Fraunces` (serif, optical-sizing, 400–600, tracking −0.01em en H1). Sin cambios.
- **Cuerpo/UI:** `Hanken Grotesk` (400/500/600/700). Sin cambios.
- **PROHIBIDO** Inter/Roboto/Arial/Open Sans/Lato/Montserrat/Poppins/Plus Jakarta Sans como principal.
- Cargadas vía `next/font` con `display: swap` y subset `latin`.

## Botones — sistema de pills (CAMBIO)

Unificado a pills con `border-radius: var(--radius-pill)`, alto ≥52px. **Todos los CTA teal usan texto `--navy`** (contraste AA ≈ 7,6:1 con `--brand-bright` — `text-white` sobre teal es ~2,4:1 y está prohibido).

| Clase | Cuándo | Composición |
| -- | -- | -- |
| `.btn-primary-pill` | CTA principal, en secciones claras y sobre hero dark | `bg-brand-bright text-navy` |
| `.btn-on-primary-pill` | CTA principal sobre la sección final teal | `bg-navy text-white` (sí, blanco sobre navy — AA ≈ 17:1) |
| `.btn-ghost-on-dark` | WhatsApp / phone sobre hero/Process/Footer navy | `bg-transparent border-white/35 text-white` |
| `.btn-outline-teal` | WhatsApp / secundario en secciones claras | `bg-transparent border-brand-bright text-navy` |

Hover: lift `-translate-y-0.5` y shadow-accent. Active: scale `.98`. Focus-visible: anillo `--brand-bright` offset 2px.
Reduced-motion: transitions a 0.01ms.

## Componentes

- **Tarjetas:** radio 16/24px, sombra difusa tintada con el teal de marca (jamás negra dura), hover lift 4px **más inner image scale 1.05** (el card no escala, solo el `<img>` interno — ver `ServiceCard`).
- **HeroSplit** (nuevo): full-bleed con `--navy` + overlay left-to-right + bottom fade. Variantes `treatment: "dark"` (default) y `"warm"` (odontopediatría). Alturas `tall` (80–90vh home/alto-ticket) y `normal` (50–60vh inner pages, no entierra el CTA bajo el fold).
- **StatCounter** (nuevo, client): rAF + IntersectionObserver threshold 0.3, fire once, easing cúbico, 1400ms. Respeta `prefers-reduced-motion` (estado final inmediato). Parser soporta formato Chile (`+3.000`, `5,0`, `243`, `2k+`). No anima strings no-numéricos.
- **Inputs:** alto ≥52px, label siempre visible, focus halo teal-vibrante.
- **Header:** `mode: "dark" | "light"` prop (default `"dark"`), transparente sobre hero con texto blanco → al `scroll >40px` barra blanca con backdrop blur + texto brand-deep. Páginas en `LIGHT_ROUTES` (ej: `/privacidad`) arrancan en modo `light` por pathname. Scroll siempre gana para legibilidad.
- **Footer:** `bg-navy` (#060C14), eyebrow `text-white/60`, separadores `border-white/10`.

## Secciones (rhythm DENTORA adaptado)

| # | Sección | bg |
| -- | -- | -- |
| Hero | HeroSplit dark (full-bleed foto) | `navy` + foto + overlay |
| Stats row | bordeada top/bottom `--line` | `bg` (white) |
| Especialidades grid | `surface-light` | `--surface-light` |
| Por qué Kurth / Process | navy con step number gigante `text-white/[0.08]` | `--navy` |
| Equipo / vision | warm | `--bg-warm` |
| Opiniones | white | `--bg` |
| Photo CTA banner | full-bleed foto + gradient teal-navy | `navy` + foto |
| Conversion | text + LeadForm | `--bg` |
| Final CTA | solid teal | `--brand-bright` + texto blanco |
| Footer | navy | `--navy` |

## Movimiento

- **Framer Motion (`motion/react`):** stagger word-by-word en el H1 del home con variants `fadeUp` (opacity 0 → 1, y 22 → 0, blur 6px → 0, delay i×0.08s). `useReducedMotion()` opt-out → estado final inmediato sin animación.
- **Page-load hero** (sin motion): stagger 70–90ms, `translateY(12px) + opacity 0→1` — sigue disponible para heroes sin Framer.
- **Scroll-reveal** por sección: `Reveal` (IntersectionObserver, una vez, threshold 0.12).
- **StatCounter** rAF + IO 0.3, una sola vez. Easing `cubic-bezier(0.25, 0.1, 0.25, 1)`, 1400ms.
- **Hovers:** lift 4px, 160–280ms `ease-out`. Inner image scale 1.05 en `ServiceCard`.
- **Subrayado dorado** SVG "dibujado a mano" en la palabra resaltada del H1 del inicio, trazado al cargar (`underline-draw`).
- **`prefers-reduced-motion: reduce`** → todo estático (Reveal, Motion, StatCounter, hero staggers). Cero CLS por animación (solo `translate`/`opacity`/`blur`).

## Iconografía

`Icon` (Lucide stroke 1.5px, 20–24px). **Nunca emojis como íconos.**

## Anti-"AI slop" — lista negra (vigente)

❌ Inter/Roboto/Poppins/Plus Jakarta Sans · ❌ degradados morados · ❌ azul Tailwind por defecto · ❌ hero centrado genérico con 3 tarjetas idénticas y emojis · ❌ sombras negras duras · ❌ todo 50/50 simétrico · ❌ 4 radios distintos · ❌ stock de dientes perfectos irreales · ❌ secciones planas monótonas · ❌ animaciones que rebotan · ❌ stock obvio · ❌ texto blanco sobre teal como CTA (fail AA) · ❌ cifras inventadas en stats/trust lines (usan SOLO datos de `content/site.ts` o `content/home.ts`).

✅ Serif con carácter + grotesca humanista · dorado escaso (microdetalles, máx 10%) · asimetría (7/5, 5/7) · profundidad sutil · restraint · heroes oscuros con fotografía cálida (no quirófanos ni instrumental close-up en inner pages).

## Prompts de imagen — regla de tono (jul 2026)

Personas + luz cálida: paciente + profesional + interacción humana. **Prohibido** en inner pages: "quirófano con iluminación quirúrgica", "instrumental periodontal close-up", "cross-section de implante", "instrumentos rotativos". Reutilizar prompts centrados en personas del DEV-SPEC §16. Ver `IMAGE-PROMPTS.md`.

## Dependencias

- `motion` (^12.x) — para stagger/blur-up en heroes. Solo en client components (`"use client"`).
- `next` 16.2.9 · `react` 19.2.4 · `tailwind` v4 (PostCSS).

## QA verification (nuevo)

- Verificación de contraste AA para CTAs — verificar `#0BB8B8` + `#060C14` (navy text on teal) ≈ 7,6:1.
- `grep -rn 'Kurth|Invisalign|Vitacura' components/` → debe devolver 0 matches de copy (labels de nav como "La clínica" son estructurales, no marketing).
- Cero cifras inventadas: stats row y trust lines renderizar SOLO con datos reales de `content/site.ts` o `content/home.ts`. Si una cifra está marcada `⚠️ VALIDAR`, renderizarla como string estático sin animar.