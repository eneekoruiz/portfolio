# Portfolio de Eneko Ruiz

La web donde enseño lo que hago: **[eneko-ruiz.vercel.app](https://eneko-ruiz.vercel.app)**

Las letras de la portada, la arena y el reloj son 3D en tiempo real programado desde cero en WebGL, sin ningún motor. Cada proyecto tiene su caso de estudio, con código real y la aplicación publicada funcionando dentro de la página.

## Cómo está hecha

- **Next.js 16, React 19 y TypeScript.** El contenido sale del servidor en el idioma del visitante; en el navegador solo se ejecuta lo que se mueve o se toca.
- **La arena** (`app/lib/sand`). Un shader dibuja el suelo y las letras macizas trazando rayos contra su contorno. Se dibuja solo cuando algo cambia, baja la resolución si el equipo no llega y, sin GPU, deja paso a una versión en CSS.
- **El reloj de arena** (`hourglass.ts`). La física va en la CPU: cuánta arena hay en cada lado, dónde queda su superficie según la inclinación y con qué ángulo se amontona. El shader solo pinta ese estado.
- **El resto del movimiento** es CSS ligado al scroll, con GSAP para las secuencias. Respeta la preferencia de movimiento reducido y se puede pausar desde el menú.
- **20 idiomas** (`app/i18n`). Cada visita descarga solo el suyo. Un script comprueba que no falte ningún texto.
- **Seguridad.** Política de contenido con un nonce por petición (`proxy.ts`) y cabeceras estrictas. La actividad de GitHub pasa por una ruta propia, con caché y límite de tiempo.

## Qué comprueba cada cambio

| Paso | Qué mira |
| --- | --- |
| Tipos, lint y compilación | Que el código está bien |
| `npm test` | La ruta de GitHub con respuestas raras y la física de los muelles |
| `npm run check-i18n` | Que los 20 idiomas están completos |
| `npm run test:e2e` | El recorrido de un visitante en ordenador y en móvil, con teclado, sin movimiento y sin JavaScript, y que no vuelvan los tirones ya corregidos. Los nombres de los proyectos se miden aparte, en todos los idiomas y tamaños: `npm run test:e2e -- --project names --workers 4` |
| Lighthouse | Accesibilidad, SEO y buenas prácticas |

Nada entra en `main` si falla alguno.

## En local

Hace falta Node.js 22 o posterior.

```bash
git clone https://github.com/eneekoruiz/portfolio.git
cd portfolio
npm install
npm run dev
```

Las pruebas de navegador necesitan `npm run build` antes y Chromium instalado (`npx playwright install chromium`). `GITHUB_TOKEN` es opcional: sube el límite de peticiones a la API de GitHub.

## Dónde está cada cosa

```
app/components   secciones, casos de estudio, navegación y movimiento
app/data         proyectos, tecnologías y enlaces
app/i18n         los textos, un fichero por idioma
app/lib/sand     la arena, las letras y el reloj
app/styles       una hoja por zona
tests            pruebas del servidor y del navegador
```
