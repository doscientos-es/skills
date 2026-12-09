# Navegación, fichas y superficies

## Elegir la superficie por tarea

| Tarea | Escritorio | Móvil |
| --- | --- | --- |
| Búsqueda de secciones, escoger un filtro o completar una acción breve | Diálogo centrado | Panel inferior de ancho completo |
| Consultar una ficha breve y volver a la lista con los mismos filtros y posición | Panel lateral de consulta | Panel inferior desplazable; no estrechar una ficha a un lateral |
| Consultar o editar un flujo largo, con varias secciones, navegación propia, documentos comparables o enlaces que se comparten | Página con URL propia | Página con URL propia |
| Cambio pequeño y reversible que no necesita contexto adicional | Control en línea con confirmación visual y, cuando proceda, deshacer | Igual, sin depender de hover |
| Decisión irreversible | Confirmación con objeto, efecto concreto y salida segura | Confirmación breve, con acciones visibles |

Para la primera fila usa el primitivo de Doscientos si la versión instalada lo exporta: en `@doscientos/ui` se llama **`ResponsiveDialog`** (diálogo en escritorio y bottom sheet en móvil). No lo fuerces en una ficha que necesita panel lateral en escritorio: usa los primitivos compartidos `Drawer` y `BottomSheet` que estén disponibles, con un único estado y un único contenido de ficha. Verifica los exports y la API de la versión del proyecto; si el componente aún no está disponible, reutiliza las superficies accesibles existentes, no un overlay casero ni una dependencia nueva por defecto.

En un panel inferior, respeta área segura y teclado, permite scroll interno y da una forma visible de cerrar que no dependa de arrastrar. Prueba que se vuelve al disparador al cerrar. No apiles overlays ni pierdas el borrador por un gesto. Si hace falta abandonar varias veces el panel para mirar datos o el formulario requiere pasos, usa una página en vez de insistir con una hoja más alta.

## Cómo entrar y volver

- Guarda filtro, orden y página de listas navegables en la URL. Abrir una ficha de consulta no debe resetear el listado ni llevar al usuario arriba al cerrarla. Si el detalle tiene enlace propio, permite Atrás sin perder el contexto.
- Registra cada sección real una sola vez: usa el mismo mapa de módulos permitidos para lateral, barra inferior y búsqueda. En móvil limita la barra a las tareas principales y deja la búsqueda accesible. No muestres módulos futuros ni conviertas búsqueda de secciones en búsqueda de datos sin implementar autorización.
- Si añades Ctrl/⌘ + K, indícalo junto al botón; no interceptes edición de texto ni otro diálogo. Las pestañas son para vistas relacionadas; usan enlaces con estado actual si representan rutas y pestañas accesibles si cambian paneles de la misma vista. No uses pestañas para simular filtros que pueden combinarse.
- Ficha: identidad y estado primero, después datos que permiten decidir y acciones separadas. Evita repetir el título en la cabecera y el primer bloque. Conservar diseño neutro, marca y lenguaje del producto.

## Validación mínima

Comprueba en un móvil estrecho (320–375 px) y escritorio: foco y Escape, panel con textos largos, navegación Atrás, restauración de lista y filtros, y teclado móvil sin tapar la acción principal. No afirmes conformidad solo por una captura.

## Referencias de diseño

Síntesis operativa de la guía de Doscientos. Para consultar las referencias originales: [Vercel Geist](https://vercel.com/geist), [Stripe Apps: diseño](https://docs.stripe.com/stripe-apps/design) y [Linear Method](https://linear.app/method). El catálogo de componentes del equipo es [Doscientos UI](https://ui.doscientos.es).
