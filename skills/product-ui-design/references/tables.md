# Tablas operativas y selector de columnas

## Tabla y acciones

- Empieza por el identificador de negocio (cliente, matrícula, albarán), con enlace o botón accesible al detalle. Hover ayuda a escanear, pero la fila nunca es el único objetivo clicable. No anides acciones dentro del enlace de la fila.
- Usa las primitivas de tabla de Doscientos. Adopta `DataTable`/`useDataTable` si la versión instalada ya resuelve la interacción; una tabla semántica simple basta si no hay filtros, selección ni orden. Haz visible y anuncia el orden aplicado; no ordenes solo la página cargada cuando el usuario espera ordenar toda la lista.
- Alinea importes y cantidades a la derecha con cifras tabulares, incluida su cabecera. Los estados tienen texto. Diferencia ausencia de valor de cero. Etiqueta los totales según abarquen la página, el filtro o el conjunto.
- Busca y filtra a la izquierda; deja las acciones de la tabla a la derecha en la misma barra, separadas de «Crear». Pon al final de cada fila como máximo una acción directa habitual y, si hacen falta más, un menú con nombre que incluya el registro. No dependas de hover.
- En móvil conserva identificador, estado y acción principal; muestra detalle secundario al abrir la ficha. Si sigue haciendo falta comparar columnas, desplaza solo la tabla y comprueba el foco, las cabeceras y los cruces de columnas fijas. No conviertas una tabla comparativa en tarjetas que impidan comparar.

## Control global «Columnas»

Añádelo si personas o tareas distintas necesitan combinaciones distintas y ocultar columnas reduce ruido. No lo pongas por defecto en listados pequeños o donde todas las columnas son necesarias.

1. Coloca «Columnas» a la **derecha de la barra de la tabla**, no en la cabecera de una columna ni en cada fila. Usa botón secundario con texto si hay espacio; si queda solo un icono, usa `IconButton` de `@doscientos/ui`, con nombre accesible «Columnas» y tooltip. En móvil no lo escondas en un gesto.
2. Usa el menú o popover existente con casillas etiquetadas para alternar varias columnas sin cerrar la superficie después de cada cambio. Si el menú es largo en móvil, usa una lista de casillas en panel inferior. Incluye «Restablecer columnas» y un indicador discreto si la vista difiere de la inicial.
3. Define IDs estables para las columnas y una lista de valores iniciales por vista. Identificador y acciones imprescindibles no se pueden apagar; no muestres como opción una columna sin permiso. Aplica la preferencia al instante y mantén foco, selección, filtros y página. El interruptor solo cambia presentación, no consulta, autorización ni datos de negocio.
4. Si merece recordar la elección, usa el almacén de preferencias existente. Si no existe, basta almacenamiento local de IDs visibles/ocultos, separado por usuario, organización y vista de tabla; nunca guardes filas ni valores privados. Ignora IDs obsoletos, cruza con la lista de columnas permitidas y usa valores iniciales para columnas nuevas o si falla el almacenamiento. No montes sincronización de servidor para esto salvo necesidad confirmada.
5. Conserva búsqueda, filtros, orden y página en la URL cuando la vista sea navegable. Si se oculta la columna ordenada o filtrada, mantén la indicación del orden y los filtros fuera de la tabla; no los borres en silencio. Configurar columnas no cambia una exportación salvo que se ofrezca explícitamente «Exportar columnas visibles».
6. Los permisos se resuelven antes de renderizar columnas y se aplican también en servidor/API y exportación. Una columna oculta nunca equivale a proteger su contenido. Valida cada contexto antes de pedir o mostrar datos; no reutilices una vista o preferencia de otra organización como autorización.

## Comprobar antes de entregar

- Con teclado y en 320–375 px: abrir, alternar varias columnas, salir con Escape o cerrar el panel, recuperar el foco y restaurar valores iniciales.
- Con una búsqueda, orden y página activos: ocultar una columna, recargar y verificar que no cambió el conjunto, la URL ni el orden. La preferencia se recupera solo donde toca; prueba un ID antiguo y el cambio de cuenta/organización si hay persistencia.
- Con un rol limitado: no aparece la columna ni en el selector, ni en la interfaz, ni en la respuesta API o exportación cuando el campo no esté autorizado. La primera columna y la acción esencial no pueden quedar inaccesibles.
- La carga conserva barra y geometría. Diferencia error con reintento, lista sin registros y búsqueda sin resultados con opción de limpiar.
