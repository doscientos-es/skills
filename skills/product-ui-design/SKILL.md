---
name: product-ui-design
description: 'Diseña y revisa interfaces de CRM, backoffice, portales y demos operativas: navegación móvil, fichas, tablas con columnas configurables, pestañas, estados y formularios. No aplica a landings editoriales ni define la marca o el stack.'
---

# Diseño de producto SaaS senior

## Objetivo

Que cada aplicación de Doscientos parezca diseñada por un equipo de producto
experimentado (referencias: Linear, Vercel, Cloudflare), no por una plantilla.
Esta skill define **cómo se ve y se comporta** la interfaz. No define marca: los
colores, logos y fuentes vienen de `brand-implementation` o
`doscientos-internal-brand`. Si existe `@doscientos/ui`, úsalo para los
primitivos; no los recrees.

## Referencias según la tarea

- Para listas, filtros, selección de columnas o filas: [tablas operativas](./references/tables.md).
- Para navegación, fichas, búsqueda o elegir diálogo/panel/página: [navegación y detalle](./references/navigation-and-details.md).
- Si también cambian el stack, rutas o datos, aplica las instrucciones técnicas del proyecto además de esta skill.

## Principios

1. **Sobriedad:** superficies neutras, bordes finos, un único color de acento.
2. **Densidad útil:** controles compactos, poco relleno, más información visible.
3. **Jerarquía por tipografía y espacio**, no por cajas ni sombras.
4. **Una acción principal por pantalla**, visible en la cabecera.
5. **Todo estado se diseña:** vacío, carga, error, éxito y sin resultados.
6. **Lo clicable lo parece:** cursor, hover y foco visibles.
7. **Sin eyebrows, nunca:** no añadas eyebrows/overlines ni rótulos decorativos encima de títulos de página o sección. Empieza directamente por un título claro; conserva solo las etiquetas que aporten información funcional, como estados o importes.

## Tokens y escala

- Usa tokens semánticos (superficie, borde, texto, texto atenuado, acento). Nunca hex repetidos en componentes.
- Fondo de página ligeramente distinto de la superficie de contenido; borde de 1 px.
- Radios pequeños y consistentes (`rounded-md` en controles, `rounded-lg` en contenedores). Evita `rounded-2xl` y mayores.
- Títulos de página `text-xl`; títulos de sección `text-sm font-semibold`; cuerpo `text-sm`; metadatos `text-xs` atenuado.
- Sombras solo en capas flotantes (menús, modales, avisos). Las tarjetas no llevan sombra.
- Números con `tabular-nums` en tablas, métricas y cantidades.

## Estructura de pantalla

- **Cabecera de página:** título, descripción corta y acciones a la derecha (botón principal + secundarios). No pongas una fila entera de botones grandes bajo el título.
- **Navegación:** deja claro el destino activo y el contexto. Si hay barra inferior en móvil, mantenla corta y con etiquetas. No inventes grupos, selectores o módulos para llenar espacio.
- **Migas de pan** cuando haya más de un nivel.
- **Contenedores:** una sola superficie con filas separadas por líneas (`divide-y`) en lugar de una tarjeta por elemento. No recortes el foco ni menús de fila para redondear las esquinas.
- Evita anidar tarjetas dentro de tarjetas.

## Componentes

- **Listas y tablas:** identificador legible primero, acciones de fila separadas y ajustes globales a la derecha. Si se sigue mostrando una tabla semántica en móvil, conserva sus cabeceras; no uses tarjetas como sustituto de una tabla que se usa para comparar.
- **Pestañas:** compactas, con estado activo visible. Solo para vistas relacionadas; añade un contador si ayuda y representa datos disponibles. Mantén filtros combinables fuera de las pestañas.
- **Badges de estado:** punto de color + texto. Nunca solo color (accesibilidad).
- **Barras de nivel** (stock, progreso) finas, con valor numérico al lado.
- **Formularios:** etiqueta encima, controles compactos, ayuda en `text-xs`, error en texto con icono junto al campo.
- **Selector de cantidad** `− n +` en la fila, con límites y mensaje de por qué no se puede pasar.
- **Acciones solo de icono:** usa `IconButton` de Doscientos con nombre accesible y tooltip. Las acciones principales conservan texto.

## Asistentes (wizards) de varios pasos

- Indicador de pasos pequeño: actual en acento, completados en tono fuerte, futuros atenuados.
- Los pasos ya alcanzados son clicables y **lo parecen**: cursor de mano, fondo suave y etiqueta subrayada al pasar el ratón. Los no alcanzados, atenuados y con cursor de no permitido.
- Vista previa en vivo al lado (o debajo en móvil) con el resultado de lo que se está capturando.
- Destaca lo dudoso para revisión (fondo ámbar suave), no lo ocultes.
- Selección de opciones con borde de acento en la elegida.

## Estados y feedback

- **Estado vacío:** icono, título, una frase útil y un botón con la acción que lo resuelve. Nunca solo «No hay datos».
- **Sin resultados de búsqueda:** icono y pista de qué probar.
- **Avisos (toast):** abajo a la derecha, máximo tres, se cierran solos (~4 s), con icono y texto. Úsalos tras guardar, crear, ajustar o eliminar. Eliminar usa tono de advertencia.
- **Acciones destructivas:** confirmación explícita, texto claro de la consecuencia.
- **Carga:** esqueletos con la forma del contenido; no spinners a pantalla completa.

## Interacción y accesibilidad

- `focus-visible` visible en todo elemento interactivo; contraste AA con los valores finales.
- Objetivos táctiles de al menos 40 px en móvil, aunque el control se vea compacto.
- Respeta `prefers-reduced-motion`. Animaciones de entrada breves (≤200 ms) y sin desplazamiento grande.
- Hover no puede ser la única forma de descubrir una acción.
- Revisa en 320–375 px y en escritorio antes de dar la pantalla por terminada.

## Contenido

- Respeta el idioma del producto. Frases cortas y verbos de acción en botones («Guardar albarán», no «Aceptar»).
- Números, moneda y fechas con `Intl` en la configuración regional del usuario.
- Datos semilla de demo realistas y coherentes; sin KPIs inventados que no apoyen el flujo.

## Lista de revisión antes de entregar

- [ ] Cabecera con título, descripción y acción principal.
- [ ] Sin tarjetas por elemento ni tarjetas anidadas; sin sombras en contenedores.
- [ ] Filas escaneables, acciones alcanzables y pestañas activas claras.
- [ ] Estados vacío, sin resultados, carga y error diseñados, con acción.
- [ ] Badges con punto y texto; nada comunicado solo por color.
- [ ] Resultado y error visibles; feedback junto a la acción si evita ambigüedad.
- [ ] Asistentes con pasos clicables que lo parecen y vista previa en vivo.
- [ ] Foco visible, contraste AA y revisión móvil/escritorio.
- [ ] `typecheck`, lint, tests y build del proyecto ejecutados.

## Entrega

Indica qué patrón se aplicó, qué probaste en móvil y escritorio y qué queda pendiente. Si cambias navegación o tablas, prueba que puedes volver a la lista sin perder su estado.
