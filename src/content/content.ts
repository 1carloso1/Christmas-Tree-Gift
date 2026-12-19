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
  /** color de la caja: "red" | "gold" | "green" | "blue" */
  color: "red" | "gold" | "green" | "blue";
};

export type TimelineItem = {
  date: string;
  title: string;
  text: string;
  photo: string;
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
      title: "Cuando nos conocimos",
      date: "Fecha del recuerdo",
      text: "Escribe aquí una anécdota corta de ese día. Dos o tres líneas bastan.",
      photo: "/photos/foto-1.svg",
      color: "red",
    },
    {
      title: "Nuestra primera salida",
      date: "Fecha del recuerdo",
      text: "Cuenta qué hicieron, qué sentiste, algo que solo ustedes dos saben.",
      photo: "/photos/foto-2.svg",
      color: "gold",
    },
    {
      title: "El día que nos reímos por todo",
      date: "Fecha del recuerdo",
      text: "Un recuerdo divertido. Mejor si es una de esas cosas que nadie más entendería.",
      photo: "/photos/foto-3.svg",
      color: "green",
    },
    {
      title: "Ese viaje",
      date: "Fecha del recuerdo",
      text: "Un momento de un viaje o una salida especial.",
      photo: "/photos/foto-4.svg",
      color: "blue",
    },
    {
      title: "Un día cualquiera que fue perfecto",
      date: "Fecha del recuerdo",
      text: "A veces lo mejor son los días sin nada planeado.",
      photo: "/photos/foto-5.svg",
      color: "red",
    },
    {
      title: "Mi foto favorita de nosotros",
      date: "Fecha del recuerdo",
      text: "Dile por qué es tu favorita.",
      photo: "/photos/foto-6.svg",
      color: "gold",
    },
  ],
};

export const timeline: { title: string; subtitle: string; items: TimelineItem[] } = {
  title: "Nuestra historia",
  subtitle: "Un recorrido por los momentos que me gustan más.",
  items: [
    {
      date: "Mes Año",
      title: "El principio",
      text: "Cómo empezó todo. Una o dos frases.",
      photo: "/photos/foto-7.svg",
    },
    {
      date: "Mes Año",
      title: "Cuando todo se volvió especial",
      text: "El momento en que supiste que esto era importante.",
      photo: "/photos/foto-8.svg",
    },
    {
      date: "Mes Año",
      title: "Un día que no olvido",
      text: "Otro recuerdo con fecha.",
      photo: "/photos/foto-3.svg",
    },
    {
      date: "Mes Año",
      title: "Lo que hemos construido",
      text: "Algo que lograron juntos.",
      photo: "/photos/foto-5.svg",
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
  { photo: "/photos/foto-4.svg", phrase: "Contigo, hasta lo simple se siente especial." },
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

export const places: { title: string; subtitle: string; items: Place[] } = {
  title: "Los lugares donde hemos estado",
  subtitle: "Toca un corazón del mapa para ver ese día.",
  // Los lugares son de EJEMPLO. Busca el lugar real en Google Maps,
  // clic derecho sobre él y copia las coordenadas (lat, lng).
  items: [
    {
      name: "Lugar de ejemplo 1",
      lat: 22.7709,
      lng: -102.5832,
      date: "Fecha",
      text: "Qué hicieron aquí y por qué es especial.",
      photo: "/photos/foto-1.svg",
    },
    {
      name: "Lugar de ejemplo 2",
      lat: 22.7869,
      lng: -102.561,
      date: "Fecha",
      text: "Cuenta algo de ese día.",
      photo: "/photos/foto-2.svg",
    },
    {
      name: "Lugar de ejemplo 3",
      lat: 22.75,
      lng: -102.52,
      date: "Fecha",
      text: "Cuenta algo de ese día.",
      photo: "/photos/foto-3.svg",
    },
    {
      name: "Lugar de ejemplo 4",
      lat: 22.65,
      lng: -103.0003,
      date: "Fecha",
      text: "Cuenta algo de ese día.",
      photo: "/photos/foto-4.svg",
    },
  ],
};

export const music = {
  title: "Esta canción es para ti",
  subtitle: "Dale play y léeme mientras suena.",
  // Spotify > canción > Compartir > Copiar enlace de la canción
  spotifyUrl: "https://open.spotify.com/track/REEMPLAZA_ESTE_ID",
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
