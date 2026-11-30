# ACERCA — Propuesta de web comercial

Prototipo frontend público con 19 páginas. Checador Acerca está en desarrollo: marcajes, offline, ajustes y reportes son próximas capacidades con datos ficticios. No hay backend nuevo, autenticación, geolocalización real, pagos ni envío de formularios.

## Ejecución

```sh
bun install
bun run dev
```

```sh
bunx vitest run --maxWorkers=2
```

React 19, TanStack Start, TypeScript, Vite y Tailwind CSS 4. Las rutas del prototipo no presuponen las definitivas de Laravel.

## Organización y traslado a Laravel

- `src/routes/`: páginas delgadas y metadatos independientes.
- `src/components/acerca/site-shell.tsx`: encabezado, menús y pie.
- `src/components/acerca/sections.tsx`: portada, cronología, recorrido del marcaje, sectores, panel, evidencia, planes y preguntas.
- `src/components/acerca/pages.tsx`: composición de inicio y páginas interiores con contenido propio por sector y producto.
- `src/components/acerca/demos.tsx`: simulador de jornada, formulario y ejemplos de menú, agenda y fidelización.
- `src/data/site.ts`: contenido comercial, navegación, calendario normativo y planes pendientes.
- `src/data/simulation.ts`: transiciones puras y aisladas. No es un motor laboral.
- `src/hooks/use-acerca-motion.ts`: GSAP y ScrollTrigger con limpieza, reducción de movimiento y alternativa móvil no fijada.
- `src/styles.css`: tokens OKLCH, tipografía y estilos adaptables.

Trasladar los bloques a Blade conservando clases y tokens. Extraer animaciones a un módulo cliente con inicialización y limpieza por página; sustituir enlaces por rutas Laravel. Mantener las simulaciones separadas de servicios reales. Sustituir formularios y planes solo al contar con catálogo y flujo comercial aprobados; nunca usar valores ficticios como configuración productiva.

## Animaciones reutilizables

Entrada secuencial de portada, aparición de secciones, ampliación de fotografías al interactuar, parallax de portada solo en escritorio, cronología y avance del recorrido QR → teléfono → panel. Sin scroll hijacking. Las secuencias no bloquean lectura; reducción de movimiento mantiene contenido estático. La sincronización es una transición explícita del simulador.

## Dependencias, recursos y licencias

Versiones exactas en `package.json` y `bun.lock`. React, TanStack, Vite, Tailwind y Radix: licencias MIT upstream. Lucide: ISC. GSAP/ScrollTrigger 3.15.1: licencia estándar GSAP; condiciones en https://gsap.com/standard-license/. No se utiliza Barba.js.

- Logo ACERCA aportado por el usuario, sin rediseño: `src/assets/logo-acerca.png.asset.json`, almacenado en CDN. Derechos de su titular, sin licencia adicional concedida.
- Favicon: símbolo del mismo logo, reducido y centrado a 64×64 en `public/favicon.png`.
- Fotografías generadas para esta propuesta: `construction-supervisor.jpg`, `restaurant-team.jpg`, `office-team.jpg`. No representan clientes ni proyectos reales de ACERCA.
- Representación generada: `physical-products.jpg`. Conceptual, sin especificaciones aprobadas; el QR de la imagen no es operativo. Los recursos generados no se presentan como fotografías documentales de clientes.
- DM Sans y Manrope: Google Fonts, SIL Open Font License. Carga en el encabezado; alternativas sans-serif permiten navegar si falla el servicio de fuentes.
- Gráfica del panel: CSS y datos ficticios.

## Normativa y verificación

Fuente: https://dof.gob.mx/nota_detalle_popup.php?codigo=5786537. Calendario y advertencias centralizados; deben revisarse al publicar disposiciones definitivas. Sin aval STPS, garantías legales ni equivalencia de confirmaciones con firma electrónica avanzada.

Pruebas: calendario 2026–2030, ausencia de precios/límites, comprobante local, sincronización, descansos, originales y confirmaciones independientes por versión. Navegador: 19 páginas, jornada offline completa, salida confirmada, sincronización, ajuste, confirmación bilateral, formulario y navegación móvil. Los datos no se almacenan y se reinician al recargar.
