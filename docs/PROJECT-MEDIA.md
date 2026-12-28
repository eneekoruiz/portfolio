# Capturas de los proyectos

Cada proyecto publicado tiene dos capturas en `public/projects/`: `<id>.jpg` (ordenador, 1440 × 900) e `<id>-mobile.jpg` (móvil, 585 × 1266). `ProductStage` las coloca en un portátil, una tablet o un teléfono en 3D, según lo que diga `devices` en `app/data/showcase.ts` (el primero es el que se ve solo en el móvil). Si el primero es una tablet hace falta también `<id>-tablet.jpg` (800 × 1280), y si son dos teléfonos, `<id>-mobile-2.jpg`. Enseñan la aplicación por dentro, no su pantalla de acceso, y los datos que aparecen son inventados.

| Proyecto | De dónde sale |
| --- | --- |
| Recordatorios (`recordatorios`) | El repositorio en local, sin cuenta y con tareas de ejemplo: la primera pantalla en el móvil y el calendario en el ordenador. |
| Contras 2 (`passwordmanager`) | Su demo (`contras-2.vercel.app/demo/`), que trae una cartera inventada; en el ordenador, con una tarjeta abierta. Las de la primera versión (`passwordmanager-v1`, para el antes y el ahora de su página) salieron del repositorio en local, con Firebase sustituido por una versión en memoria. |
| Helen (`helen`) | El repositorio en local (`HELEN_DEMO=1 npm run start` en `web/`), que trae datos inventados, con la respuesta del modelo simulada en el navegador de pruebas. |
| Ayudándonos (`regla`) | El repositorio en local, con la cuenta simulada de sus propias pruebas (`tests/e2e/helpers.ts`): el diario en un móvil y el calendario en el otro. |
| Who Are Ya? (`who-are-ya-backend`) | La web publicada, con cuatro intentos hechos. |
| Tabs & Chords (`tabs`) | El repositorio en local, con «Noche de paz», que es de dominio público. No se enseñan letras con derechos de autor. |
| Clientes (`salon`, `nutricion`, `deportista`, `eventos`, `disenadora`) | La portada de cada web publicada, como la ve un visitante. |

Rides24 es una aplicación de escritorio en Java: en su lugar se enseña un fragmento de su código (`app/data/snippets.ts`).

`node scripts/capture-project-previews.mjs [id…]` vuelve a hacer las de las webs que se ven sin cuenta. Las demás necesitan las simulaciones de la tabla. Las de móvil llevan arriba la barra de estado de un teléfono, que añade `scripts/status-bar.mjs`.

`public/og.jpg` (1200 × 630) es un fotograma de la portada con el nombre en una sola línea.
