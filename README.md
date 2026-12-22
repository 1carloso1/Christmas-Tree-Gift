# Regalo de Navidad

Página web navideña: árbol interactivo que se desbloquea, regalos con fotos, línea de tiempo,
contador, razones, mapa, canción de Spotify, carta y cuestionario.

Next.js 16 · TypeScript · Tailwind CSS 3 · Motion · Leaflet

## Empezar

```bash
npm install
npm run dev        # http://localhost:3000
```

## Dónde se edita todo

**Todo el contenido está en `src/content/content.ts`**: nombres, fecha de inicio, textos,
fotos, lugares del mapa, enlace de Spotify, carta y preguntas del cuestionario.
No hace falta tocar ningún componente para personalizarla.

- **Fotos:** ponlas en `public/photos/` (JPG o WebP, máximo ~1600 px de ancho) y cambia las rutas
  en `content.ts`. Los `foto-N.svg` son solo de ejemplo.
- **Mapa:** en Google Maps, clic derecho sobre el lugar y copia las coordenadas (lat, lng).
  Si el mapa muestra "API KEY REQUIRED" es porque CARTO ahora pide clave. Con esta versión el mapa usa OpenStreetMap y no necesita nada. Si prefieres el estilo CARTO Voyager, pide la clave gratis en https://carto.com/basemaps/apikey y pégala en `content.ts`: `export const mapKey = "tu-clave";`.
- **Canción:** en Spotify, Compartir → Copiar enlace de la canción.
- **Navidades 2020–2026 y mensaje de voz:** también se editan en `src/content/content.ts` (`christmases` y `audioMessage`). Fotos en `public/photos/`, audio en `public/audio/` (`.mp3` o `.m4a`; los `.opus`/`.ogg` de WhatsApp no suenan en iPhone: conviértelo con `ffmpeg -i audio.opus -c:a libmp3lame -q:a 4 mensaje.mp3`). El audio de ejemplo (`mensaje.mp3`) es solo una melodía de prueba: reemplázalo conservando el nombre.
- **Franjas con frase (`parallaxBands`):** cada una lleva `photo` (fondo) y `phrase`. Si agregas `front: "/photos/mi-foto.jpg"`, el fondo se desenfoca y esa foto aparece nítida dentro de un corazón; sin `front`, la franja queda con solo el fondo. Si tu foto es **vertical** y no usas `front`, agrega solo `photoFocus: { x: 50, y: 64 }`: la franja se hace más alta en escritorio, sin tinte verde, encuadrada en esa zona de la foto (y 0 = arriba, 100 = abajo), con la frase abajo a la izquierda (en móvil, arriba). Si el fondo (`photo`) tiene algo que quieres que se vea (como unos monitos en una esquina), agrega `photoFocus: { x: 75, y: 100 }` (hacia qué lado de la foto se alinea el fondo: x 0 = izquierda, 100 = derecha; y 0 = arriba, 100 = abajo); así el fondo se queda quieto y sin desenfocar, el corazón se hace un poco más chico y la frase pasa a una tarjeta arriba. Si en `front` las personas salen pequeñas o en una esquina, agrega `frontFocus: { x: 76, y: 84, zoom: 1.8 }` (x e y son el % de la foto donde están, de 0 a 100; zoom de 1 en adelante).
- **Varias fotos en un regalo, en la línea del tiempo o en un lugar del mapa:** además de `photo` (la que se ve primero, con la `date` del recuerdo), agrega `morePhotos`. Cada foto extra puede ser solo la ruta o llevar su propia fecha: `morePhotos: ["/photos/a.jpg", { photo: "/photos/b.jpg", date: "14 de febrero de 2021" }]`. Si una foto extra no trae `date`, usa la del recuerdo. Se ven deslizando o con las flechas, y la fecha cambia con cada foto. En `content.ts`, los tipos `Gift`, `TimelineItem` y `Place` (lugares del mapa) deben tener la línea `morePhotos?: (string | { photo: string; date?: string })[];`.
- **Homenaje (carrusel 3D de fotos de ella):** va entre la franja "Lo mejor de mis años eres tú" y el mapa. Su contenido es el bloque `tribute` de `content.ts` (título, subtítulo y `items` con `photo`, `label` y `text`; de 4 a 9 fotos se ven bien, de preferencia verticales 4:5). Si borras el bloque `tribute`, la sección desaparece. Para moverla, cambia de lugar la línea `<Tribute />` en `Experience.tsx`.
- **Un solo archivo de contenido:** textos, fotos, fechas, preguntas y hasta las etiquetas de los botones (`ui`) viven en `src/content/content.ts`. Los componentes no tienen textos propios.
- **Orden de las secciones:** `src/components/Experience.tsx`.
- **Árbol 3D:** `src/components/Tree3D.tsx` (three.js). Gira solo y se puede arrastrar. Cada toque enciende un foco; son 14 (`BULB_COUNT`, y `BULBS` en `TreeArt.tsx`, que debe valer lo mismo). Si el dispositivo no soporta WebGL se muestra el árbol ilustrado de `TreeArt.tsx`.
- **Luces de "Cosas que me encantan de ti":** `src/components/Reasons.tsx`. Hay un foco por cada razón en `content.ts` (hasta 4 por cable; 10 razones = 4 + 3 + 3). Agrega o quita razones y los cables se reacomodan solos.
- **Colores y fuentes:** `src/app/globals.css`.

## Privacidad

La página tiene `noindex` y `robots.txt` para que no salga en buscadores, pero cualquiera que tenga
el enlace puede verla. Comparte la URL solo con quien debe verla.

## Publicar en Vercel

1. Sube el proyecto a un repositorio de GitHub (privado está bien).
2. En vercel.com → Add New → Project → importa el repositorio.
3. Deploy. No necesita variables de entorno.

## Windows con Control de aplicaciones / Smart App Control

Este proyecto está configurado para NO depender de binarios nativos (`.node`), que algunas políticas
de Windows bloquean: usa Tailwind 3, webpack (`next dev --webpack`) y el compilador SWC en WebAssembly.

- Al correr `npm run dev` verás avisos como `Attempted to load @next/swc-win32-x64-msvc...`.
  Son normales: Next.js intenta primero el binario nativo, falla y usa la versión WebAssembly.
- La primera compilación es más lenta (unos segundos más).
- El script `scripts/setup-swc-wasm.mjs` (se ejecuta solo con `npm install` y antes de `npm run dev`)
  copia el compilador WebAssembly al lugar donde Next.js lo busca. Next.js intenta descargarlo por su
  cuenta, pero en Windows esa descarga falla con `spawn npm ENOENT`.
- En desarrollo no se optimizan las imágenes (evita `sharp`, que también es nativo). En Vercel sí.
- `npm run lint` usa un binario nativo y puede fallar en Windows con esa política. No es necesario para
  correr ni publicar la página.

## Notas

- Al encender un foco, el árbol gira para dejarlo de frente (`Tree3D.tsx`); después retoma el giro lento. Se puede arrastrar para girarlo a mano.
- Al hacer scroll, la página se acomoda sola en la sección más cercana (`Experience.tsx`): las que caben en pantalla se centran y en las muy largas (como la línea del tiempo) no interviene mientras las lees.
- Para ver el árbol otra vez durante las pruebas: botón al final de la página, o borrar
  `regalo-navidad-desbloqueado` del localStorage.
- Las fuentes se instalan con npm (`@fontsource-variable/*`), así que no dependen de Google Fonts al compilar.

## Colores y tema

Los colores de toda la página están en `src/app/globals.css`, al principio (`:root`): papel crema, texto verde oscuro, acento rojo y detalle verde acebo. Cámbialos ahí y se actualiza todo. Las secciones oscuras (pantalla del árbol, fotos de fondo, luces) usan la clase `theme-night`, que define sus propios valores en el mismo archivo.

En el código los colores se llaman `paper` (fondo), `card` (tarjetas), `ink` (texto), `accent` (títulos y botones) y `holly` (verde). Los regalos con `color: "blue"` en `content.ts` se ven como papel blanco con copos de nieve.
