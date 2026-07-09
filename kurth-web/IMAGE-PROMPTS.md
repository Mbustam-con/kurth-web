# Imágenes — dirección visual y prompts listos para GPT Image

Este documento reemplaza la lógica anterior de “subject + bloque de estilo” por un sistema operativo para producir imágenes que sí calcen con el sitio real. Cada imagen tiene ruta, uso, objetivo, referencia visual y prompt completo listo para pegar en ChatGPT/GPT Image.

Los prompts están en inglés porque GPT Image responde mejor a terminología fotográfica en inglés. Las instrucciones de uso están en español.

## 1. Regla madre

Primero se usan fotos reales de Kurth. La IA solo rellena huecos donde falta una escena genérica: especialidades, interiores, pacientes anónimos o detalles clínicos no identificables.

No generar con IA a personas reales del equipo. Para perfiles y equipo, usar solo fotos reales en `public/images/kurth-real/equipo/`. Si falta una foto, mantener placeholder o pedir imagen a la clínica.

## 2. Cómo usar esto en ChatGPT

Para cada imagen:

1. Sube como referencia la foto real indicada si existe.
2. Si no existe foto real, sube screenshot de la sección donde irá la imagen o de la home actual del sitio.
3. Pega el prompt completo del slot.
4. Pide una sola imagen, sin texto ni logos.
5. Guarda el resultado con el nombre exacto indicado.
6. Déjalo en `kurth-web/public/images/<ruta>`.

Checklist antes de aceptar una imagen:

- Debe parecer una clínica dental premium y cálida de Vitacura, no un hospital frío.
- Debe sostener overlay oscuro en hero: sujeto idealmente hacia la derecha y espacio limpio a la izquierda para texto.
- Debe funcionar recortada a 4:3 en `ServiceCard` y a 16:9/3:2 en hero.
- No debe tener texto, marcas, logos, agua, manos deformes ni dientes de stock demasiado blancos.
- No debe mostrar sangre, instrumental dentro de la boca, pabellón ni cirugía gráfica.

## 3. Referencias visuales base

Usar estas fotos como ancla de estilo antes de inventar nuevas escenas:

| Referencia | Uso |
| -- | -- |
| `public/images/kurth-real/clinic-hero.jpg` | Luz, recepción, calidez real de Kurth, hero home. |
| `public/images/kurth-real/clinic-location.jpg` | Interior real y escala del lugar. |
| `public/images/kurth-real/invisalign-aligners.jpg` | Ortodoncia/Invisalign, tono de tratamiento premium sin ser quirúrgico. |
| `public/images/kurth-real/frenillos.jpg` | Banner CTA y lenguaje odontológico más cercano. |
| `public/images/kurth-real/frenillos-transparentes.jpg` | Alternativa para ortodoncia/estética si calza mejor. |

Si se usa una foto real como referencia, pedir explícitamente “match the warmth, color grading and clinical atmosphere of the reference image, but do not copy the exact person or composition”.

## 4. Especificaciones técnicas

| Slot | Tamaño recomendado | Uso |
| -- | -- | -- |
| Especialidades `esp/*.jpg` | `1536x1024` | Hero de especialidad + tarjeta en home/hub. |
| Hero home alternativo | `1536x1024` y opcional `1024x1536` | Solo si se reemplaza la foto real actual. |
| Banner CTA | `1536x1024` o `1920x1080` | Franja horizontal con overlay. |
| Interiores/detalles | `1536x1024` | Secciones de clínica, ubicación, galería. |
| Retratos reales de equipo | No IA | Usar fotos reales exclusivamente. |

Parámetros sugeridos: `quality: high`, `background: opaque`, formato JPG.

## 5. Prompts prioritarios por slot

### 5.1 `public/images/esp/implantes-dentales.jpg`

**Dónde va:** `content/especialidades/implantes-dentales.ts` → `imagenes.hero`. Se usa en `/especialidades/implantes-dentales` y en la tarjeta de especialidades del home.

**Objetivo visual:** transmitir alivio y recuperación de seguridad. Implantes es un tratamiento de alto valor; la imagen debe sentirse humana, no quirúrgica.

**Referencia a adjuntar:** `clinic-hero.jpg` o `clinic-location.jpg` para ambiente; no usar referencias quirúrgicas.

**Prompt completo:**

```text
Create a photorealistic editorial photograph for a premium dental clinic website in Vitacura, Santiago, Chile.

Scene: a confident Chilean / Latin-American man in his late 50s sitting comfortably in a modern dental consultation chair, smiling with genuine relief after discussing dental implants. A friendly dentist is partially visible beside him, softly out of focus, not identifiable as a real person. The mood is reassuring, calm and hopeful: this is about recovering confidence to eat, speak and smile again.

Composition: horizontal 3:2 image, subject placed on the right third, with clean negative space on the left for website headline text and a dark navy overlay. Camera at eye level, natural expression, no exaggerated pose. The image must also work cropped to 4:3 for a service card.

Environment: refined family dental clinic, warm but modern, pale oak details, matte white surfaces, subtle teal accents, a few plants, clean and uncluttered. Match the warmth and clinical atmosphere of the attached Kurth reference photo, without copying the exact layout.

Lighting and camera: full-frame editorial photography, 85mm lens, f/1.8, shallow depth of field, soft natural window light with warm golden undertones, high-end skincare-brand calm crossed with serious medicine. Realistic skin texture and realistic healthy teeth, never artificially white.

Strict negatives: no surgery, no blood, no gore, no implant screw close-ups, no dental instruments inside the mouth, no operating room, no masks dominating the scene, no text, no logos, no watermarks, no UI overlays, no distorted hands, no extra fingers, no plastic skin, no stock-photo smile.

Output: 1536x1024, high quality, photorealistic, opaque background.
```

### 5.2 `public/images/esp/estetica-dental.jpg`

**Dónde va:** `content/especialidades/estetica-dental.ts` → `imagenes.hero`. Se usa en `/especialidades/estetica-dental` y tarjeta.

**Objetivo visual:** estética premium sin “dientes falsos”. Debe vender naturalidad, armonía facial y confianza, no blanqueamiento agresivo.

**Referencia a adjuntar:** `clinic-hero.jpg` para color y luz. Si se adjunta una sonrisa de referencia, pedir naturalidad, no copia.

**Prompt completo:**

```text
Create a photorealistic editorial beauty photograph for the cosmetic dentistry page of a premium family dental clinic in Vitacura, Santiago, Chile.

Scene: a Chilean / Latin-American woman in her early 40s with a natural, elegant smile, relaxed expression and realistic healthy teeth with subtle natural variation. She is seated in a refined dental consultation room, not in active treatment. The feeling should be fresh, rested, confident and understated, like premium skincare photography, not a dental whitening ad.

Composition: horizontal 3:2 image, face and smile on the right third, with soft negative space on the left for website text and a navy overlay. Crop should remain strong as a 4:3 service card. Avoid extreme close-up; include enough face and environment to feel human and premium.

Environment: warm modern clinic, pale oak, matte white, subtle teal and navy accents, clean background, soft plants or blurred architectural detail. Match the warmth and color grading of the attached Kurth reference image.

Lighting and camera: full-frame camera, 85mm f/1.8 lens, shallow depth of field, soft natural side window light, slightly warm color grade, sharp focus on eyes and smile, real skin texture.

Strict negatives: no fake Hollywood-white teeth, no before/after collage, no dental shade guide, no mouth-only crop, no lipstick-ad exaggeration, no text, no logos, no watermarks, no UI overlays, no distorted teeth, no waxy skin, no stock-photo pose.

Output: 1536x1024, high quality, photorealistic, opaque background.
```

### 5.3 `public/images/esp/rehabilitacion-oral.jpg`

**Dónde va:** `content/especialidades/rehabilitacion-oral.ts` → `imagenes.hero`. Se usa en página y tarjeta.

**Objetivo visual:** planificación y confianza para casos complejos. Debe sentirse como conversación clara, no procedimiento.

**Referencia a adjuntar:** `clinic-location.jpg` para interior; si hay foto real de sala de consulta, usarla.

**Prompt completo:**

```text
Create a photorealistic editorial photograph for an oral rehabilitation page on a premium dental clinic website in Vitacura, Santiago, Chile.

Scene: a relaxed Chilean / Latin-American couple in their early 60s sitting across a light wooden consultation table from a caring female dentist. They are reviewing a simple dental model and a tablet with an abstract, blurred treatment plan, with no readable text. The couple looks calm and hopeful, as if they finally understand the path to restore their smile.

Composition: horizontal 3:2, consultation moment on the right half, generous clean negative space on the left for headline text and overlay. Natural candid feel, not posed. Must work cropped to 4:3 in a service card.

Environment: premium but warm family dental clinic, pale oak table, matte white surfaces, subtle teal accents, navy details, natural plants, uncluttered. Match the warmth and materials of the attached Kurth reference photo.

Lighting and camera: full-frame editorial photography, 50mm or 85mm lens, f/2, shallow depth of field, soft natural window light, warm calm color grade, realistic skin texture.

Strict negatives: no surgery, no blood, no mouth close-up, no dental drill, no scary x-rays, no readable text on tablet, no logos, no watermarks, no UI overlays, no distorted hands, no extra fingers, no stock-photo cheesiness.

Output: 1536x1024, high quality, photorealistic, opaque background.
```

### 5.4 `public/images/esp/odontopediatria.jpg`

**Dónde va:** `content/especialidades/odontopediatria.ts` → `imagenes.hero`. Página con `hero.treatment: "warm"`, por eso necesita más aire, luz y cercanía.

**Objetivo visual:** reforzar la fortaleza histórica de Kurth: calma con niños y clínica familiar. No infantilizar con colores chillones.

**Referencia a adjuntar:** `clinic-hero.jpg` por calidez y recepción familiar.

**Prompt completo:**

```text
Create a photorealistic editorial photograph for the pediatric dentistry page of a warm premium family dental clinic in Vitacura, Santiago, Chile.

Scene: a Chilean / Latin-American child around 7 years old sitting comfortably in a dental chair, smiling or giggling naturally while a warm female pediatric dentist shows a small round dental mirror as a friendly object, not as a procedure. The interaction should feel safe, playful, patient and professional. The dentist is generic and not identifiable as a real Kurth team member.

Composition: horizontal 3:2, child and dentist interaction slightly to the right, bright clean negative space on the left. The image will be used in a warm, light hero, so keep the scene airy and luminous. It must also crop well to 4:3 for a service card.

Environment: refined family dental clinic, warm daylight, pale oak, matte white, soft teal accents, a friendly but uncluttered room. Avoid childish cartoons or saturated primary colors. Match the warm atmosphere of the attached Kurth reference photo.

Lighting and camera: full-frame camera, 85mm f/1.8, shallow depth of field, soft natural window light, bright high-key exposure, realistic skin and teeth, candid editorial feel.

Strict negatives: no crying child, no fear, no mouth forced open, no instruments inside mouth, no needles, no masks dominating the face, no cartoons, no text, no logos, no watermarks, no distorted hands, no extra fingers, no stock-photo exaggeration.

Output: 1536x1024, high quality, photorealistic, opaque background.
```

### 5.5 `public/images/esp/odontologia-general.jpg`

**Dónde va:** `content/especialidades/odontologia-general.ts` → `imagenes.hero`.

**Objetivo visual:** rutina preventiva sin miedo. La persona debe verse tranquila, no como “paciente enfermo”.

**Referencia a adjuntar:** `clinic-location.jpg`.

**Prompt completo:**

```text
Create a photorealistic editorial photograph for the general dentistry page of a premium family dental clinic in Vitacura, Santiago, Chile.

Scene: a calm Chilean / Latin-American adult patient during a gentle routine dental check-up, smiling slightly and relaxed. A dentist is nearby with a small mirror visible but not inside the mouth. The image should communicate prevention, trust and simplicity.

Composition: horizontal 3:2, patient on the right third, clean negative space on the left for website headline and overlay. Calm and human, not procedural. Must work as a 4:3 service card crop.

Environment: warm modern dental clinic, pale oak, matte white, subtle teal accents, clean room, soft background blur. Match the attached Kurth reference image for warmth and premium clinical feel.

Lighting and camera: full-frame editorial photograph, 85mm f/1.8, shallow depth of field, soft natural window light, warm color grade, realistic skin texture and natural teeth.

Strict negatives: no surgical lighting, no open-mouth close-up, no dental drill, no blood, no fear, no text, no logos, no watermarks, no distorted hands, no extra fingers, no fake white teeth, no stock-photo cheesiness.

Output: 1536x1024, high quality, photorealistic, opaque background.
```

### 5.6 `public/images/esp/periodoncia.jpg`

**Dónde va:** `content/especialidades/periodoncia.ts` → `imagenes.hero`.

**Objetivo visual:** salud de encías como bienestar y prevención. Evitar cualquier imagen gráfica.

**Referencia a adjuntar:** `clinic-location.jpg` o screenshot de la página.

**Prompt completo:**

```text
Create a photorealistic editorial photograph for a periodontics page on a premium dental clinic website in Vitacura, Santiago, Chile.

Scene: a caring dentist explaining gum health to a Chilean / Latin-American adult patient using a simple dental model on a consultation table. The patient looks calm and reassured. The image should feel educational, preventive and wellness-oriented, not clinical or graphic.

Composition: horizontal 3:2, interaction on the right, negative space on the left for website headline and dark overlay. Keep the dental model subtle and tasteful. Must crop well to 4:3 for service cards.

Environment: refined clinic consultation room, pale oak table, matte white, soft teal accents, navy details, plants, clean background. Match the warmth and premium calm of the attached Kurth reference.

Lighting and camera: full-frame camera, 85mm f/1.8, shallow depth of field, soft natural light, warm understated color grade, realistic skin texture.

Strict negatives: no gum close-up, no bleeding, no periodontal probe inside mouth, no surgery, no frightening clinical imagery, no text, no logos, no watermarks, no distorted hands, no extra fingers, no stock-photo look.

Output: 1536x1024, high quality, photorealistic, opaque background.
```

### 5.7 `public/images/esp/endodoncia.jpg`

**Dónde va:** `content/especialidades/endodoncia.ts` → `imagenes.hero`.

**Objetivo visual:** alivio y “salvar tu diente” sin dolor. Endodoncia suele dar miedo; la imagen debe bajar ansiedad.

**Referencia a adjuntar:** `clinic-location.jpg`.

**Prompt completo:**

```text
Create a photorealistic editorial photograph for an endodontics page on a premium dental clinic website in Vitacura, Santiago, Chile.

Scene: a relaxed Chilean / Latin-American adult patient sitting in a modern dental chair after treatment, smiling softly with relief. A dentist is nearby in soft focus, and a blurred digital dental x-ray screen appears far in the background with no readable details. The mood should communicate: we can save your tooth calmly and professionally.

Composition: horizontal 3:2, patient on right third, clean negative space on left for headline and dark overlay. Calm, human, not procedural. Must remain strong as 4:3 service card crop.

Environment: warm premium dental clinic, matte white, pale oak, subtle teal and navy accents, uncluttered, natural light. Match the attached Kurth reference photo for color and warmth.

Lighting and camera: full-frame editorial photography, 85mm f/1.8, shallow depth of field, soft natural window light, warm color grade, sharp focus on face, realistic skin and teeth.

Strict negatives: no root canal instrument close-up, no files inside tooth, no open mouth close-up, no blood, no pain expression, no scary x-ray, no text, no logos, no watermarks, no distorted hands, no extra fingers, no fake teeth.

Output: 1536x1024, high quality, photorealistic, opaque background.
```

### 5.8 `public/images/esp/cirugia-oral.jpg`

**Dónde va:** `content/especialidades/cirugia-oral.ts` → `imagenes.hero`.

**Objetivo visual:** seguridad y explicación previa, no cirugía. La imagen debe reducir miedo.

**Referencia a adjuntar:** `clinic-location.jpg` o screenshot del hero dark.

**Prompt completo:**

```text
Create a photorealistic editorial photograph for an oral surgery page on a premium dental clinic website in Vitacura, Santiago, Chile.

Scene: a reassured Chilean / Latin-American young adult patient having a calm pre-surgery conversation with an oral surgeon in a bright consultation room. They are seated, looking at each other with trust. The surgeon may hold a tablet with an abstract blurred scan, no readable text. This is consultation and planning, not the surgery itself.

Composition: horizontal 3:2, patient and surgeon on the right side, generous negative space on the left for website headline and dark navy overlay. Must crop well to 4:3 for service cards.

Environment: refined modern dental clinic, pale oak, matte white, subtle teal accents, navy details, clean and calm. Match the attached Kurth reference for warmth and clinical atmosphere.

Lighting and camera: full-frame camera, 85mm f/1.8, shallow depth of field, soft natural window light, warm calm color grade, realistic skin texture.

Strict negatives: no operating room, no surgical tools, no masks as main visual, no blood, no gore, no extraction close-up, no open mouth, no text, no logos, no watermarks, no distorted hands, no extra fingers, no cold hospital lighting.

Output: 1536x1024, high quality, photorealistic, opaque background.
```

### 5.9 `public/images/esp/trastornos-temporomandibulares.jpg`

**Dónde va:** `content/especialidades/trastornos-temporomandibulares.ts` → `imagenes.hero`.

**Objetivo visual:** alivio de dolor mandibular, bruxismo/tensión, enfoque de bienestar.

**Referencia a adjuntar:** `clinic-location.jpg`.

**Prompt completo:**

```text
Create a photorealistic editorial photograph for a temporomandibular disorders page on a premium dental clinic website in Vitacura, Santiago, Chile.

Scene: a Chilean / Latin-American adult patient gently touching their jaw with a subtle expression of relief while a caring dentist explains the treatment plan beside them. The mood is calm, wellness-oriented and reassuring, focused on relieving tension, jaw pain and bruxism.

Composition: horizontal 3:2, patient on right third, clean negative space on the left for website headline and overlay. Natural gesture, not exaggerated pain. Must crop well to 4:3 for service cards.

Environment: warm refined dental consultation room, pale oak, matte white, soft teal accents, navy details, plants, uncluttered. Match the attached Kurth reference image for warmth and premium clinical mood.

Lighting and camera: full-frame editorial photograph, 85mm f/1.8, shallow depth of field, soft natural window light, slightly warm color grade, realistic skin texture.

Strict negatives: no dramatic pain expression, no medical diagram, no mouth appliance close-up, no surgery, no text, no logos, no watermarks, no distorted hands, no extra fingers, no plastic skin, no stock-photo cheesiness.

Output: 1536x1024, high quality, photorealistic, opaque background.
```

### 5.10 `public/images/esp/ortodoncia-invisalign.jpg` opcional

**Dónde va:** ya existe `content/especialidades/ortodoncia-invisalign.ts` usando `/images/kurth-real/invisalign-aligners.jpg`. Solo generar si la foto actual no funciona en hero/tarjeta.

**Objetivo visual:** mantener Invisalign premium, discreto y adulto. No reemplazar una foto real buena sin necesidad.

**Referencia a adjuntar:** `invisalign-aligners.jpg` obligatoria.

**Prompt completo:**

```text
Create a photorealistic editorial photograph for an Invisalign and orthodontics page on a premium dental clinic website in Vitacura, Santiago, Chile.

Scene: a professional Chilean / Latin-American woman in her mid-30s holding a nearly invisible clear dental aligner between her fingers near her chin, smiling naturally and calmly at the camera. She should feel confident, discreet and modern, not like a stock model. The clear aligner is visible but subtle.

Composition: horizontal 3:2, woman on right third, clean negative space on left for website headline and dark navy overlay. Must work cropped to 4:3 for a service card. Match the visual warmth and dental context of the attached Invisalign/Kurth reference image, but do not copy the exact person.

Environment: refined premium family dental clinic, pale oak, matte white, subtle teal accents, clean background, soft plants, warm daylight.

Lighting and camera: full-frame camera, 85mm f/1.8, shallow depth of field, soft natural window light, warm color grade, realistic skin texture and natural teeth.

Strict negatives: no braces close-up, no open mouth close-up, no fake white teeth, no text, no logos, no watermarks, no distorted fingers, no extra fingers, no plastic skin, no stock-photo exaggeration.

Output: 1536x1024, high quality, photorealistic, opaque background.
```

## 6. Prompts de páginas y banners

### 6.1 `public/images/kurth-real/clinic-hero.jpg` reemplazo opcional

**Dónde va:** `app/page.tsx` hero home actual. Hoy ya hay foto real, por lo tanto no reemplazar salvo que el recorte sea malo.

**Objetivo visual:** familia, trayectoria y recepción cálida. Es la foto más importante del sitio.

**Referencia a adjuntar:** foto real actual + screenshot del hero home.

**Prompt completo:**

```text
Create a photorealistic editorial hero photograph for the homepage of Clínica Odontológica Kurth, a premium family dental clinic in Vitacura, Santiago, Chile.

Scene: a warm Chilean / Latin-American family, a mother around 40 and her 8-year-old child, being welcomed by a friendly receptionist at the front desk of an upscale dental clinic. The moment should feel real, calm and familiar, as if this clinic has cared for generations of the same family.

Composition: horizontal 3:2, people and reception detail on the right side, large clean negative space on the left for the headline “Más de 35 años cuidando las sonrisas de Vitacura.” The image will receive a dark navy overlay, so keep faces readable and warm. Avoid symmetrical corporate reception shot.

Environment: match the attached real Kurth reference: warm reception, pale oak or warm wood, matte white surfaces, refined but human, subtle teal/navy details, clean and uncluttered. Do not invent a futuristic clinic.

Lighting and camera: full-frame editorial photography, 50mm lens, f/2, soft natural window light, warm color grade, realistic skin texture, natural smiles.

Strict negatives: no text, no logos, no signage, no watermarks, no fake uniforms, no distorted hands, no extra fingers, no plastic skin, no stock-photo cheesiness, no cold hospital lighting.

Output: 1536x1024, high quality, photorealistic, opaque background.
```

### 6.2 `public/images/site/agenda-hero.jpg`

**Dónde va:** futuro hero visual de `/agenda` si se decide agregar foto. Actualmente `/agenda` puede funcionar con glow.

**Objetivo visual:** agendar se siente simple, humano y sin fricción.

**Referencia a adjuntar:** screenshot de `/agenda` o `clinic-hero.jpg`.

**Prompt completo:**

```text
Create a photorealistic editorial photograph for the appointment booking page of a premium dental clinic in Vitacura, Santiago, Chile.

Scene: close but natural view of a Chilean / Latin-American adult at home or in a calm office, holding a smartphone while arranging a dental appointment. The phone screen should be softly blurred with no readable text. The mood is simple, warm and convenient: booking from wherever you are.

Composition: horizontal 3:2, hands and phone on the right third, warm negative space on the left for website headline and overlay. No UI details should be readable. Must feel premium and calm, not like a tech app ad.

Environment: soft warm home or office setting, neutral materials, subtle teal/navy hint, morning or afternoon natural light. Match the calm warm grade of the attached Kurth reference.

Lighting and camera: full-frame camera, 85mm f/1.8, shallow depth of field, soft natural light, warm color grade, realistic hands.

Strict negatives: no readable messages, no fake app UI, no logos, no brand names, no watermarks, no distorted fingers, no extra fingers, no cold blue phone glow, no stock-photo pose.

Output: 1536x1024, high quality, photorealistic, opaque background.
```

### 6.3 `public/images/site/opiniones-hero.jpg`

**Dónde va:** futuro hero visual de `/opiniones` si se decide reemplazar glow.

**Objetivo visual:** prueba social humana. Debe sentirse como paciente real satisfecho, no modelo.

**Referencia a adjuntar:** `clinic-hero.jpg` o screenshot de `/opiniones`.

**Prompt completo:**

```text
Create a photorealistic editorial testimonial portrait for the reviews page of a premium family dental clinic in Vitacura, Santiago, Chile.

Scene: a Chilean / Latin-American adult patient in their late 40s smiling naturally in a clinic reception or consultation area, candid and unposed, as if photographed after a good appointment. The person is generic, not a real Kurth team member.

Composition: horizontal 3:2, patient on right third, clean negative space on left for headline and dark navy overlay. The portrait should feel authentic and editorial, not corporate stock.

Environment: refined warm dental clinic, pale oak, matte white, teal/navy accents, soft plants, clean background. Match the attached Kurth reference for warmth and color.

Lighting and camera: full-frame editorial photography, 85mm f/1.8, shallow depth of field, soft natural window light, realistic skin texture and natural teeth.

Strict negatives: no fake perfect teeth, no exaggerated thumbs-up, no text, no logos, no stars inside the image, no watermarks, no distorted hands, no extra fingers, no plastic skin, no stock-photo cheesiness.

Output: 1536x1024, high quality, photorealistic, opaque background.
```

### 6.4 `public/images/site/photo-cta-smile.jpg`

**Dónde va:** home, reemplazo opcional de `app/page.tsx` línea del banner que hoy usa `/images/kurth-real/frenillos.jpg`.

**Objetivo visual:** CTA final emocional, “lista/o para tu mejor sonrisa”. Debe resistir un overlay oscuro y un recorte muy horizontal.

**Referencia a adjuntar:** `frenillos.jpg` y screenshot del banner CTA.

**Prompt completo:**

```text
Create a photorealistic wide editorial banner photograph for a premium dental clinic website CTA section in Vitacura, Santiago, Chile.

Scene: a warm, natural moment of an adult Chilean / Latin-American patient smiling with quiet confidence in a modern dental clinic, with a dentist or clinic detail softly blurred in the background. The image should say “ready for your best smile” without looking like an ad.

Composition: very wide-friendly horizontal 3:2 image, main smile and face on the right half, large dark-friendly negative space on the left for CTA text and buttons. It must still look good when cropped to a 300px-tall horizontal banner.

Environment: warm premium dental clinic, pale oak, matte white, subtle teal/navy accents, clean and refined. Match the attached Kurth orthodontic/banner reference for warmth and dental context.

Lighting and camera: full-frame camera, 85mm f/1.8, shallow depth of field, soft natural light, warm editorial color grade, realistic natural teeth and skin.

Strict negatives: no text, no logos, no watermarks, no fake white teeth, no mouth-only crop, no braces close-up unless subtle, no distorted hands, no extra fingers, no stock-photo cheesiness.

Output: 1536x1024, high quality, photorealistic, opaque background.
```

## 7. Interiores y detalles de apoyo

Estos son secundarios. Priorizar fotos reales siempre que sea posible.

### 7.1 `public/images/site/clinic-reception.jpg`

**Dónde va:** `/clinica`, ubicación, bloques de confianza o galería futura.

**Objetivo visual:** anclar que Kurth es un lugar real, cálido y premium.

**Prompt completo:**

```text
Create a photorealistic editorial interior photograph of a premium family dental clinic reception in Vitacura, Santiago, Chile. Warm natural light, pale oak wood, matte white surfaces, subtle teal and navy accents, a few live green plants, clean uncluttered counter, refined but human. No people, no readable signage, no logos. Composition horizontal 3:2 with balanced negative space, full-frame camera, 35mm lens, crisp architectural detail, warm color grade. Avoid cold hospital lighting, futuristic clinic design, clutter, text, watermarks or stock-photo look. Output 1536x1024, high quality.
```

### 7.2 `public/images/site/treatment-room.jpg`

**Dónde va:** `/clinica`, páginas de especialidad o galería futura.

**Objetivo visual:** tecnología y limpieza sin frialdad.

**Prompt completo:**

```text
Create a photorealistic editorial interior photograph of a single modern dental treatment room in a premium family clinic in Vitacura, Santiago, Chile. Immaculate but warm, matte white dental chair, pale oak details, soft teal accent, natural window light, uncluttered surfaces, no people. Horizontal 3:2, full-frame camera, 35mm lens, architectural editorial style, warm color grade. No surgery, no blood, no instruments inside a mouth, no text, no logos, no watermarks, no cold blue hospital tone. Output 1536x1024, high quality.
```

### 7.3 `public/images/site/scanner-detail.jpg`

**Dónde va:** ortodoncia/Invisalign, rehabilitación, implantes o clínica.

**Objetivo visual:** mostrar planificación digital sin asustar ni parecer laboratorio.

**Prompt completo:**

```text
Create a photorealistic tasteful detail photograph of a modern 3D intraoral scanner resting on a clean matte white clinical surface in a premium dental clinic in Vitacura, Santiago, Chile. Shallow depth of field, soft natural window light, pale oak and subtle teal background blur, warm high-end clinical mood. Horizontal 3:2, full-frame camera, 85mm lens, f/1.8, sharp product detail. No mouth, no patient, no blood, no readable brand names, no logos, no text, no watermarks, no clutter. Output 1536x1024, high quality.
```

## 8. Cómo conectar una imagen generada al sitio

Las especialidades sin foto tienen `imagenes.hero: undefined`, por lo que el sitio muestra placeholder. Para conectar una imagen:

```ts
// content/especialidades/implantes-dentales.ts
imagenes: { hero: "/images/esp/implantes-dentales.jpg", galeria: undefined },
```

Reglas:

- Deja el archivo en `kurth-web/public/images/esp/<slug>.jpg`.
- La misma imagen sirve para hero y tarjeta; no tocar componentes.
- Si luego llega foto profesional real, sobrescribe el archivo con el mismo nombre.
- Fotos de personas reales del equipo usan solo `public/images/kurth-real/equipo/`, nunca `esp/` generadas.

## 9. Backlog visual recomendado

Prioridad 1:

- `esp/implantes-dentales.jpg`
- `esp/estetica-dental.jpg`
- `esp/rehabilitacion-oral.jpg`
- `esp/odontopediatria.jpg`

Prioridad 2:

- `esp/odontologia-general.jpg`
- `esp/periodoncia.jpg`
- `esp/endodoncia.jpg`
- `esp/cirugia-oral.jpg`
- `esp/trastornos-temporomandibulares.jpg`

Prioridad 3:

- `site/photo-cta-smile.jpg`
- `site/agenda-hero.jpg`
- `site/opiniones-hero.jpg`
- interiores de apoyo.
