---
name: changelog
description: "Prepara y actualiza las Novedades/Novetats editoriales de un producto a petición del equipo; revisa Git, PR y despliegues, redacta para el usuario y valida capturas. Mantiene separado el changelog técnico."
---

# Novedades de producto (Doscientos)

## Regla principal

El historial técnico es una fuente de trabajo, nunca el contenido que ve el cliente. No añadas llamadas a modelos, jobs ni workflows automáticos por PR. Solo actualiza las novedades cuando lo solicite el equipo. Identifica el repositorio exacto y respeta AGENTS.md, el idioma y el alcance contractual. No mezcles clientes.

## Adopción de la vista editorial

- Reutiliza el componente React de `assets/product-updates/product-updates.tsx` en la feature de cada app, con las primitivas ya instaladas de @doscientos/ui. No requiere dependencias nuevas. Las rutas, autenticación e identidad pertenecen a la aplicación. Consolida en un paquete cuando la adopción y la API se hayan validado.
- Mantén `updates.json` como fuente editorial **solo de entradas aprobadas para todos los usuarios de la app**. Nunca almacenes borradores ni datos restringidos en ese archivo ni en el bundle. Los borradores viven en PRs de Doscientos; la revisión y despliegue existente son el proceso de publicación. No reemplaces ni cambies la generación técnica existente.
- Formato: array de objetos con `id` (slug estable y único), `date` (AAAA-MM-DD), `category` (feature/improvement/fix), `title`, `description` en texto plano y opcionalmente `image: {src, alt}`. Orden descendente por fecha. Conserva IDs incluso si editas el texto. Empieza sin inventar historial.
- Capturas reales con datos sintéticos, sin información personal, nombres de clientes, secretos, direcciones ni contenido de expedientes. Guarda las imágenes revisadas en `public/novedades/` (PNG/WebP/JPG), con alt descriptivo. Son recursos públicos: no incluyas nada que requiera autorización. No uses capturas inventadas como prueba.
- El indicador de lectura utiliza únicamente IDs de novedades y un identificador estable de usuario en el navegador; no envíes analítica ni guardes datos de negocio, PII o credenciales. Si se requiere sincronización entre dispositivos, diseñarla con los permisos de la app.
- Una nota sobre la propia vista puede viajar con la funcionalidad en la misma PR. Para anunciar cualquier otra mejora verifica producción antes de incorporarla al feed.

## Cada actualización manual

1. Lee las entradas existentes y el último rango revisado (registro interno, no importado en el frontend). Si es la primera vez, acuerda el inicio histórico con el equipo; no avances sobre commits sin revisar.
2. Contrasta todos los commits del intervalo con PRs fusionadas, sus diffs y despliegues exitosos del entorno del cliente. Comprueba el SHA desplegado; merge, CI verde y release no equivalen a publicación. Distingue implementado, en pruebas y disponible. Si no puedes comprobar producción, prepara solo un borrador de texto fuera del bundle.
3. Agrupa por impacto (no por commit). Omite CI, dependencias, refactors, IDs de Jira y detalles de seguridad. Explica qué puede hacer ahora la persona y cómo encontrarlo. Redacta en el idioma de la aplicación (p.ej. català para SACMA y Sardà). No prometas resultados sin evidencia.
4. Redacta propuestas, añade únicamente las aprobadas al JSON, valida con `node <ruta>/validate.mjs <updates.json> public` y ejecuta los checks disponibles del proyecto. Revisa duplicados y difusión de capturas; documenta el rango, SHA desplegado y cambios omitidos en la PR.
5. Presenta resumen, evidencias y limitaciones. Abre una PR según las normas del proyecto y no fusiones, publiques, despliegues ni toques datos reales sin autorización. Si el usuario pide solo redactar, no cambies Git.

## Changelog técnico preexistente


- `CHANGELOG.md` es la única fuente editorial y del cursor SHA. El JSON es un artefacto reproducible para Astro/Next/otras apps. Las vistas importan el JSON, no parsean Markdown en producción.
- Entrada `## AAAA-MM-DD — Título`; categorías `### Nuevas funciones`, `### Mejoras`, `### Correcciones`; cada novedad es `- Texto plano`. Solo aparecen cosas útiles para el usuario final. La fecha es la de actualización del changelog, no prueba un despliegue.
- No incluir información sensible, datos de clientes, roadmap, cambios aún no aprobados para ese público, detalles de seguridad explotables ni afirmaciones de que se ha desplegado sin evidencia de producción.
- El script no escribe entradas generadas por IA: valida y añade exclusivamente el borrador curado por el agente. El texto plano evita HTML inseguro y da libertad visual a cada aplicación.
- `add` usa un lock exclusivo temporal para no pisar otra actualización en curso. Si aparece un lock persistente, revisa qué proceso lo dejó antes de intervenir; no lo borres automáticamente.

### Primera adopción técnica

1. Instala esta skill en la raíz del repositorio como las demás skills de Doscientos. Añade `@doscientos/changelog` como dependencia de desarrollo, configura el destino JSON y documenta `changelog:check` para CI.
2. Si no existe changelog, acuerda un SHA base verificado (`git rev-parse ...`) según el tramo histórico que se desee comunicar. No presupongas que todos los commits están desplegados. Ejecuta `pnpm exec changelog init <sha-completo>`; esta operación no genera entradas.
3. Sigue el flujo normal. Si el historial es demasiado extenso, segmenta por rangos/hitos comprobados; nunca avances el cursor sobre cambios que no revisaste.

### Cada actualización técnica

1. Comprueba estado de Git y cambios locales; no toques modificaciones ajenas. Ejecuta `pnpm exec changelog plan`. Si no hay commits, termina sin reescribir nada.
2. Contrasta **todos** los commits del intervalo con sus PRs fusionados (GitHub MCP/CLI si está disponible), descripción y archivos relevantes. Si GitHub no está disponible, usa Git y di que no pudiste comprobar PRs; no inventes. Si son solo chores, documenta el caso y pide criterio antes de avanzar el cursor sin entrada. Si hay ambigüedad de publicación, pide confirmación antes de anunciar el cambio como publicado.
3. Agrupa por valor y redacta en el idioma de la aplicación en un borrador JSON local: `{"sections":[{"title":"Mejoras","items":["Texto comprensible."]}]}`. No enumeres commits ni afirmes resultados que no se hayan verificado.
4. Ejecuta `pnpm exec changelog add <to-del-plan> <fecha-UTC> <título> <borrador.json>` y `pnpm changelog:sync`. Revisa el diff y ejecuta `pnpm changelog:check` y los checks del proyecto. Si HEAD cambió o el cursor ya no es ancestro, vuelve a planificar; nunca fuerces el marcador.
5. Informa del intervalo cubierto, limitaciones (PRs/despliegue), entrada añadida y rutas del Markdown/JSON. No comitees automáticamente.

El CLI usa Node.js y Git sin dependencias; se mantiene en [doscientos-es/changelog](https://github.com/doscientos-es/changelog). Copia la skill al repositorio para que viaje versionada con él.
