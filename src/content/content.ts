/**
 * TODO EL CONTENIDO DE LA PÁGINA VIVE AQUÍ. Es el único archivo que necesitas editar.
 *
 * Orden de las secciones (igual que en la página):
 *   site · intro · counter · gifts · timeline · christmases · parallaxBands · reasons ·
 *   places · music · letter · audioMessage · quiz · ui · footer
 *
 * FOTOS: guárdalas en public/photos/ (JPG o WebP, máximo ~1600 px de ancho) y escribe la ruta
 * empezando con "/photos/" (sin "public"). Ejemplo: public/photos/navidad-2020-1.jpg → "/photos/navidad-2020-1.jpg".
 * Los foto-N.svg son solo de ejemplo. Nombres sin espacios ni acentos y en minúsculas.
 *
 * AUDIO: guárdalo en public/audio/ como .mp3 o .m4a (los .opus/.ogg de WhatsApp NO suenan en iPhone).
 * Puedes reemplazar public/audio/mensaje.mp3 conservando el nombre, o cambiar "src" en audioMessage.
 */

export type Gift = {
  title: string;
  date: string;
  text: string;
  photo: string;
  morePhotos?: (string | { photo: string; date?: string })[];
  /** color de la caja: "red" | "gold" | "green" | "blue" */
  color: "red" | "gold" | "green" | "blue";
};

export type TimelineItem = {
  date: string;
  title: string;
  text: string;
  photo: string;
  morePhotos?: (string | { photo: string; date?: string })[];
};

export type Place = {
  name: string;
  lat: number;
  lng: number;
  date: string;
  text: string;
  photo: string;
};

export type QuizQuestion = {
  question: string;
  options: string[];
  /** índice (empezando en 0) de la respuesta correcta */
  answer: number;
  correctMsg: string;
  wrongMsg: string;
};

export type ChristmasPhoto = {
  src: string;
  /** Descripción corta de la foto (para accesibilidad) */
  alt?: string;
  /** Texto que aparece escrito a mano bajo la foto. Si lo dejas vacío, dice "Navidad AÑO". */
  caption?: string;
};

export type ChristmasYear = {
  year: number;
  /** Un recuerdo o frase de esa Navidad */
  caption: string;
  /** Todas las fotos que quieras (0, 1, 2, 5...). Aparecen en un carrusel que se desliza. */
  photos: ChristmasPhoto[];
};

export const site = {
  recipient: "Mi Ziruelita", // <- su nombre o como le dices
  sender: "Carlitos",
  /** Fecha desde la que cuentan su tiempo juntos (formato AAAA-MM-DDTHH:mm:ss) */
  startDate: "2020-10-23T00:00:00",
  title: "Para ti, mi amor, con todo mi cariño",
};

export const intro = {
  hint: "Toca el árbolito.",
  hintMid: "Sigue tocando…",
  hintAlmost: "¡Ya casi!",
  unlockedTitle: "¡Feliz Navidad!",
  unlockedSubtitle:
    "Pediste una manualidad, pero lo que mejor se hacer va un poquis mas allá. Baja despacito y ábrela con calma.",
};

export const counter = {
  title: "El tiempo que la historia nos ha regalado",
  subtitle: "Y lo mejor de todo es que se sigue contando.",
};

export const gifts: { title: string; subtitle: string; items: Gift[] } = {
  title: "Tus regalos",
  subtitle: "Toca cada caja para abrirla.",
  items: [
    {
      title: "Epocas Halloweenescas",
      date: "29 de noviembre del 2021",
      text: "Yo se que no tengo las virtudes de la paciencia y la organización para hacernos los mejores disfraces. Pero creeme que me divierto mucho intentandolo contigo.",
      photo: "/photos/29_10_21.jpg",
      morePhotos: [
        { photo: "/photos/IMG_20211101_204453.jpg", date: "1 de noviembre del 2021" },
        { photo: "/photos/15_10_22.jpeg", date: "14 de Octubre del 2022" },
        { photo: "/photos/20221015_004639.jpg", date: "14 de Octubre del 2022" },
        { photo: "/photos/20231028_221304.jpg", date: "28 de noviembre del 2023" },
        { photo: "/photos/20231101_213329.jpg", date: "1 de noviembre del 2023" },
        { photo: "/photos/IMG_6530.jpg", date: "2 de noviembre del 2024" },
        { photo: "/photos/IMG_6528.jpg", date: "2 de noviembre del 2024" },
        { photo: "/photos/3_11_25.jpeg", date: "3 de noviembre del 2025" },
        { photo: "/photos/3_11_25_1.jpeg", date: "3 de noviembre del 2025" },
        { photo: "/photos/2_11_2026.jpeg", date: "2 de noviembre del 2026" },
        { photo: "/photos/2_11_2026_1.jpeg", date: "2 de noviembre del 2026" },
      ],
      color: "red",
    },
    {
      title: "El primer beso apasionado captado en cámara",
      date: "24 de febrero del 2021",
      text: "Besos apasionados, muchos. Pero este fue el primero que quedó registrado para la posteridad. Qué bonito es quererte.",
      photo: "/photos/24_02_21.jpg",
      color: "gold",
    },
    {
      title: "Que vivan los novios",
      date: "23 de octubre del 2022",
      text: "Lo que mas le pido a la vida es tener la fuerza para cargarte en mis brazos y decirte que te amo todos los días de mi vida.",
      photo: "/photos/23_10_22.jpeg",
      morePhotos: [
        { photo: "/photos/23_10_22_1.jpeg", date: "23 de octubre del 2022" },
        { photo: "/photos/20231023_214244.jpg", date: "23 de octubre del 2023" },
        { photo: "/photos/20231023_204839.jpg", date: "23 de octubre del 2023" },
        { photo: "/photos/IMG_5695.jpg", date: "23 de octubre del 2024" },
        { photo: "/photos/IMG_5415.jpg", date: "23 de octubre del 2024" },
        { photo: "/photos/IMG_5074.jpg", date: "23 de octubre del 2025" },
        { photo: "/photos/IMG_5073.jpg", date: "23 de octubre del 2025" },
        { photo: "/photos/20261016_155355.jpg", date: "23 de octubre del 2026" },
        { photo: "/photos/20261017_122339(0).jpg", date: "23 de octubre del 2026" },
      ],
      color: "green",
    },
    {
      title: "Otraa, otraaaa",
      date: "22 de septiembre del 2024",
      text: "Julión Alvarez, Caifanes, mas Caifanes, Zoé.... Proxima parada PAL NORTE.",
      photo: "/photos/IMG_3577.jpg",
      morePhotos: [
        { photo: "/photos/IMG_3589.jpg", date: "22 de septiembre del 2024" },
        { photo: "/photos/IMG_5921.jpg", date: "26 de octubre del 2024" },
        { photo: "/photos/IMG_5939.jpg", date: "26 de octubre del 2024" },
        { photo: "/photos/17_09_25.jpeg", date: "17 de septiembre del 2025" },
        { photo: "/photos/1_10_25_2.jpeg", date: "1 de octubre del 2025" },
        { photo: "/photos/1_10_25_1.jpeg", date: "1 de octubre del 2025" },
        { photo: "/photos/1_10_25.jpeg", date: "1 de octubre del 2025" },
      ],
      color: "blue",
    },
    {
      title: "Ya llegaron las pipshaaas",
      date: "8 de enero del 2025",
      text: "A tu lado yo puedo ser lo que yo quiera, desde el mejor pizzero hasta el hombre que mas te ama en el universo.",
      photo: "/photos/IMG_9612.jpg",
      color: "red",
    },
    {
      title: "Basta de lagrimas",
      date: "6 de abril del 2024",
      text: "Ahi te van unas fotitos random para que te rias un rato. Gracias por hacerme reir y por estar conmigo en los momentos dificiles.",
      photo: "/photos/20240406_132418.jpg",
      morePhotos: [
        { photo: "/photos/14_04_25.jpeg", date: "14 de abril del 2025" },
        { photo: "/photos/IMG_3417.jpg", date: "1 de octubre del 2025" },
        { photo: "/photos/IMG_3959.jpg", date: "17 de abril del 2026" },
        { photo: "/photos/IMG_3995.jpg", date: "17 de abril del 2026" }
      ],
      color: "gold",
    },
    {
      title: "Todo es magia contigo",
      date: "22 de abril del 2026",
      text: "Cualquier momento, haciendo cualquier cosa, es alquimia para mi corazón. Gracias por ser mi magia.",
      photo: "/photos/IMG_5355.jpg",
      color: "gold",
    },
        {
      title: "Un cafecito",
      date: "14 de febrero del 2025",
      text: "Riquito Riquito",
      photo: "/photos/IMG_1431.jpg",
      morePhotos: [
        { photo: "/photos/IMG_1493.jpgg", date: "14 de febrero del 2025" },
      ],
      color: "gold",
    },
  ],
};

export const timeline: { title: string; subtitle: string; items: TimelineItem[] } = {
  title: "Nuestra historia",
  subtitle: "Un recorrido por los momentos que me gustan más.",
  items: [
    {
      date: "22 de enero del 2021",
      title: "Nuestras primeras fotos",
      text: "Tiempos raros los de la cuarentena, pero nos las arreglamos para celebrar un mes mas, reírnos, amarnos y comer pizza.",
      photo: "/photos/22_01_21.jpg",
      morePhotos: [
        { photo: "/photos/24_02_23_1.jpg", date: "24 de febrero del 2021" },
        { photo: "/photos/IMG-20210305-WA0023.jpg", date: "5 de marzo del 2021" },
        { photo: "/photos/IMG-20210323-WA0002.jpg", date: "22 de marzo del 2021" },
        { photo: "/photos/IMG-20210325-WA0049.jpg", date: "25 de marzo del 2021" },
        { photo: "/photos/IMG-20210619-WA0022.jpg", date: "19 de junio del 2021" },
        { photo: "/photos/IMG-20210629-WA0022.jpg", date: "29 de junio del 2021" },
      ]
    },
    {
      date: "18 de julio del 2024",
      title: "Cuando nos volvimos ingenieros",
      text: "Cumplir metas se vuelve más especial cuando lo hacemos juntos. Que se besen los ingenieros.",
      photo: "/photos/IMG_0343.jpg",
      morePhotos: [
        { photo: "/photos/IMG_0348.jpg", date: "18 de julio del 2024" },
        { photo: "/photos/20240718_164038.jpg", date: "18 de julio del 2024" },
        { photo: "/photos/Facetune_25-11-2024-22-22-43.jpg", date: "18 de julio del 2024" },
        { photo: "/photos/170A9788.jpg", date: "21 de agosto del 2024" },
        { photo: "/photos/170A9794.jpg", date: "21 de agosto del 2024" },
        { photo: "/photos/170A0326.jpg", date: "21 de agosto del 2024" },
        { photo: "/photos/31_01_25.jpg", date: "31 de enero del 2025" },
        { photo: "/photos/IMG_0651.jpg", date: "5 de febrero del 2025" },
      ]
    },
    {
      date: "14 de febrero del 2023",
      title: "La primera vez que me regalaste flores",
      text: "Cumplir metas se vuelve más especial cuando lo hacemos juntos. Que se besen los ingenieros.",
      photo: "/photos/20230214_182509.jpg",
    },
    {
      date: "19 de agosto del 2022",
      title: "Mi primera vez en Valparaíso",
      text: "Cumplir metas se vuelve más especial cuando lo hacemos juntos. Que se besen los ingenieros.",
      photo: "/photos/IMG_20220819_205348.jpg",
      morePhotos: [
        { photo: "/photos/IMG_20220820_180738_1.jpg", date: "20 de agosto del 2022" },
        { photo: "/photos/IMG_20220821_213538.jpg", date: "20 de agosto del 2022" },
      ]
    },
    {
      date: "6 de mayo del 2023",
      title: "Cuando conociste a mi familia",
      text: "Cumplir metas se vuelve más especial cuando lo hacemos juntos. Que se besen los ingenieros.",
      photo: "/photos/20230506_205644 (1).jpg",
      morePhotos: [
        { photo: "/photos/20230506_205844.jpg", date: "6 de mayo del 2023" },
        { photo: "/photos/20230506_205843.jpg", date: "6 de mayo del 2023" },
      ]
    },
    {
      date: "1 de octubre del 2025",
      title: "Nueestra primera vez fuera del estado",
      text: "Cumplir metas se vuelve más especial cuando lo hacemos juntos. Que se besen los ingenieros.",
      photo: "/photos/IMG_3283.jpg",
      morePhotos: [
        { photo: "/photos/IMG_2926.jpg", date: "1 de octubre del 2025" },
        { photo: "/photos/IMG_3250.jpg", date: "1 de octubre del 2025" },
        { photo: "/photos/IMG_3262.jpg", date: "1 de octubre del 2025" },
      ]
    },
    {
      date: "17 de abril del 2026",
      title: "Nuestro primer viaje en avión",
      text: "Cumplir metas se vuelve más especial cuando lo hacemos juntos. Que se besen los ingenieros.",
      photo: "/photos/17_04_26.jpeg",
      morePhotos: [
        { photo: "/photos/17_04_26_1.jpeg", date: "1 de abril del 2026" },
        { photo: "/photos/17_04_26_2.jpeg", date: "1 de abril del 2026" },
        { photo: "/photos/IMG_5414.jpg", date: "23 de abril del 2026" },
        { photo: "/photos/IMG_5431.jpg", date: "23 de abril del 2026" },
      ]
    },
    {
      date: "20 de octubre del 2026",
      title: "Nuestra primera vez en la playita",
      text: "Algo que lograron juntos.",
      photo: "/photos/20261020_131814.jpg",
      morePhotos: [
        { photo: "/photos/20261020_145323.jpg", date: "20 de octubre del 2026" },
        { photo: "/photos/20261020_192331.jpg", date: "20 de octubre del 2026" },
        { photo: "/photos/20261020_192235.jpg", date: "20 de octubre del 2026" },
        { photo: "/photos/20261020_130734(0).jpg", date: "20 de octubre del 2026" },
        { photo: "/photos/20261020_190902.jpg", date: "20 de octubre del 2026" },
      ]
    },
    {
      date: "Diciembre 2026",
      title: "Hoy",
      text: "Esta Navidad, contigo.",
      photo: "/photos/foto-1.svg",
    },
  ],
};

/** Sección "Nuestras Navidades": un botón por año y las fotos de cada una (carrusel de polaroids). */
export const christmases = {
  title: "Nuestras Navidades",
  subtitle: "Siete Navidades juntos. Toca un año para revivirla.",
  hint: "Desliza para ver más",
  emptyYear: "Aquí va la foto de esta Navidad.",
  years: [
    {
      year: 2020,
      caption: "Escribe aquí un recuerdo de la Navidad 2020.",
      photos: [
        { src: "/photos/navidad/27_12_20.jpg", alt: "Navidad 2020", caption: "Nuestra primera Navidad" },
        { src: "/photos/navidad/27_12_20_1.jpg", alt: "Navidad 2020" },
      ],
    },
    {
      year: 2021,
      caption: "Escribe aquí un recuerdo de la Navidad 2021.",
      photos: [
        { src: "/photos/navidad/24_12_21.jpg", alt: "Navidad 2021" },
        { src: "/photos/navidad/24_12_21_1.jpg", alt: "Navidad 2021" },
      ],
    },
    {
      year: 2022,
      caption: "Escribe aquí un recuerdo de la Navidad 2022.",
      photos: [
        { src: "/photos/navidad/7_12_22.jpg", alt: "Navidad 2022" },
        { src: "/photos/navidad/7_12_22_2.jpg", alt: "Navidad 2022" },
        { src: "/photos/navidad/7_12_22_1.jpg", alt: "Navidad 2022" },
        
      ],
    },
    {
      year: 2023,
      caption: "Escribe aquí un recuerdo de la Navidad 2023.",
      photos: [
        { src: "/photos/navidad/20231206_200933.jpg", alt: "Navidad 2023" },
        { src: "/photos/navidad/20231220_224007.jpg", alt: "Navidad 2023" },
      ],
    },
    {
      year: 2024,
      caption: "Escribe aquí un recuerdo de la Navidad 2024.",
      photos: [
        { src: "/photos/navidad/1_12_24.jpg", alt: "Navidad 2024" },
        { src: "/photos/navidad/18_12_24_1.jpg", alt: "Navidad 2024" },
        { src: "/photos/navidad/1_12_24_1.jpg", alt: "Navidad 2024" },
        { src: "/photos/navidad/18_12_24.jpg", alt: "Navidad 2024" },
        
      ],
    },
    {
      year: 2025,
      caption: "Escribe aquí un recuerdo de la Navidad 2025.",
      photos: [
        { src: "/photos/navidad/14_12_25.jpeg", alt: "Navidad 2025" },
        { src: "/photos/navidad/IMG_8039.jpg", alt: "Navidad 2025" },
        { src: "/photos/navidad/IMG_8050.jpg", alt: "Navidad 2025" },
        { src: "/photos/navidad/IMG_8186.jpg", alt: "Navidad 2025" },
        { src: "/photos/navidad/IMG_8280.jpg", alt: "Navidad 2025" },

      ],
    },
    {
      year: 2026,
      caption: "Escribe aquí un recuerdo de la Navidad 2026.",
      photos: [
        { src: "/photos/navidad/14_12_26.jpeg", alt: "Navidad 2026" },
        { src: "/photos/navidad/14_12_26_4.jpeg", alt: "Navidad 2026" },
        { src: "/photos/navidad/14_12_26_2.jpeg", alt: "Navidad 2026" },
        { src: "/photos/navidad/14_12_26_1.jpeg", alt: "Navidad 2026" },
        { src: "/photos/navidad/14_12_26_3.jpeg", alt: "Navidad 2026" },
        { src: "/photos/navidad/14_12_26_5.jpeg", alt: "Navidad 2026" },
        { src: "/photos/navidad/14_12_26_6.jpeg", alt: "Navidad 2026" },
      ],
    },
  ] as ChristmasYear[],
};

/** Fotos de fondo con frase que se mueven al hacer scroll (efecto parallax) */
export const parallaxBands = [
  { photo: "/photos/IMG_1893.jpg", photoFocus: { x: 50, y: 64 }, phrase: "Perdámonos en el atardecer, donde las palabras sobran y el amor habla." },
  { photo: "/photos/dibujito_encobijado.jpg", photoFocus: { x: 75, y: 100 }, front: "/photos/21_8_21.jpg", frontFocus: { x: 50, y: 40, zoom: 1 }, phrase: "Lo mejor de mis años eres tú." },
];

export const reasons = {
  title: "Cosas que me encantan de ti",
  subtitle: "Toca el corazón para descubrir otra.",
  items: [
    "Tu risa, que se escucha antes de que te vea.",
    "Cómo te emocionas con lo que te gusta.",
    "Lo bien que me haces sentir en casa, estés donde estés.",
    "Tu forma de apoyarme sin que te lo pida.",
    "Tus ideas locas que al final siempre salen bien.",
    "Cómo cuidas de las personas que quieres.",
    "Lo valiente que eres, aunque a veces no lo notes.",
    "Que contigo hasta lo aburrido tiene gracia.",
    "Tu manera de decir mi nombre.",
    "Que eres tú, tal cual.",
  ],
};

/** Homenaje: carrusel 3D con tus fotos favoritas de ella. Cada una con un título corto y una frase. */
export const tribute = {
  title: "Lo que más me gusta de ti",
  subtitle: "Mis fotos favoritas tuyas, cada una con su porqué.",
  items: [
    { photo: "/photos/ella-1.jpg", label: "Tu sonrisa", text: "La que me desarma cada vez que la veo." },
    { photo: "/photos/ella-2.jpg", label: "Tu mirada", text: "Donde me quedaría a vivir." },
    { photo: "/photos/ella-3.jpg", label: "Tus manos", text: "Las que me sostienen sin pedir nada a cambio." },
    // ...agrega o quita las que quieras
  ],
};

export const mapKey = "cb1_5u8m_1_01a2cb7ecd45355fd7e54d6e";

export const places: { title: string; subtitle: string; items: Place[] } = {
  title: "Los lugares donde hemos estado",
  subtitle: "Toca un corazón del mapa para ver ese día.",
  // Los lugares son de EJEMPLO. Busca el lugar real en Google Maps,
  // clic derecho sobre él y copia las coordenadas (lat, lng).
  items: [
    {
      name: "Tijuana, B.C.",
      lat: 32.5027,
      lng: -117.0037,
      date: "17 de abril del 2026",
      text: "Qué hicieron aquí y por qué es especial.",
      photo: "/photos/foto-1.svg",
    },
    {
      name: "Oaxaca, Oax.",
      lat: 17.0606,
      lng: -96.7253,
      date: "14 de octubre del 2026",
      text: "Cuenta algo de ese día.",
      photo: "/photos/foto-2.svg",
    },
    {
      name: "Huatulco, Oax.",
      lat: 15.8329,
      lng: -96.3208,
      date: "18 de octubre del 2026",
      text: "Cumplir metas se vuelve más especial cuando lo hacemos juntos. Que se besen los ingenieros.",
      photo: "/photos/IMG_0343.jpg",
    },
    {
      name: "Mitla, Oax.",
      lat: 16.9208,
      lng: -96.3617,
      date: "17 de octubre del 2026",
      text: "Cumplir metas se vuelve más especial cuando lo hacemos juntos. Que se besen los ingenieros.",
      photo: "/photos/IMG_0343.jpg",
    },
    {
      name: "El tule, Oax.",
      lat: 17.0317,
      lng: -96.6336,
      date: "17 de octubre del 2026",
      text: "Cumplir metas se vuelve más especial cuando lo hacemos juntos. Que se besen los ingenieros.",
      photo: "/photos/IMG_0343.jpg",
    },
    {
      name: "Valparaíso, Zac.",
      lat: 22.7700,
      lng: -103.5706,
      date: "1 de agosto del 2026",
      text: "Cuenta algo de ese día.",
      photo: "/photos/foto-4.svg",
    },
    {
      name: "CDMX",
      lat: 19.4285,
      lng: -99.1277,
      date: "1 de octubre del 2025",
      text: "Cuenta algo de ese día.",
      photo: "/photos/foto-4.svg",
    },
    {
      name: "Queretaro, Qro.",
      lat: 20.5881,
      lng: -100.3881,
      date: "23 de diciembre del 2026",
      text: "Cuenta algo de ese día.",
      photo: "/photos/foto-4.svg",
    },
  ],
};

export const music = {
  title: "Cuando escucho esta canción, es inevitable que no pueda pensar en ti.",
  subtitle: "Dale play y léeme mientras suena.",
  // Spotify > canción > Compartir > Copiar enlace de la canción
  spotifyUrl: "https://open.spotify.com/track/0pNeVovbiZHkulpGeOx1Gj?si=4cc64e1b9aaa4fb4",
  why: [
    "Aquí cuentas por qué elegiste esta canción.",
    "Qué te recuerda de ustedes, qué sientes cuando suena. Con tus palabras, no con la letra.",
  ],
};

export const letter = {
  title: "Una carta para ti",
  subtitle: "Ábrela cuando estés tranquila.",
  openLabel: "Toca para abrir",
  paragraphs: [
    "Escribe aquí tu carta. Te recomiendo escribirla primero en un documento aparte y luego pegarla aquí, un párrafo por línea.",
    "Menciona cosas concretas que solo ustedes dos saben. Una carta con detalles reales vale mucho más que una con frases bonitas pero generales.",
    "Entre 250 y 400 palabras es un buen largo: suficiente para decir mucho, sin que se sienta eterna.",
  ],
  closing: "Con todo mi amor,",
};

/** Mensaje de voz (audio en public/audio/). */
export const audioMessage = {
  title: "Un mensaje para ti",
  subtitle: "Ponte los audífonos y dale play.",
  /** Ruta del archivo de audio dentro de public/ (sin escribir "public") */
  src: "/audio/mensaje.mp3",
  /** Quién lo envía (aparece sobre el reproductor) */
  from: "Carlos",
  label: "Mensaje de voz",
  /** Aparece cuando termina el audio */
  afterText: "Feliz Navidad, mi amor.",
  /** Opcional: lo que dice el audio, por si quiere leerlo. Déjalo vacío ("") para ocultar el botón. */
  transcript:
    "REEMPLAZA este texto con lo que dices en tu audio (o déjalo vacío para que no aparezca el botón de leerlo).",
  transcriptLabel: "Leer lo que dice",
  missing: "Aquí irá tu mensaje de voz. Falta agregar el archivo de audio.",
};

export const quiz: {
  title: string;
  subtitle: string;
  questions: QuizQuestion[];
  results: { minScore: number; title: string; text: string }[];
  finalTitle: string;
  finalMessage: string;
} = {
  title: "¿Qué tanto nos conocemos?",
  subtitle: "No hay forma de reprobar, lo prometo.",
  questions: [
    {
      question: "¿Dónde fue nuestra primera cita?",
      options: ["Opción A", "Opción B", "Opción C", "Opción D"],
      answer: 0,
      correctMsg: "¡Exacto! Qué buena memoria.",
      wrongMsg: "Ay, no. Esa me la vas a deber.",
    },
    {
      question: "¿Cuál es mi comida favorita?",
      options: ["Opción A", "Opción B", "Opción C", "Opción D"],
      answer: 1,
      correctMsg: "Me conoces bien.",
      wrongMsg: "Casi… pero no. Apúntalo para la próxima.",
    },
    {
      question: "¿Qué día empezamos oficialmente?",
      options: ["Opción A", "Opción B", "Opción C", "Opción D"],
      answer: 2,
      correctMsg: "¡Sí! No se te escapa nada.",
      wrongMsg: "Tranquila, yo tampoco estaba seguro. (Mentira.)",
    },
    {
      question: "¿Qué película siempre queremos ver y nunca terminamos?",
      options: ["Opción A", "Opción B", "Opción C", "Opción D"],
      answer: 3,
      correctMsg: "Esa misma. Un día la terminamos.",
      wrongMsg: "No, pero igual la vamos a empezar otra vez.",
    },
  ],
  results: [
    {
      minScore: 0,
      title: "Aprendiendo juntos",
      text: "Todavía nos falta conocernos en algunas cosas, y eso me emociona. Tenemos años por delante.",
    },
    {
      minScore: 2,
      title: "Nos conocemos bastante bien",
      text: "Sabes más de mí de lo que pensaba. Y yo de ti. Vamos muy bien.",
    },
    {
      minScore: 4,
      title: "Cómplices oficiales",
      text: "Puntaje perfecto. Ya no puedo ocultarte nada.",
    },
  ],
  finalTitle: "Un último regalo",
  finalMessage:
    "Escribe aquí tu mensaje final, o un vale por algo: una cena, una salida, un día tuyo y mío. Feliz Navidad.",
};

/** Textos pequeños de botones y etiquetas. {nombre}, {n}, {total} y {dias} se reemplazan solos. */
export const ui = {
  treeTitle: "Para {nombre}",
  counterUnits: {
    years: "años",
    months: "meses",
    days: "días",
    hours: "horas",
    minutes: "minutos",
    seconds: "segundos",
  },
  counterTotal: "Son {dias} días de nosotros.",
  letterTo: "Para {nombre},",
  musicButton: "Abrir en Spotify",
  mapLoading: "Cargando mapa…",
  mapHint: "Usa dos dedos para mover o acercar el mapa.",
  quizProgress: "Pregunta {n} de {total}",
  quizNext: "Siguiente",
  quizFinish: "Ver resultado",
  quizRestart: "Jugar otra vez",
};

export const footer = {
  text: "Hecho con cariño, para ti.",
  replay: "Ver el árbol otra vez",
};
