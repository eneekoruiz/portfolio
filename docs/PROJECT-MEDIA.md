# Vistas de proyectos

Cada proyecto publicado tiene dos capturas en `public/projects/`: `<id>.jpg` (escritorio, 1440 × 900) e `<id>-mobile.jpg` (móvil, 585 × 1266). `ProjectVisual` usa `<picture>` con `getImageProps`: la de móvil hasta 767 px y la de escritorio a partir de 768 px. Todas muestran la app por dentro, no su pantalla de acceso. Se hicieron el 19 de diciembre de 2026.

- **AG Beauty Salon** (`ana-peluquera`): la web publicada, https://agpeluqueria.vercel.app, tras cerrar el aviso de cookies con «Solo necesarias». Sin reservas ni datos de clientes.
- **Recordatorios** (`recordatorios`): la web publicada, https://recordatorios-delta.vercel.app. El inicio de sesión y la sincronización se simulan en el navegador de pruebas (Playwright intercepta `/api/**`) y la sincronización devuelve tareas de ejemplo. No se crea ninguna cuenta y nada llega al servidor real.
- **Aura** (`regla`): la web publicada, https://ayudandonos.vercel.app, con la misma cuenta simulada que usan sus propios tests e2e (`tests/e2e/helpers.ts`): API interceptada y un ciclo de ejemplo en `localStorage`.
- **Contras** (`passwordmanager`): el código del repositorio servido en local con Vite, sustituyendo los módulos de Firebase por versiones de prueba en memoria (un usuario ficticio y ninguna escritura en la nube). La bóveda se crea con una contraseña maestra de prueba y se rellena con el importador TSV de la propia app con cuentas inventadas. Los logos que la app pide a Google y DuckDuckGo se sustituyen por los de `simple-icons`, que la app ya usa como respaldo.
- **Who Are Ya?** (`who-are-ya-backend`): el juego del repositorio servido en local con cuatro intentos hechos. La versión de móvil es un recorte de la zona de juego porque la página no declara viewport de móvil.

- **Alba Rogado** (`nutricion`), **Mugituzfit** (`deportista`), **RAK$ CLUB** (`eventos`) y **Nayla Aguado** (`disenadora`): la portada de cada web publicada (albarogado.vercel.app, mugituzfit.vercel.app, revista-omega.vercel.app, portfolio-nayla-one.vercel.app), tal y como la ve un visitante, sin cuenta ni datos. Hechas el 21 de diciembre de 2026.

Para regenerarlas hacen falta las mismas simulaciones; los datos de las capturas son siempre inventados.

## Proyectos sin captura

- PKE Web: el enlace publicado devolvió 404. El usuario confirmó que debe aparecer sin previsualización por ahora. La tarjeta mantiene ese aviso junto a un estudio tipográfico decorativo; se conserva su caso de estudio y se evita cargar la URL caída en un iframe.
- Rides y SpotShare: se recuperan las vistas de los fragmentos de código ya documentados en `app/data/projects.ts` (filtrado, reserva transaccional y reserva de aparcamiento). No se presentan como capturas de una interfaz ni como nuevas pruebas de un repositorio externo.
- No se ha presentado `public/loginjsf.mp4` como captura de Rides: la inspección de ese archivo mostró un avatar. El archivo original se conserva.

## Continuidad

`ProjectVisual` comparte el recurso entre tarjeta, vista junto al cursor y cabecera del detalle. Umbral conserva y transforma el elemento durante la expansión, y usa el mismo nombre de transición para la entrega de la imagen al destino. Sin View Transitions conserva el fundido existente; con movimiento reducido o puntero táctil mantiene navegación inmediata.

Las vistas de código usan HTML y CSS locales, sin recursos remotos, bucles de animación ni paralaje. El retrato de la portada también aparece en tablet mediante su póster; el vídeo sigue sujeto a la política de movimiento y visibilidad existente.
