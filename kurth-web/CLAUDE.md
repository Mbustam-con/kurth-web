## Reglas de Claude Code para kurth-web

- Stack: Next.js 16.2.9 + React 19.2.4 + Tailwind v4 (PostCSS) + TypeScript. Versión más nueva que la mencionada en el DEV-SPEC.
- "This is NOT the Next.js you know": lee `node_modules/next/dist/docs/` antes de asumir APIs.
- Regla dura: **cero strings de negocio en componentes**. Todo el copy vive en `content/*.ts`.
- Editar copy de una sección → edita su archivo en `content/`, NO el componente.
- Añadir especialidad → crea `content/especialidades/<slug>.ts` y agrega al array en `content/especialidades/index.ts`.
- Diseño: `app/globals.css` es la fuente de verdad. `design-system/kurth-web/MASTER.md` es resumen. Ante conflicto, gana el DEV-SPEC `../Upwise_Web_DEV-SPEC_Clinica_Kurth.md`.
- WhatsApp es CTA aquí (no en landings de campaña).
- PROHIBIDO: emojis como ícono, Inter/Roboto/Poppins, degradados morados, hero centrado con 3 tarjetas idénticas, sombras negras duras.
- No commitear sin instrucción explícita.