const islandCopy = {
  "la-palma": {
    kicker: "La Palma",
    title: "Atención cercana y seguimiento coordinado",
    text: "El servicio adapta los objetivos de escucha, lenguaje y comunicación a cada persona y a su entorno.",
    addresses: ["Plaza de la Constitución, 4, Edificio de Usos Múltiples, 6.ª planta, 38700 Santa Cruz de La Palma", "Calle Pedro Miguel Hernández Camacho, 51, 38760 Los Llanos de Aridane"],
    mobile: "618 376 073",
    fixedPhones: [{ label: "Santa Cruz de La Palma", number: "922 416 830" }, { label: "Los Llanos de Aridane", number: "922 403 492" }],
    email: "lapalma@funcasor.org"
  },
  tenerife: {
    kicker: "Tenerife",
    title: "Intervención especializada y recursos compartidos",
    text: "Valoramos necesidades, planificamos sesiones y coordinamos apoyos con familias y profesionales.",
    addresses: ["Carretera General La Laguna-Punta del Hidalgo, km 8,1, 38280 Tegueste, Tenerife"],
    mobile: "658 889 126",
    fixedPhones: [{ label: "Teléfono institucional", number: "922 544 052" }],
    email: "funcasor@funcasor.org"
  },
  "gran-canaria": {
    kicker: "Gran Canaria",
    title: "Rehabilitación auditiva orientada a la participación",
    text: "Trabajamos la escucha y el lenguaje para la vida diaria.",
    addresses: ["Calle Antonio Manchado Viglietti, 1, 35005 Las Palmas de Gran Canaria", "Calle Escenógrafo Ramón Sánchez Prats, 64, 35018 Las Palmas de Gran Canaria"],
    mobile: "616 834 008",
    fixedPhones: [{ label: "Teléfono institucional", number: "928 233 289" }],
    email: "grancanaria@funcasor.org"
  }
};

const rehabCopy = {
  deteccion: {
    group: "erber",
    title: "Detección",
    text: "La persona aprende a advertir la presencia o ausencia de sonido. Es la base para responder a la voz, sonidos ambientales y señales de alerta.",
    gameTitle: "Presencia o ausencia de sonido",
    instruction: "Pulsa reproducir y decide si hay sonido o silencio."
  },
  discriminacion: {
    group: "erber",
    title: "Discriminación",
    text: "La persona compara dos sonidos. Decide si son iguales o diferentes por su altura, duración o intensidad.",
    gameTitle: "Comparación de dos estímulos",
    instruction: "Escucha los dos tonos y decide si son iguales o diferentes."
  },
  "pares-minimos": {
    group: "otros",
    title: "Pares mínimos",
    text: "La persona compara palabras que cambian en un solo sonido. Fonema significa sonido de una lengua. Primero trabaja palabras sueltas y luego frases breves.",
    gameTitle: "Discriminación e identificación de pares mínimos",
    instruction: "Escucha la palabra o frase y elige la imagen correspondiente. Puedes repetirla o activar el apoyo textual."
  },
  "memoria-auditiva": {
    group: "otros",
    title: "Memoria auditiva",
    text: "La persona recuerda sonidos, palabras, números o instrucciones. Después los repite en el mismo orden.",
    gameTitle: "Retención y recuerdo de secuencias auditivas",
    instruction: "Elige una modalidad y un nivel, escucha la secuencia completa y después reproduce el orden con las alternativas visuales."
  },
  identificacion: {
    group: "erber",
    title: "Identificación",
    text: "La persona escucha una palabra o una secuencia. La elige entre varias opciones que ve desde el principio.",
    gameTitle: "Elección dentro de un conjunto cerrado",
    instruction: "Observa el conjunto de opciones, escucha la palabra o secuencia y selecciona sus elementos en el mismo orden."
  },
  reconocimiento: {
    group: "erber",
    title: "Reconocimiento",
    text: "La persona escucha un sonido cotidiano sin saber antes cuál va a sonar. Después dice qué ha oído.",
    gameTitle: "Reconocimiento de sonidos cotidianos",
    instruction: "Escucha el estímulo sin pista previa y responde: ¿qué has escuchado?"
  },
  comprension: {
    group: "erber",
    title: "Comprensión",
    text: "La persona escucha una instrucción y la sigue. Puede incluir una acción, un objeto, un color o varios pasos.",
    gameTitle: "Comprensión de instrucciones orales",
    instruction: "Escucha la instrucción completa y realiza la acción indicada. Puedes mostrar el texto como apoyo accesible."
  },
  ling: {
    group: "otros",
    title: "Sonidos de Ling",
    text: "Los seis sonidos de Ling (/a/, /i/, /u/, /s/, /ʃ/ y /m/) cubren el rango de frecuencias del habla. Se usan como comprobación rápida y diaria de la audición con audífonos o implante coclear.",
    gameTitle: "Comprobación diaria con los sonidos de Ling",
    instruction: "Elige si quieres detectar o identificar. Pulsa reproducir y responde. Hay ensayos de silencio para comprobar que la respuesta es fiable."
  },
  memory: {
    group: "otros",
    title: "Memory",
    text: "La persona busca parejas recordando dónde estaba cada carta. Al girar una carta se escucha su palabra, de modo que se une la imagen, la palabra escrita y su sonido.",
    gameTitle: "Memory de imágenes y palabras",
    instruction: "Gira dos cartas cada vez y busca las parejas. En el modo «Solo escuchando» las cartas no muestran nada: tienes que encontrar las parejas por lo que oyes."
  }
};

// M-07: banco unificado de estímulos. Los datos visuales (etiqueta, emoji, imagen y audio) se
// leen de public/estimulos-datos.js, generado desde datos/estimulos.json con
// tools/estimulos/generar-banco.mjs. Los ejercicios, niveles y respuestas siguen en este archivo.
const stimulusBank = window.FUNCAUDIO_ESTIMULOS;
if (!stimulusBank) {
  throw new Error("No se ha cargado el banco de estímulos (estimulos-datos.js).");
}

// Devuelve el visual de una clave de los juegos con la misma forma que antes ({ label, symbol }),
// más la imagen del concepto si tiene revisión técnica apta.
function stimulusVisual(structure, key) {
  const use = stimulusBank.usos[structure]?.[key];
  const concept = use && stimulusBank.conceptos[use.concepto];
  if (!concept) {
    throw new Error(`Estímulo desconocido en el banco: ${structure}.${key}`);
  }
  return {
    label: use.etiqueta ?? concept.etiqueta,
    symbol: use.emoji ?? concept.emoji,
    image: concept.imagen ?? null,
    concept: use.concepto
  };
}

// Construye una estructura completa en el orden del banco, que conserva el orden original.
function stimulusVisuals(structure, extra = {}) {
  return Object.fromEntries(
    Object.keys(stimulusBank.usos[structure]).map((key) => [key, { ...extra, ...stimulusVisual(structure, key) }])
  );
}

// M-08: contenido del apoyo visual. Si el concepto tiene imagen apta, una <img> decorativa
// (alt vacío: el nombre accesible ya está en el botón); si no, el emoji de siempre.
// Si la imagen no carga, el gestor de errores de más abajo restaura el emoji.
const escapeAttribute = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
function stimulusMedia(visual) {
  if (!visual?.image) {
    return visual?.symbol ?? "";
  }
  const { src, ancho, alto, tipo } = visual.image;
  return `<img class="stimulus-image stimulus-image--${tipo === "ilustracion" ? "illustration" : "photo"}" src="${escapeAttribute(src)}" width="${ancho}" height="${alto}" alt="" decoding="async" data-fallback="${escapeAttribute(visual.symbol ?? "")}">`;
}

document.addEventListener("error", (event) => {
  const image = event.target;
  if (image instanceof HTMLImageElement && image.classList.contains("stimulus-image")) {
    image.replaceWith(document.createTextNode(image.dataset.fallback ?? ""));
  }
}, true);

function stimulusAudio(soundKey) {
  return stimulusBank.conceptos[stimulusBank.usos.auditoryMemorySoundVisuals[soundKey].concepto].audio;
}

// En Ling, la etiqueta, el fonema y la pista son datos terapéuticos y se quedan aquí;
// del banco solo se toma el apoyo visual.
const lingSounds = Object.fromEntries(Object.entries({
  a: { phoneme: "/a/", label: "Aaa", hint: "avión" },
  i: { phoneme: "/i/", label: "Iii", hint: "ratón" },
  u: { phoneme: "/u/", label: "Uuu", hint: "búho" },
  s: { phoneme: "/s/", label: "Sss", hint: "serpiente" },
  sh: { phoneme: "/ʃ/", label: "Shhh", hint: "silencio" },
  m: { phoneme: "/m/", label: "Mmm", hint: "¡qué rico!" }
}).map(([key, sound]) => {
  const visual = stimulusVisual("lingSounds", key);
  return [key, { ...sound, symbol: visual.symbol, image: visual.image }];
}));

// Formantes aproximados de las vocales del español (Hz) para la síntesis provisional.
const lingVowelFormants = {
  a: [{ frequency: 750, bandwidth: 90, gain: 1 }, { frequency: 1250, bandwidth: 110, gain: 0.55 }, { frequency: 2550, bandwidth: 160, gain: 0.22 }],
  i: [{ frequency: 290, bandwidth: 60, gain: 1 }, { frequency: 2250, bandwidth: 120, gain: 0.45 }, { frequency: 3000, bandwidth: 180, gain: 0.3 }],
  u: [{ frequency: 320, bandwidth: 60, gain: 1 }, { frequency: 760, bandwidth: 90, gain: 0.5 }, { frequency: 2400, bandwidth: 160, gain: 0.08 }]
};

const memoryWords = ["casa", "perro", "coche", "reloj", "barco", "gato", "pato", "taza", "pelota", "libro", "llave", "flor", "pan", "luna", "pez", "moto", "puerta"];

const memoryModeLabels = {
  "image-word": "Imagen y palabra",
  "image-image": "Imagen e imagen",
  listening: "Solo escuchando"
};

const memoryPairCounts = { 1: 3, 2: 4, 3: 6, 4: 8 };

const soundNames = {
  dog: "Perro",
  phone: "Teléfono",
  car: "Coche",
  water: "Agua",
  bell: "Timbre",
  rain: "Lluvia",
  applause: "Aplausos",
  birds: "Pájaros",
  clock: "Reloj",
  ambulance: "Ambulancia",
  door: "Puerta",
  motorcycle: "Motocicleta"
};

const recognitionOptionCounts = {
  dog: 3,
  car: 3,
  phone: 4,
  bell: 4,
  water: 4,
  rain: 4,
  birds: 5,
  clock: 5,
  door: 5,
  applause: 6,
  ambulance: 6,
  motorcycle: 6
};

const minimalPairVisuals = stimulusVisuals("minimalPairVisuals");

// `audioSrc` es opcional: cuando se añada una grabación local, sustituirá a la voz sintética.
// Si la grabación no carga, se muestra el error y no se usa la voz sintética en su lugar (M-06).
const minimalPairExercises = [
  { id: "mp-01", level: 1, contrast: "/t/–/k/", target: "taza", distractor: "casa", options: ["taza", "casa"] },
  { id: "mp-02", level: 1, contrast: "/m/–/f/", target: "moto", distractor: "foto", options: ["moto", "foto"] },
  { id: "mp-03", level: 1, contrast: "/g/–/p/", target: "gato", distractor: "pato", options: ["gato", "pato"] },
  { id: "mp-04", level: 1, contrast: "/s/–/k/", target: "sopa", distractor: "copa", options: ["sopa", "copa"] },
  { id: "mp-05", level: 1, contrast: "/l/–/k/", target: "luna", distractor: "cuna", options: ["luna", "cuna"] },
  { id: "mp-06", level: 1, contrast: "/p/–/f/", target: "pila", distractor: "fila", options: ["pila", "fila"] },

  { id: "mp-07", level: 2, contrast: "/p/–/b/", target: "pata", distractor: "bata", options: ["pata", "bata"] },
  { id: "mp-08", level: 2, contrast: "/p/–/b/", target: "peso", distractor: "beso", options: ["peso", "beso"] },
  { id: "mp-09", level: 2, contrast: "/p/–/b/", target: "pino", distractor: "vino", options: ["pino", "vino"] },
  { id: "mp-10", level: 2, contrast: "/p/–/b/", target: "pala", distractor: "bala", options: ["pala", "bala"] },
  { id: "mp-11", level: 2, contrast: "/r/–/l/", target: "rata", distractor: "lata", options: ["rata", "lata"] },
  { id: "mp-12", level: 2, contrast: "/r/–/ʝ/", target: "rama", distractor: "llama", options: ["rama", "llama"] },
  { id: "mp-13", level: 2, contrast: "/m/–/n/", target: "cama", distractor: "cana", options: ["cama", "cana"] },
  { id: "mp-14", level: 2, contrast: "/p/–/m/", target: "pasa", distractor: "masa", options: ["pasa", "masa"] },

  { id: "mp-15", level: 3, contrast: "/p/–/pr/", target: "pesa", distractor: "presa", options: ["pesa", "presa"] },
  { id: "mp-16", level: 3, contrast: "/p/–/pr/", target: "pisa", distractor: "prisa", options: ["pisa", "prisa"] },
  { id: "mp-17", level: 3, contrast: "/p/–/pl/", target: "pato", distractor: "plato", options: ["pato", "plato"] },
  { id: "mp-18", level: 3, contrast: "/p/–/pl/", target: "paga", distractor: "plaga", options: ["paga", "plaga"] },
  { id: "mp-19", level: 3, contrast: "/k/–/kl/", target: "coro", distractor: "cloro", options: ["coro", "cloro"] },
  { id: "mp-20", level: 3, contrast: "sin /r/–con /r/", target: "cata", distractor: "carta", options: ["cata", "carta"] },
  { id: "mp-21", level: 3, contrast: "sin /s/–con /s/", target: "bata", distractor: "basta", options: ["bata", "basta"] },
  { id: "mp-22", level: 3, contrast: "sin /s/–con /s/", target: "cota", distractor: "costa", options: ["cota", "costa"] },

  { id: "mp-23", level: 4, contrast: "/p/–/b/", target: "pelo", distractor: "velo", options: ["pelo", "velo"], sentence: "Veo el pelo." },
  { id: "mp-24", level: 4, contrast: "/f/–/b/", target: "foca", distractor: "boca", options: ["foca", "boca"], sentence: "La foca nada." },
  { id: "mp-25", level: 4, contrast: "/t/–/k/", target: "tapa", distractor: "capa", options: ["tapa", "capa"], sentence: "Busca la tapa." },
  { id: "mp-26", level: 4, contrast: "/t/–/k/", target: "toro", distractor: "coro", options: ["toro", "coro"], sentence: "El toro corre." },
  { id: "mp-27", level: 4, contrast: "/k/–/g/", target: "gasa", distractor: "casa", options: ["gasa", "casa"], sentence: "Necesito una gasa." },
  { id: "mp-28", level: 4, contrast: "/t/–/k/", target: "bota", distractor: "boca", options: ["bota", "boca"], sentence: "Me pongo la bota." },
  { id: "mp-29", level: 4, contrast: "/d/–/r/", target: "codo", distractor: "coro", options: ["codo", "coro"], sentence: "Me duele el codo." },
  { id: "mp-30", level: 4, contrast: "/p/–/t/", target: "mapa", distractor: "mata", options: ["mapa", "mata"], sentence: "Mira el mapa." },

  { id: "mp-31", level: 5, contrast: "/m/–/p/", target: "mesa", distractor: "pesa", options: ["mesa", "pesa", "casa", "taza"], sentence: "Deja el libro sobre la mesa." },
  { id: "mp-32", level: 5, contrast: "/r/–/n/", target: "pera", distractor: "pena", options: ["pera", "pena", "manzana", "pasa"], sentence: "La pera está madura." },
  { id: "mp-33", level: 5, contrast: "/s/–/t/", target: "saco", distractor: "taco", options: ["saco", "taco", "bota", "capa"], sentence: "Me pongo el saco." },
  { id: "mp-34", level: 5, contrast: "/l/–/p/", target: "lata", distractor: "pata", options: ["lata", "pata", "taza", "carta"], sentence: "Abre la lata." },
  { id: "mp-35", level: 5, contrast: "/n/–/r/", target: "cuna", distractor: "cura", options: ["cuna", "cura", "cama", "casa"], sentence: "El bebé duerme en la cuna." },
  { id: "mp-36", level: 5, contrast: "/o/–/a/", target: "copa", distractor: "capa", options: ["copa", "capa", "taza", "bota"], sentence: "Levanta la copa." },
  { id: "mp-37", level: 5, contrast: "/a/–/i/", target: "pato", distractor: "pito", options: ["pato", "pito", "foca", "barco"], sentence: "El pato nada en el lago." },
  { id: "mp-38", level: 5, contrast: "/e/–/a/", target: "pelo", distractor: "palo", options: ["pelo", "palo", "rama", "velo"], sentence: "Tiene el pelo largo." }
];

const targetNames = {
  "blue-circle": "círculo azul",
  "red-square": "cuadrado rojo",
  "yellow-triangle": "triángulo amarillo",
  dog: "perro",
  car: "coche",
  phone: "teléfono",
  fish: "pez",
  bird: "pájaro",
  motorcycle: "motocicleta",
  clock: "reloj",
  boat: "barco",
  door: "puerta",
  cat: "gato",
  duck: "pato",
  house: "casa",
  cup: "taza",
  photo: "foto",
  table: "mesa",
  strawberry: "fresa",
  ball: "pelota",
  boot: "bota"
};

const identificationTargets = stimulusVisuals("identificationTargets");

const identificationTasks = [
  // Nivel 1: una palabra y tres alternativas claramente distintas.
  { id: "id-1-dog", level: 1, answer: ["dog"], options: ["dog", "car", "phone"] },
  { id: "id-1-car", level: 1, answer: ["car"], options: ["dog", "car", "phone"] },
  { id: "id-1-phone", level: 1, answer: ["phone"], options: ["dog", "car", "phone"] },
  { id: "id-1-fish", level: 1, answer: ["fish"], options: ["fish", "clock", "door"] },
  { id: "id-1-bird", level: 1, answer: ["bird"], options: ["bird", "boat", "house"] },
  { id: "id-1-clock", level: 1, answer: ["clock"], options: ["clock", "cat", "motorcycle"] },

  // Nivel 2: una palabra, cuatro alternativas y distractores fonológicamente próximos.
  { id: "id-2-cat", level: 2, answer: ["cat"], options: ["cat", "duck", "dog", "bird"] },
  { id: "id-2-duck", level: 2, answer: ["duck"], options: ["cat", "duck", "dog", "bird"] },
  { id: "id-2-house", level: 2, answer: ["house"], options: ["house", "cup", "door", "clock"] },
  { id: "id-2-cup", level: 2, answer: ["cup"], options: ["house", "cup", "door", "clock"] },
  { id: "id-2-motorcycle", level: 2, answer: ["motorcycle"], options: ["motorcycle", "photo", "car", "boat"] },
  { id: "id-2-photo", level: 2, answer: ["photo"], options: ["motorcycle", "photo", "car", "boat"] },
  { id: "id-2-table", level: 2, answer: ["table"], options: ["table", "strawberry", "house", "cup"] },
  { id: "id-2-strawberry", level: 2, answer: ["strawberry"], options: ["table", "strawberry", "house", "cup"] },
  { id: "id-2-ball", level: 2, answer: ["ball"], options: ["ball", "boot", "photo", "cup"] },
  { id: "id-2-boot", level: 2, answer: ["boot"], options: ["ball", "boot", "photo", "cup"] },

  // Niveles 3 a 5: secuencias cada vez más largas dentro de un conjunto cerrado.
  { id: "id-3-dog-car", level: 3, answer: ["dog", "car"], options: ["dog", "car", "phone", "clock"] },
  { id: "id-3-car-phone", level: 3, answer: ["car", "phone"], options: ["dog", "car", "phone", "clock"] },
  { id: "id-3-fish-bird", level: 3, answer: ["fish", "bird"], options: ["fish", "bird", "boat", "door"] },
  { id: "id-3-clock-door", level: 3, answer: ["clock", "door"], options: ["clock", "door", "phone", "house"] },
  { id: "id-3-cat-duck", level: 3, answer: ["cat", "duck"], options: ["cat", "duck", "dog", "bird"] },
  { id: "id-3-motorcycle-photo", level: 3, answer: ["motorcycle", "photo"], options: ["motorcycle", "photo", "car", "boat"] },
  { id: "id-4-dog-car-phone", level: 4, answer: ["dog", "car", "phone"], options: ["dog", "car", "phone", "clock", "door"] },
  { id: "id-4-fish-bird-boat", level: 4, answer: ["fish", "bird", "boat"], options: ["fish", "bird", "boat", "dog", "car"] },
  { id: "id-4-clock-door-phone", level: 4, answer: ["clock", "door", "phone"], options: ["clock", "door", "phone", "house", "cup"] },
  { id: "id-4-cat-duck-dog", level: 4, answer: ["cat", "duck", "dog"], options: ["cat", "duck", "dog", "bird", "fish"] },
  { id: "id-4-house-cup-table", level: 4, answer: ["house", "cup", "table"], options: ["house", "cup", "table", "strawberry", "door"] },
  { id: "id-4-motorcycle-photo-car", level: 4, answer: ["motorcycle", "photo", "car"], options: ["motorcycle", "photo", "car", "boat", "clock"] },
  { id: "id-5-dog-car-phone-clock", level: 5, answer: ["dog", "car", "phone", "clock"], options: ["dog", "car", "phone", "clock", "door", "house"] },
  { id: "id-5-fish-bird-boat-door", level: 5, answer: ["fish", "bird", "boat", "door"], options: ["fish", "bird", "boat", "door", "dog", "car"] },
  { id: "id-5-cat-duck-house-cup", level: 5, answer: ["cat", "duck", "house", "cup"], options: ["cat", "duck", "house", "cup", "dog", "bird"] },
  { id: "id-5-motorcycle-photo-car-clock", level: 5, answer: ["motorcycle", "photo", "car", "clock"], options: ["motorcycle", "photo", "car", "clock", "boat", "door"] },
  { id: "id-5-table-strawberry-ball-boot", level: 5, answer: ["table", "strawberry", "ball", "boot"], options: ["table", "strawberry", "ball", "boot", "house", "cup"] },
  { id: "id-5-house-table-cup-door", level: 5, answer: ["house", "table", "cup", "door"], options: ["house", "table", "cup", "door", "clock", "phone"] }
];

const comprehensionTargets = {
  // Las formas se dibujan con CSS y no forman parte del banco de estímulos.
  "blue-circle": { className: "shape circle blue", label: "Círculo azul" },
  "red-square": { className: "shape square red", label: "Cuadrado rojo" },
  "yellow-triangle": { className: "shape triangle yellow", label: "Triángulo amarillo" },
  ...stimulusVisuals("comprehensionTargets", { className: "object-target" })
};

const comprehensionTasks = [
  { level: 1, text: "Toca el círculo azul.", answer: ["blue-circle"], options: ["blue-circle", "red-square", "yellow-triangle"] },
  { level: 1, text: "Selecciona el cuadrado rojo.", answer: ["red-square"], options: ["blue-circle", "red-square", "yellow-triangle"] },
  { level: 1, text: "Toca el triángulo amarillo.", answer: ["yellow-triangle"], options: ["blue-circle", "red-square", "yellow-triangle"] },
  { level: 1, text: "Selecciona el perro.", answer: ["dog"], options: ["dog", "fish", "bird"] },
  { level: 1, text: "Toca el coche.", answer: ["car"], options: ["car", "motorcycle", "boat"] },
  { level: 1, text: "Selecciona el reloj.", answer: ["clock"], options: ["clock", "phone", "door"] },
  { level: 2, text: "Selecciona el animal que vive en el agua.", answer: ["fish"], options: ["dog", "fish", "bird"] },
  { level: 2, text: "¿Qué animal puede volar? Selecciónalo.", answer: ["bird"], options: ["dog", "fish", "bird"] },
  { level: 2, text: "Selecciona el vehículo que tiene dos ruedas.", answer: ["motorcycle"], options: ["car", "motorcycle", "boat"] },
  { level: 2, text: "¿Qué objeto sirve para saber la hora? Tócalo.", answer: ["clock"], options: ["clock", "phone", "door"] },
  { level: 2, text: "Selecciona el medio de transporte que navega por el agua.", answer: ["boat"], options: ["car", "motorcycle", "boat"] },
  { level: 2, text: "¿Qué objeto usamos para hablar con alguien que está lejos?", answer: ["phone"], options: ["clock", "phone", "door"] },
  { level: 2, text: "Primero elige el perro y después el coche.", answer: ["dog", "car"], options: ["dog", "car", "phone"] },
  { level: 2, text: "Primero selecciona el coche y después el teléfono.", answer: ["car", "phone"], options: ["dog", "car", "phone"] },
  { level: 2, text: "Primero toca el pez y después el pájaro.", answer: ["fish", "bird"], options: ["dog", "fish", "bird"] },
  { level: 2, text: "Primero toca el reloj y después la puerta.", answer: ["clock", "door"], options: ["clock", "phone", "door"] },
  { level: 2, text: "Selecciona el animal que vive en el agua y después el que vuela.", answer: ["fish", "bird"], options: ["dog", "fish", "bird"] },
  { level: 2, text: "Toca primero el perro y después el vehículo de dos ruedas.", answer: ["dog", "motorcycle"], options: ["dog", "car", "motorcycle", "boat"] },
  { level: 2, text: "Selecciona primero el objeto que indica la hora y después el teléfono.", answer: ["clock", "phone"], options: ["clock", "phone", "door"] },
  { level: 2, text: "Toca primero el barco y después el coche.", answer: ["boat", "car"], options: ["boat", "car", "motorcycle"] },
  { level: 3, text: "Primero toca el círculo azul, después el coche y al final el perro.", answer: ["blue-circle", "car", "dog"], options: ["blue-circle", "red-square", "dog", "car", "phone"] },
  { level: 3, text: "Primero selecciona el teléfono, después el reloj y por último la puerta.", answer: ["phone", "clock", "door"], options: ["phone", "clock", "door", "car", "dog"] },
  { level: 3, text: "Selecciona primero el animal que vive en el agua y después el vehículo de dos ruedas.", answer: ["fish", "motorcycle"], options: ["dog", "fish", "bird", "car", "motorcycle"] },
  { level: 3, text: "Toca primero el animal que vuela, después el barco y al final el cuadrado rojo.", answer: ["bird", "boat", "red-square"], options: ["bird", "fish", "boat", "car", "red-square"] },
  { level: 3, text: "Primero toca el círculo azul, después el animal que vuela y finalmente el coche.", answer: ["blue-circle", "bird", "car"], options: ["blue-circle", "red-square", "bird", "dog", "car"] },
  { level: 3, text: "Selecciona el vehículo que circula por el agua, después el perro y finalmente el reloj.", answer: ["boat", "dog", "clock"], options: ["boat", "motorcycle", "dog", "bird", "clock"] },
  { level: 3, text: "Selecciona primero el teléfono, después el cuadrado rojo y por último la puerta.", answer: ["phone", "red-square", "door"], options: ["phone", "clock", "red-square", "blue-circle", "door"] },
  { level: 3, text: "Toca la motocicleta, después el pez y finalmente el reloj.", answer: ["motorcycle", "fish", "clock"], options: ["motorcycle", "car", "fish", "bird", "clock"] },
  { level: 3, text: "Primero selecciona la puerta, después el círculo azul y al final el pájaro.", answer: ["door", "blue-circle", "bird"], options: ["door", "phone", "blue-circle", "red-square", "bird"] },
  { level: 3, text: "Toca primero el perro, después el barco y finalmente el teléfono.", answer: ["dog", "boat", "phone"], options: ["dog", "bird", "boat", "car", "phone"] },

  { level: 4, text: "Selecciona el animal que vuela, pero antes toca el vehículo que circula por el agua.", answer: ["boat", "bird"], options: ["boat", "car", "motorcycle", "bird", "dog"] },
  { level: 4, text: "Toca el coche después del perro, pero antes selecciona el reloj.", answer: ["dog", "car", "clock"], options: ["dog", "car", "motorcycle", "clock", "phone"] },
  { level: 4, text: "Antes de tocar el cuadrado rojo, selecciona el teléfono; después toca la puerta.", answer: ["phone", "red-square", "door"], options: ["phone", "clock", "red-square", "blue-circle", "door"] },
  { level: 4, text: "Toca el pez después del reloj y, a continuación, selecciona la motocicleta.", answer: ["clock", "fish", "motorcycle"], options: ["clock", "phone", "fish", "bird", "motorcycle"] },
  { level: 4, text: "Antes de tocar el perro, selecciona la motocicleta y después el círculo azul.", answer: ["motorcycle", "blue-circle", "dog"], options: ["motorcycle", "car", "blue-circle", "red-square", "dog"] },
  { level: 4, text: "Selecciona el pez; después toca la puerta y, al final, el teléfono.", answer: ["fish", "door", "phone"], options: ["fish", "bird", "door", "clock", "phone"] },
  { level: 4, text: "Toca el barco después del cuadrado rojo, pero antes selecciona el pájaro.", answer: ["red-square", "boat", "bird"], options: ["red-square", "blue-circle", "boat", "car", "bird"] },
  { level: 4, text: "Después de seleccionar el coche, toca el triángulo amarillo y luego el teléfono.", answer: ["car", "yellow-triangle", "phone"], options: ["car", "motorcycle", "yellow-triangle", "blue-circle", "phone"] },

  { level: 5, text: "Toca el perro después del coche, pero antes selecciona el animal que vive en el agua.", answer: ["car", "dog", "fish"], options: ["car", "motorcycle", "dog", "bird", "fish", "boat"] },
  { level: 5, text: "Selecciona primero el vehículo que tiene dos ruedas; después toca el animal que no vuela y finalmente el objeto que indica la hora.", answer: ["motorcycle", "dog", "clock"], options: ["motorcycle", "car", "dog", "bird", "clock", "phone"] },
  { level: 5, text: "Antes de tocar el reloj, selecciona el barco, después el pájaro y luego el coche.", answer: ["boat", "bird", "car", "clock"], options: ["boat", "motorcycle", "bird", "dog", "car", "clock"] },
  { level: 5, text: "Toca el perro antes del teléfono; después selecciona el cuadrado rojo y termina con la puerta.", answer: ["dog", "phone", "red-square", "door"], options: ["dog", "bird", "phone", "clock", "red-square", "door"] },
  { level: 5, text: "Después del reloj toca la motocicleta; a continuación selecciona el pez y finalmente el círculo azul.", answer: ["clock", "motorcycle", "fish", "blue-circle"], options: ["clock", "phone", "motorcycle", "car", "fish", "blue-circle"] },
  { level: 5, text: "Selecciona el teléfono, después la puerta, luego el coche y finalmente el animal que vuela.", answer: ["phone", "door", "car", "bird"], options: ["phone", "door", "clock", "car", "dog", "bird"] },
  { level: 5, text: "Antes de tocar el reloj, selecciona el triángulo amarillo, después el barco y luego el perro.", answer: ["yellow-triangle", "boat", "dog", "clock"], options: ["yellow-triangle", "red-square", "boat", "car", "dog", "clock"] },
  { level: 5, text: "Toca primero el animal que vive en el agua, después el círculo azul, luego la motocicleta y al final el teléfono.", answer: ["fish", "blue-circle", "motorcycle", "phone"], options: ["fish", "bird", "blue-circle", "red-square", "motorcycle", "phone"] }
];

const everydaySoundFiles = {
  dog: { src: stimulusAudio("dog"), duration: 1800 },
  car: { src: stimulusAudio("car"), duration: 1800 },
  phone: { src: stimulusAudio("phone"), duration: 4200 },
  bell: { src: stimulusAudio("bell"), duration: 4200 },
  water: { src: stimulusAudio("water"), duration: 4200 },
  rain: { src: stimulusAudio("rain"), duration: 4200 },
  applause: { src: stimulusAudio("applause"), duration: 4200 },
  birds: { src: stimulusAudio("birds"), duration: 4200 },
  clock: { src: stimulusAudio("clock"), duration: 4200 },
  ambulance: { src: stimulusAudio("ambulance"), duration: 4200 },
  door: { src: stimulusAudio("door"), duration: 3200 },
  motorcycle: { src: stimulusAudio("motorcycle"), duration: 3200 }
};

const auditoryMemorySoundVisuals = stimulusVisuals("auditoryMemorySoundVisuals");

const auditoryMemoryWordVisuals = stimulusVisuals("auditoryMemoryWordVisuals");

// Cada ejercicio de instrucciones conserva por separado la solución y los distractores.
const auditoryMemoryInstructionTasks = [
  { id: "mi-1a", level: 1, answer: ["perro", "reloj"], options: ["perro", "reloj", "coche"] },
  { id: "mi-1b", level: 1, answer: ["casa", "pelota"], options: ["casa", "pelota", "libro"] },
  { id: "mi-1c", level: 1, answer: ["barco", "flor"], options: ["barco", "flor", "gato"] },
  { id: "mi-2a", level: 2, answer: ["llave", "gato", "pan"], options: ["llave", "gato", "pan", "taza"] },
  { id: "mi-2b", level: 2, answer: ["coche", "luna", "pez"], options: ["coche", "luna", "pez", "puerta"] },
  { id: "mi-2c", level: 2, answer: ["libro", "pato", "mesa"], options: ["libro", "pato", "mesa", "moto"] },
  { id: "mi-3a", level: 3, answer: ["flor", "casa", "perro", "reloj"], options: ["flor", "casa", "perro", "reloj", "barco"] },
  { id: "mi-3b", level: 3, answer: ["pez", "pelota", "puerta", "gato"], options: ["pez", "pelota", "puerta", "gato", "pan"] },
  { id: "mi-3c", level: 3, answer: ["taza", "moto", "llave", "luna"], options: ["taza", "moto", "llave", "luna", "libro"] },
  { id: "mi-4a", level: 4, answer: ["barco", "mesa", "pato", "coche", "flor"], options: ["barco", "mesa", "pato", "coche", "flor", "reloj"] },
  { id: "mi-4b", level: 4, answer: ["pan", "puerta", "perro", "libro", "pez"], options: ["pan", "puerta", "perro", "libro", "pez", "casa"] },
  { id: "mi-4c", level: 4, answer: ["gato", "luna", "llave", "pelota", "taza"], options: ["gato", "luna", "llave", "pelota", "taza", "moto"] },
  { id: "mi-5a", level: 5, answer: ["casa", "reloj", "barco", "perro", "flor", "llave"], options: ["casa", "reloj", "barco", "perro", "flor", "llave", "pato", "mesa"] },
  { id: "mi-5b", level: 5, answer: ["pez", "coche", "libro", "gato", "puerta", "pan"], options: ["pez", "coche", "libro", "gato", "puerta", "pan", "luna", "taza"] },
  { id: "mi-5c", level: 5, answer: ["moto", "pelota", "mesa", "pato", "taza", "luna"], options: ["moto", "pelota", "mesa", "pato", "taza", "luna", "casa", "reloj"] }
];

const auditoryMemoryModeLabels = {
  sounds: "Sonidos cotidianos",
  words: "Palabras",
  numbers: "Números",
  instructions: "Instrucciones"
};

const positiveFeedback = "Correcto. Esta respuesta refleja la habilidad auditiva trabajada.";
const retryFeedback = "Inténtalo de nuevo. Vuelve a escuchar el estímulo con atención.";

let currentGame = "deteccion";
let currentAnswer = null;
let currentPlayable = null;
let currentSequence = [];
let audioContext = null;
let masterGain = null;
let volumeLevel = 0.7;
let identificationShowText = true;
let playbackTimers = [];
let audioAttempt = 0;
let pendingListeningCard = null;
let audioTest = null;
let playbackWaitCancels = [];
let activeSources = [];
let advanceTimer = null;
let renderVersion = 0;
let hasPlayedStimulus = false;
let isStimulusPlaying = false;
let answerLocked = false;
let currentPositiveFeedback = positiveFeedback;
let currentRetryFeedback = retryFeedback;
let currentTaskLevel = null;
const exerciseLevels = { identificacion: 1, comprension: 1 };
const minimalPairState = {
  level: 1,
  contrast: "all",
  correct: 0,
  attempts: 0,
  lastExerciseId: null,
  currentExerciseId: null,
  showText: false
};
const auditoryMemoryState = {
  mode: "sounds",
  level: 1,
  progression: "fixed",
  numberOrder: "direct",
  pause: 700,
  correct: 0,
  attempts: 0,
  streak: 0,
  showText: false,
  lastExerciseId: null,
  lastSignature: null,
  currentExercise: null
};
const lingState = {
  mode: "identify",
  optionCount: 6,
  voice: "low",
  correct: 0,
  attempts: 0,
  lastSound: null
};
const memoryGameState = {
  mode: "image-word",
  level: 1,
  speakOnFlip: true,
  cards: [],
  flipped: [],
  moves: 0,
  pairsFound: 0,
  locked: false,
  flipBackTimer: null,
  speechToken: 0
};
const noiseSettings = { level: "off", type: "babble" };
// Nivel de referencia (RMS) de los estímulos; el ruido se ajusta respecto a él según la relación señal/ruido.
const STIMULUS_REFERENCE_RMS = 0.12;
const NOISE_LEAD_MS = 600;
const noiseBufferCache = {};
const lingBufferCache = {};
let activeNoise = null;
const lastSelections = {};
const soundCache = {};
let preloadContext;
let preloadRunning = false;
let audioResume;
let voiceForAttempt;

const islandPanel = document.querySelector("#island-panel");
const rehabDetail = document.querySelector("#rehab-detail");
const gameKicker = document.querySelector("#game-kicker");
const gameTitle = document.querySelector("#game-title");
const advanceDelay = document.querySelector("#advance-delay");
const memoryExposure = document.querySelector("#memory-exposure");
const continuation = document.querySelector("#round-continuation");
const nextExercise = document.querySelector("#next-exercise");
const hideMemoryCards = document.querySelector("#hide-memory-cards");
const retryMemoryVoice = document.querySelector("#retry-memory-voice");
const voiceSelect = document.querySelector("#spanish-voice");
const speechRate = document.querySelector("#speech-rate");
let spanishVoices = [];
retryMemoryVoice.addEventListener("click", playListeningCard);
document.querySelector("#test-sound").addEventListener("click", () => testSessionAudio("sound"));
document.querySelector("#test-voice").addEventListener("click", () => testSessionAudio("voice"));
document.querySelector("#retry-assets").addEventListener("click", preloadAudio);
window.speechSynthesis?.addEventListener("voiceschanged", refreshVoices);
voiceSelect.addEventListener("focus", refreshVoices);
for (const control of [voiceSelect, speechRate]) {
  control.addEventListener("change", () => {
    document.querySelector("#voice-ready").textContent = "Voz sin comprobar";
  });
}
refreshVoices();
let pendingMemoryCards = [];

advanceDelay.addEventListener("change", scheduleAdvance);
memoryExposure.addEventListener("change", scheduleMemoryHide);
nextExercise.addEventListener("click", advanceRound);
hideMemoryCards.addEventListener("click", concealMemoryCards);

function updateContinuation() {
  nextExercise.hidden = !answerLocked || advanceDelay.value !== "manual";
  hideMemoryCards.hidden = !pendingMemoryCards.length || memoryExposure.value !== "manual";
  retryMemoryVoice.hidden = !pendingListeningCard?.failed;
  continuation.hidden = nextExercise.hidden && hideMemoryCards.hidden && retryMemoryVoice.hidden;
}
const gameInstruction = document.querySelector("#game-instruction");
const gameStage = document.querySelector("#game-stage");
const gameActions = document.querySelector("#game-actions");
const feedback = document.querySelector("#feedback");
const playbackStatus = document.querySelector("#playback-status");
const exerciseVolume = document.querySelector("#exercise-volume");
const resetGameButton = document.querySelector("#reset-game");
const gameDescription = document.querySelector("#game-description");
const noiseLevelSelect = document.querySelector("#noise-level");
const noiseTypeSelect = document.querySelector("#noise-type");
const noiseStatus = document.querySelector("#noise-status");

document.querySelectorAll(".island").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".island").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    const copy = islandCopy[button.dataset.island];
    islandPanel.innerHTML = `
      <p class="panel-kicker">${copy.kicker}</p>
      <h3>${copy.title}</h3>
      <p>${copy.text}</p>
      <h4>Direcciones</h4>
      <ul>${copy.addresses.map((address) => `<li>${address}</li>`).join("")}</ul>
      <p class="island-contact-primary"><strong>Móvil del Servicio de Logopedia:</strong> <a href="tel:+34${copy.mobile.replaceAll(" ", "")}">${copy.mobile}</a></p>
      ${copy.fixedPhones.map((phone) => `<p><strong>${phone.label}:</strong> <a href="tel:+34${phone.number.replaceAll(" ", "")}">${phone.number}</a></p>`).join("")}
      <p><strong>Correo:</strong> <a href="mailto:${copy.email}">${copy.email}</a></p>
    `;
  });
});

exerciseVolume.addEventListener("input", () => {
  volumeLevel = Number(exerciseVolume.value) / 100;
  if (masterGain && audioContext) masterGain.gain.setTargetAtTime(volumeLevel, audioContext.currentTime, 0.02);
});

// Formulario de cita desactivado temporalmente: si no existe, no se enlazan sus eventos.
const contactForm = document.querySelector(".contact-form");
contactForm?.addEventListener("submit", (event) => {
  let firstInvalid = null;
  contactForm.querySelectorAll("[required]").forEach((field) => {
    const error = document.querySelector(`#${field.id}-error`);
    let message = "";
    if (!field.checked && field.type === "checkbox") message = "Debes aceptar la información de privacidad para enviar la solicitud.";
    else if (!field.value.trim()) message = "Completa este campo.";
    if (field.id === "contacto-dato" && field.value.trim()) {
      const value = field.value.trim();
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      const validPhone = (value.match(/\d/g) || []).length >= 6;
      if (!validEmail && !validPhone) message = "Escribe un correo válido o un teléfono con al menos seis cifras.";
    }
    if (error) error.textContent = message;
    field.setAttribute("aria-invalid", String(Boolean(message)));
    if (message && !firstInvalid) firstInvalid = field;
  });
  if (firstInvalid) {
    event.preventDefault();
    firstInvalid.focus();
  }
});

contactForm?.addEventListener("input", (event) => {
  const field = event.target;
  const error = field.id && document.querySelector(`#${field.id}-error`);
  if (error) error.textContent = "";
  if (field.id) field.removeAttribute("aria-invalid");
});
contactForm?.addEventListener("change", (event) => {
  const field = event.target;
  const error = field.id && document.querySelector(`#${field.id}-error`);
  if (error) error.textContent = "";
  if (field.id) field.removeAttribute("aria-invalid");
});

document.querySelectorAll(".phase").forEach((button) => {
  button.addEventListener("click", () => {
    setGame(button.dataset.game);
    gameTitle.focus({ preventScroll: true });
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelector("#juegos").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  });
});

document.querySelectorAll(".game-tab").forEach((button) => {
  button.addEventListener("click", () => setGame(button.dataset.game));
});

noiseLevelSelect.addEventListener("change", () => {
  if (isStimulusPlaying || pendingListeningCard?.playing) interruptAudio();
  noiseSettings.level = noiseLevelSelect.value;
  stopBackgroundNoise(true);
  updateNoiseStatus();
});

noiseTypeSelect.addEventListener("change", () => {
  if (isStimulusPlaying || pendingListeningCard?.playing) interruptAudio();
  noiseSettings.type = noiseTypeSelect.value;
  stopBackgroundNoise(true);
  updateNoiseStatus();
});

resetGameButton.addEventListener("click", () => {
  if (currentGame === "pares-minimos") {
    resetMinimalPairSession();
    return;
  }
  if (currentGame === "memoria-auditiva") {
    resetAuditoryMemorySession();
    return;
  }
  if (currentGame === "ling") {
    lingState.correct = 0;
    lingState.attempts = 0;
    lingState.lastSound = null;
  }
  renderGame();
});

function setGame(game) {
  currentGame = game;
  document.querySelectorAll(".phase, .game-tab").forEach((item) => {
    const isActive = item.dataset.game === game;
    item.classList.toggle("active", isActive);
    item.setAttribute("aria-pressed", String(isActive));
  });
  const copy = rehabCopy[game];
  if (copy.group === "erber") {
    rehabDetail.innerHTML = `<h3>${copy.title}</h3><p>${copy.text}</p>`;
  }
  gameKicker.textContent = copy.group === "erber" ? `Erber · ${copy.title}` : `Otros juegos · ${copy.title}`;
  gameTitle.textContent = copy.gameTitle;
  gameDescription.textContent = copy.text;
  gameInstruction.textContent = copy.instruction;
  const resetLabel = ["pares-minimos", "memoria-auditiva", "ling"].includes(game)
    ? "Reiniciar juego y marcador"
    : game === "memory"
      ? "Nueva partida"
      : "Reiniciar ejercicio";
  resetGameButton.setAttribute("aria-label", resetLabel);
  resetGameButton.title = resetLabel;
  renderGame();
}

function renderGame() {
  pendingListeningCard = null;
  const active = document.activeElement;
  const restoreFocus = gameActions.contains(active) || gameStage.contains(active);
  renderVersion += 1;
  clearAdvanceTimer();
  stopPlayback();
  currentPlayable = null;
  currentSequence = [];
  hasPlayedStimulus = false;
  isStimulusPlaying = false;
  playbackStatus.textContent = "Audio detenido";
  answerLocked = false;
  currentPositiveFeedback = positiveFeedback;
  currentRetryFeedback = retryFeedback;
  currentTaskLevel = null;
  clearMemoryFlipBackTimer();
  document.querySelector("#advance-setting").hidden = currentGame === "memory";
  document.querySelector("#memory-exposure-setting").hidden = currentGame !== "memory";
  updateContinuation();
  setFeedback("");

  const renderers = {
    deteccion: renderDetection,
    discriminacion: renderDiscrimination,
    "pares-minimos": renderMinimalPairs,
    "memoria-auditiva": renderAuditoryMemory,
    identificacion: renderIdentification,
    reconocimiento: renderRecognition,
    comprension: renderComprehension,
    ling: renderLing,
    memory: renderMemoryGame
  };
  renderers[currentGame]();
  updateGameControls();
  if (restoreFocus) focusRoundStart();
}

function focusRoundStart() {
  (gameActions.querySelector("[data-play]") || gameStage.querySelector("[data-memory-card]") || gameTitle).focus();
}

function renderDetection() {
  const stimulus = pickDifferent(["sound", "quiet"], lastSelections.deteccion);
  lastSelections.deteccion = stimulus;
  currentAnswer = stimulus;
  currentPlayable = stimulus === "sound" ? playDetectionTone : () => 850;
  gameStage.innerHTML = stagePrompt(
    "¿Hay sonido o silencio?",
    "Pulsa reproducir. El texto indica si hay sonido o silencio.",
    "Escucha atenta"
  );
  gameStage.insertAdjacentHTML("beforeend", `<p class="stimulus-status" id="stimulus-status">Cuando reproduzcas, verás el estado aquí.</p>`);
  renderAnswerActions([
    { value: "sound", label: "Hay sonido" },
    { value: "quiet", label: "Silencio" }
  ]);
}

function renderDiscrimination() {
  const pairs = [
    { key: "high-same", answer: "same", trait: "Altura: agudo / grave", tones: [{ frequency: 880 }, { frequency: 880 }] },
    { key: "high-low", answer: "different", trait: "Altura: agudo / grave", tones: [{ frequency: 880 }, { frequency: 260 }] },
    { key: "long-same", answer: "same", trait: "Duración: largo / corto", tones: [{ duration: 0.65 }, { duration: 0.65 }] },
    { key: "long-short", answer: "different", trait: "Duración: largo / corto", tones: [{ duration: 0.7 }, { duration: 0.18 }] },
    { key: "loud-same", answer: "same", trait: "Intensidad: fuerte / suave", tones: [{ volume: 0.25 }, { volume: 0.25 }] },
    { key: "loud-soft", answer: "different", trait: "Intensidad: fuerte / suave", tones: [{ volume: 0.28 }, { volume: 0.06 }] }
  ];
  const pair = pickDifferent(pairs, lastSelections.discriminacion, (item) => item.key);
  lastSelections.discriminacion = pair.key;
  currentAnswer = pair.answer;
  currentPlayable = () => playTonePair(pair.tones);
  gameStage.innerHTML = stagePrompt("Compara dos estímulos", `Contraste trabajado: ${pair.trait}.`, "1.º sonido · pausa · 2.º sonido");
  renderAnswerActions([
    { value: "same", label: "Iguales" },
    { value: "different", label: "Diferentes" }
  ]);
}

function renderIdentification() {
  const level = exerciseLevels.identificacion;
  const availableTasks = identificationTasks.filter((task) => task.level === level);
  const task = pickDifferent(availableTasks, lastSelections.identificacion, (item) => item.id);
  lastSelections.identificacion = task.id;
  currentAnswer = task.answer;
  currentTaskLevel = task.level;
  const spokenSequence = task.answer.map((value) => identificationTargets[value].label).join(". ");
  currentPlayable = () => speak(spokenSequence);
  currentPositiveFeedback = task.answer.length === 1
    ? `Correcto. Has identificado ${targetNames[task.answer[0]]}.`
    : "Correcto. Has identificado la secuencia completa en el orden adecuado.";
  currentRetryFeedback = task.answer.length === 1
    ? "Esa palabra no coincide. Vuelve a escuchar y compara las opciones del conjunto cerrado."
    : "La secuencia no coincide o no está en el orden escuchado. Reproduce el estímulo e inténtalo otra vez.";
  gameStage.innerHTML = `
    <div class="closed-set" role="group" aria-label="Conjunto cerrado de opciones conocidas">
      ${shuffle(task.options).map((value) => identificationTarget(value)).join("")}
    </div>
  `;
  gameActions.innerHTML = `
    ${exerciseLevelControl("identificacion", level)}
    ${playButton(task.answer.length === 1 ? "Reproducir palabra" : "Reproducir secuencia")}
    <button type="button" data-toggle-identification-text aria-pressed="${identificationShowText}">${identificationShowText ? "Ocultar palabras" : "Mostrar palabras"}</button>
    <button type="button" data-clear-sequence>Limpiar selección</button>
    <span class="sequence-status" id="sequence-status" aria-live="polite" aria-atomic="true">${sequenceStatus()}</span>
  `;
}

function renderRecognition() {
  const sounds = Object.keys(soundNames);
  currentAnswer = pickDifferent(sounds, lastSelections.reconocimiento);
  lastSelections.reconocimiento = currentAnswer;
  const optionCount = recognitionOptionCounts[currentAnswer] || 3;
  const distractors = shuffle(sounds.filter((sound) => sound !== currentAnswer)).slice(0, optionCount - 1);
  const options = shuffle([currentAnswer, ...distractors]);
  const level = optionCount <= 3 ? "inicial" : optionCount <= 4 ? "intermedio" : "avanzado";
  currentPlayable = (playbackVersion) => playEverydaySound(currentAnswer, playbackVersion);
  currentPositiveFeedback = `Correcto. Has reconocido ${soundNames[currentAnswer].toLowerCase()}.`;
  currentRetryFeedback = "Esa opción no coincide con el estímulo. Vuelve a escucharlo y compara las alternativas.";
  gameStage.innerHTML = stagePrompt(
    "¿Qué has escuchado?",
    `Escucha sin pista previa y elige entre ${optionCount} alternativas.`,
    `Nivel ${level}`
  );
  renderAnswerActions(options.map((sound) => ({ value: sound, label: soundNames[sound] })));
}

function renderMinimalPairs() {
  let levelExercises = minimalPairExercises.filter((exercise) => exercise.level === minimalPairState.level);
  const availableContrasts = [...new Set(levelExercises.map((exercise) => exercise.contrast))].sort();
  if (minimalPairState.contrast !== "all" && !availableContrasts.includes(minimalPairState.contrast)) {
    minimalPairState.contrast = "all";
  }

  if (minimalPairState.contrast !== "all") {
    levelExercises = levelExercises.filter((exercise) => exercise.contrast === minimalPairState.contrast);
  }

  const exercise = pickDifferent(levelExercises, minimalPairState.lastExerciseId, (item) => item.id);
  minimalPairState.lastExerciseId = exercise.id;
  minimalPairState.currentExerciseId = exercise.id;
  currentAnswer = exercise.target;
  currentTaskLevel = exercise.level;
  currentPlayable = (playbackVersion) => playMinimalPairStimulus(exercise, playbackVersion);
  currentPositiveFeedback = `Correcto. Has identificado ${exercise.target}.`;
  currentRetryFeedback = "Esa opción no coincide. Escucha de nuevo y compara el contraste fonológico.";

  gameStage.innerHTML = `
    <div class="minimal-pair-stage">
      <div class="minimal-pair-meta" role="group" aria-label="Datos del ejercicio">
        <span>Nivel ${exercise.level}</span>
        <span>Contraste ${exercise.contrast}</span>
      </div>
      <div class="minimal-pair-options" role="group" aria-label="Alternativas visuales">
        ${shuffle(exercise.options).map((word) => minimalPairTarget(word)).join("")}
      </div>
    </div>
  `;
  gameActions.innerHTML = `
    ${minimalPairLevelControl()}
    ${minimalPairContrastControl(availableContrasts)}
    ${playButton(exercise.sentence ? "Escuchar frase" : "Escuchar palabra")}
    <button type="button" data-toggle-pair-text aria-pressed="${minimalPairState.showText}">${minimalPairState.showText ? "Ocultar apoyo textual" : "Activar apoyo textual"}</button>
    <span class="minimal-pair-score" id="minimal-pair-score" aria-live="polite" aria-atomic="true">${minimalPairScoreText()}</span>
  `;
}

function minimalPairTarget(word) {
  const visual = minimalPairVisuals[word];
  if (!visual) {
    return "";
  }
  return `
    <button type="button" class="minimal-pair-target" data-answer="${word}" aria-label="${visual.label}">
      <span class="minimal-pair-symbol" aria-hidden="true">${stimulusMedia(visual)}</span>
      <strong class="minimal-pair-label"${minimalPairState.showText ? "" : " hidden"}>${visual.label}</strong>
    </button>
  `;
}

function minimalPairLevelControl() {
  return `
    <label class="level-control">
      Nivel
      <select data-minimal-pair-level aria-label="Seleccionar nivel de pares mínimos">
        ${[1, 2, 3, 4, 5].map((level) => `<option value="${level}"${level === minimalPairState.level ? " selected" : ""}>${level}</option>`).join("")}
      </select>
    </label>
  `;
}

function minimalPairContrastControl(contrasts) {
  return `
    <label class="level-control">
      Contraste
      <select data-minimal-pair-contrast aria-label="Seleccionar contraste fonológico">
        <option value="all">Todos</option>
        ${contrasts.map((contrast) => `<option value="${contrast}"${contrast === minimalPairState.contrast ? " selected" : ""}>${contrast}</option>`).join("")}
      </select>
    </label>
  `;
}

function renderAuditoryMemory() {
  const exercise = createAuditoryMemoryExercise();
  auditoryMemoryState.currentExercise = exercise;
  currentAnswer = exercise.answer;
  currentTaskLevel = auditoryMemoryState.level;
  currentPlayable = (playbackVersion) => playAuditoryMemoryExercise(exercise, playbackVersion);
  currentPositiveFeedback = "Correcto. Has recordado toda la secuencia en el orden adecuado.";
  currentRetryFeedback = "La secuencia no coincide. Puedes revisar tu selección y volver a escucharla; la solución no se mostrará.";

  gameStage.innerHTML = `
    <div class="auditory-memory-stage">
      <div class="auditory-memory-meta" role="group" aria-label="Configuración del ejercicio">
        <span>Nivel ${auditoryMemoryState.level}</span>
        <span>${auditoryMemoryModeLabels[auditoryMemoryState.mode]}</span>
        ${auditoryMemoryState.mode === "numbers" ? `<span>Orden ${auditoryMemoryState.numberOrder === "direct" ? "directo" : "inverso"}</span>` : ""}
        <span>${exercise.answer.length} elementos</span>
      </div>
      <p class="auditory-memory-prompt">Escucha la secuencia completa. Las respuestas se activarán cuando termine.</p>
      <div class="auditory-memory-options" role="group" aria-label="Alternativas para reconstruir la secuencia">
        ${exercise.options.map((value) => auditoryMemoryOption(value, exercise.type)).join("")}
      </div>
      <div class="auditory-memory-selection" aria-live="polite" aria-atomic="true">
        <strong>Tu secuencia</strong>
        <div id="auditory-memory-sequence">${auditoryMemorySelectionMarkup(exercise)}</div>
      </div>
    </div>
  `;

  gameActions.innerHTML = `
    ${auditoryMemoryModeControl()}
    ${auditoryMemoryLevelControl()}
    ${auditoryMemoryProgressionControl()}
    ${auditoryMemoryState.mode === "numbers" ? auditoryMemoryNumberOrderControl() : ""}
    ${auditoryMemoryPauseControl()}
    ${playButton("Escuchar secuencia")}
    <button type="button" data-memory-delete aria-label="Borrar último elemento seleccionado">Borrar último</button>
    <button type="button" data-memory-confirm>Confirmar secuencia</button>
    <button type="button" data-toggle-memory-text aria-pressed="${auditoryMemoryState.showText}">${auditoryMemoryState.showText ? "Ocultar apoyo textual" : "Activar apoyo textual"}</button>
    <span class="auditory-memory-score" id="auditory-memory-score" aria-live="polite">${auditoryMemoryScoreText()}</span>
  `;
}

function createAuditoryMemoryExercise() {
  const length = auditoryMemoryState.level + 1;
  if (auditoryMemoryState.mode === "sounds") {
    const keys = Object.keys(auditoryMemorySoundVisuals).filter((key) => everydaySoundFiles[key]);
    const sequence = createDifferentSequence(keys, length);
    return {
      type: "sounds",
      audio: sequence,
      answer: sequence,
      options: createMemoryOptions(sequence, keys, Math.min(keys.length, length + 2))
    };
  }

  if (auditoryMemoryState.mode === "words") {
    const keys = Object.keys(auditoryMemoryWordVisuals);
    const sequence = createDifferentSequence(keys, length);
    return {
      type: "words",
      audio: sequence,
      answer: sequence,
      options: createMemoryOptions(sequence, keys, Math.min(keys.length, length + 2))
    };
  }

  if (auditoryMemoryState.mode === "numbers") {
    const sequence = createDifferentNumberSequence(length);
    const answer = auditoryMemoryState.numberOrder === "reverse" ? [...sequence].reverse() : sequence;
    return {
      type: "numbers",
      audio: sequence,
      answer,
      options: shuffle(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"])
    };
  }

  const tasks = auditoryMemoryInstructionTasks.filter((task) => task.level === auditoryMemoryState.level);
  const task = pickDifferent(tasks, auditoryMemoryState.lastExerciseId, (item) => item.id);
  auditoryMemoryState.lastExerciseId = task.id;
  auditoryMemoryState.lastSignature = task.answer.join("|");
  return {
    type: "instructions",
    id: task.id,
    audio: task.answer,
    answer: [...task.answer],
    options: shuffle(task.options),
    spokenInstruction: buildAuditoryMemoryInstruction(task.answer)
  };
}

function createDifferentSequence(pool, length) {
  let sequence;
  let signature;
  let attempts = 0;
  do {
    sequence = shuffle(pool).slice(0, length);
    signature = sequence.join("|");
    attempts += 1;
  } while (signature === auditoryMemoryState.lastSignature && attempts < 8);
  auditoryMemoryState.lastSignature = signature;
  return sequence;
}

function createDifferentNumberSequence(length) {
  let sequence;
  let signature;
  let attempts = 0;
  do {
    sequence = Array.from({ length }, () => String(Math.floor(Math.random() * 10)));
    signature = sequence.join("|");
    attempts += 1;
  } while (signature === auditoryMemoryState.lastSignature && attempts < 8);
  auditoryMemoryState.lastSignature = signature;
  return sequence;
}

function createMemoryOptions(sequence, pool, count) {
  const uniqueSequence = [...new Set(sequence)];
  const distractors = shuffle(pool.filter((item) => !uniqueSequence.includes(item)));
  return shuffle([...uniqueSequence, ...distractors.slice(0, Math.max(0, count - uniqueSequence.length))]);
}

function buildAuditoryMemoryInstruction(sequence) {
  const labels = sequence.map((key) => auditoryMemoryWordVisuals[key].label.toLowerCase());
  const last = labels.pop();
  const orderedList = labels.length ? `${labels.join(", ")} y finalmente ${last}` : last;
  return `Cuando termine de hablar, recuerda y reproduce este recorrido: ${orderedList}.`;
}

function auditoryMemoryOption(value, type) {
  const visual = auditoryMemoryVisual(value, type);
  const alwaysShowLabel = type === "numbers";
  return `
    <button type="button" class="auditory-memory-option" data-memory-answer="${value}" aria-label="${visual.label}">
      <span class="auditory-memory-symbol" aria-hidden="true">${stimulusMedia(visual)}</span>
      <strong class="auditory-memory-label"${auditoryMemoryState.showText || alwaysShowLabel ? "" : " hidden"}>${visual.label}</strong>
    </button>
  `;
}

function auditoryMemoryVisual(value, type) {
  if (type === "sounds") {
    return auditoryMemorySoundVisuals[value];
  }
  if (type === "numbers") {
    return { label: value, symbol: value };
  }
  return auditoryMemoryWordVisuals[value];
}

function auditoryMemorySelectionMarkup(exercise = auditoryMemoryState.currentExercise) {
  if (!currentSequence.length || !exercise) {
    return '<span class="auditory-memory-empty">Ningún elemento seleccionado</span>';
  }
  return currentSequence.map((value, index) => {
    const visual = auditoryMemoryVisual(value, exercise.type);
    return `<span class="auditory-memory-chip"><span class="auditory-memory-chip-symbol" aria-hidden="true">${stimulusMedia(visual)}</span><span class="sr-only">${index + 1}: ${visual.label}</span></span>`;
  }).join('<span class="auditory-memory-arrow" aria-hidden="true">→</span>');
}

function auditoryMemoryModeControl() {
  return `
    <label class="level-control">Modalidad
      <select data-memory-mode aria-label="Seleccionar modalidad de memoria auditiva">
        ${Object.entries(auditoryMemoryModeLabels).map(([value, label]) => `<option value="${value}"${value === auditoryMemoryState.mode ? " selected" : ""}>${label}</option>`).join("")}
      </select>
    </label>
  `;
}

function auditoryMemoryLevelControl() {
  return `
    <label class="level-control">Nivel
      <select data-memory-level aria-label="Seleccionar nivel de memoria auditiva">
        ${[1, 2, 3, 4, 5].map((level) => `<option value="${level}"${level === auditoryMemoryState.level ? " selected" : ""}>${level}</option>`).join("")}
      </select>
    </label>
  `;
}

function auditoryMemoryProgressionControl() {
  return `
    <label class="level-control">Progresión
      <select data-memory-progression aria-label="Seleccionar tipo de progresión">
        <option value="fixed"${auditoryMemoryState.progression === "fixed" ? " selected" : ""}>Nivel fijo</option>
        <option value="automatic"${auditoryMemoryState.progression === "automatic" ? " selected" : ""}>Automática: 3 aciertos</option>
      </select>
    </label>
  `;
}

function auditoryMemoryNumberOrderControl() {
  return `
    <label class="level-control">Orden
      <select data-memory-number-order aria-label="Seleccionar orden de recuerdo de los números">
        <option value="direct"${auditoryMemoryState.numberOrder === "direct" ? " selected" : ""}>Directo</option>
        <option value="reverse"${auditoryMemoryState.numberOrder === "reverse" ? " selected" : ""}>Inverso</option>
      </select>
    </label>
  `;
}

function auditoryMemoryPauseControl() {
  return `
    <label class="level-control">Ritmo
      <select data-memory-pause aria-label="Seleccionar pausa entre elementos">
        <option value="400"${auditoryMemoryState.pause === 400 ? " selected" : ""}>Rápido · 0,4 s</option>
        <option value="700"${auditoryMemoryState.pause === 700 ? " selected" : ""}>Normal · 0,7 s</option>
        <option value="1100"${auditoryMemoryState.pause === 1100 ? " selected" : ""}>Lento · 1,1 s</option>
      </select>
    </label>
  `;
}

function renderComprehension() {
  const level = exerciseLevels.comprension;
  const availableTasks = comprehensionTasks.filter((task) => task.level === level);
  const task = pickDifferent(availableTasks, lastSelections.comprension, (item) => item.text);
  lastSelections.comprension = task.text;
  currentAnswer = task.answer;
  currentTaskLevel = task.level;
  currentPlayable = () => speak(task.text);
  currentPositiveFeedback = task.answer.length === 1
    ? `Correcto. Has seleccionado ${targetNames[task.answer[0]]}.`
    : "Correcto. Has seguido la instrucción en el orden adecuado.";
  currentRetryFeedback = task.answer.length === 1
    ? "La opción no responde a la pregunta o instrucción. Escúchala otra vez y vuelve a intentarlo."
    : "La secuencia no está en el orden indicado. Escucha de nuevo antes de repetirla.";
  gameStage.innerHTML = `
    <div class="comprehension-board" role="group" aria-label="Opciones para seguir la instrucción oral">
      ${shuffle(task.options).map((value) => comprehensionTarget(value)).join("")}
    </div>
    <p class="instruction-transcript" id="instruction-transcript" hidden>${task.text}</p>
  `;
  gameActions.innerHTML = `
    ${exerciseLevelControl("comprension", level)}
    ${playButton("Escuchar instrucción")}
    <button type="button" data-toggle-transcript aria-expanded="false" aria-controls="instruction-transcript">Mostrar instrucción escrita</button>
    <button type="button" data-clear-sequence>Limpiar selección</button>
    <span class="sequence-status" id="sequence-status" aria-live="polite" aria-atomic="true">${sequenceStatus()}</span>
  `;
}

function comprehensionTarget(value) {
  const target = comprehensionTargets[value];
  if (!target) {
    return "";
  }
  const content = target.symbol
    ? `<span class="target-symbol" aria-hidden="true">${stimulusMedia(target)}</span><strong>${target.label}</strong>`
    : "";
  return `<button type="button" class="comprehension-target ${target.className}" data-sequence-answer="${value}" aria-label="${target.label}">${content}</button>`;
}

function identificationTarget(value) {
  const target = identificationTargets[value];
  if (!target) {
    return "";
  }
  return `
    <button type="button" class="identification-target" data-sequence-answer="${value}" aria-label="${target.label}">
      <span class="target-symbol" aria-hidden="true">${stimulusMedia(target)}</span>
      <strong class="identification-label"${identificationShowText ? "" : " hidden"}>${target.label}</strong>
    </button>
  `;
}

function exerciseLevelControl(game, selectedLevel) {
  return `
    <label class="level-control">
      Nivel
      <select data-exercise-level="${game}" aria-label="Seleccionar nivel de dificultad">
        ${[1, 2, 3, 4, 5].map((level) => `<option value="${level}"${level === selectedLevel ? " selected" : ""}>${level}</option>`).join("")}
      </select>
    </label>
  `;
}

function stagePrompt(title, text, badge) {
  return `
    <div class="stage-symbol prompt">
      <small>${badge}</small>
      <strong>${title}</strong>
      <span>${text}</span>
    </div>
  `;
}

function playButton(label = "Reproducir") {
  return `<button type="button" data-play aria-label="${label}">${label}</button>`;
}

function renderAnswerActions(options) {
  gameActions.innerHTML = `
    ${playButton()}
    ${options.map((option) => `<button type="button" data-answer="${option.value}">${option.label}</button>`).join("")}
  `;
}

gameActions.addEventListener("click", (event) => {
  const play = event.target.closest("[data-play]");
  const answer = event.target.closest("[data-answer]");
  const clear = event.target.closest("[data-clear-sequence]");
  const transcriptToggle = event.target.closest("[data-toggle-transcript]");
  const pairTextToggle = event.target.closest("[data-toggle-pair-text]");
  const memoryTextToggle = event.target.closest("[data-toggle-memory-text]");
  const identificationTextToggle = event.target.closest("[data-toggle-identification-text]");
  const memoryDelete = event.target.closest("[data-memory-delete]");
  const memoryConfirm = event.target.closest("[data-memory-confirm]");
  const memoryGameNew = event.target.closest("[data-memory-game-new]");
  const memoryGameSpeak = event.target.closest("[data-memory-game-speak]");
  if (memoryGameNew) {
    renderGame();
  } else if (memoryGameSpeak) {
    memoryGameState.speakOnFlip = !memoryGameState.speakOnFlip;
    memoryGameSpeak.setAttribute("aria-pressed", String(memoryGameState.speakOnFlip));
    memoryGameSpeak.textContent = memoryGameState.speakOnFlip ? "Voz al girar: activada" : "Voz al girar: desactivada";
  } else if (memoryTextToggle) {
    toggleAuditoryMemoryText(memoryTextToggle);
  } else if (identificationTextToggle) {
    identificationShowText = !identificationShowText;
    gameStage.querySelectorAll(".identification-label").forEach((label) => { label.hidden = !identificationShowText; });
    identificationTextToggle.setAttribute("aria-pressed", String(identificationShowText));
    identificationTextToggle.textContent = identificationShowText ? "Ocultar palabras" : "Mostrar palabras";
  } else if (memoryDelete && canAnswer()) {
    currentSequence.pop();
    updateAuditoryMemorySelection();
    setFeedback("");
  } else if (memoryConfirm && canAnswer()) {
    confirmAuditoryMemoryAnswer();
  } else if (pairTextToggle) {
    toggleMinimalPairText(pairTextToggle);
  } else if (transcriptToggle) {
    toggleInstructionTranscript(transcriptToggle);
  } else if (answer && canAnswer()) {
    checkAnswer(answer.dataset.answer);
  } else if (clear && canAnswer()) {
    currentSequence = [];
    updateSequenceStatus();
    setFeedback("");
  } else if (play) {
    playCurrentStimulus(play);
  }
});

gameActions.addEventListener("change", (event) => {
  const lingMode = event.target.closest("[data-ling-mode]");
  const lingOptions = event.target.closest("[data-ling-options]");
  const lingVoice = event.target.closest("[data-ling-voice]");
  const memoryGameMode = event.target.closest("[data-memory-game-mode]");
  const memoryGameLevel = event.target.closest("[data-memory-game-level]");
  if (lingMode || lingOptions || lingVoice) {
    if (lingMode) lingState.mode = lingMode.value;
    if (lingOptions) lingState.optionCount = Number(lingOptions.value);
    if (lingVoice) lingState.voice = lingVoice.value;
    lingState.lastSound = null;
    renderGame();
    return;
  }
  if (memoryGameMode || memoryGameLevel) {
    if (memoryGameMode) memoryGameState.mode = memoryGameMode.value;
    if (memoryGameLevel) memoryGameState.level = Number(memoryGameLevel.value);
    renderGame();
    return;
  }
  const memoryMode = event.target.closest("[data-memory-mode]");
  const memoryLevel = event.target.closest("[data-memory-level]");
  const memoryProgression = event.target.closest("[data-memory-progression]");
  const memoryNumberOrder = event.target.closest("[data-memory-number-order]");
  const memoryPause = event.target.closest("[data-memory-pause]");
  if (memoryMode) {
    auditoryMemoryState.mode = memoryMode.value;
    resetAuditoryMemoryExerciseHistory(true);
    renderGame();
    return;
  }
  if (memoryLevel) {
    auditoryMemoryState.level = Number(memoryLevel.value);
    resetAuditoryMemoryExerciseHistory(true);
    renderGame();
    return;
  }
  if (memoryProgression) {
    auditoryMemoryState.progression = memoryProgression.value;
    auditoryMemoryState.streak = 0;
    renderGame();
    return;
  }
  if (memoryNumberOrder) {
    auditoryMemoryState.numberOrder = memoryNumberOrder.value;
    resetAuditoryMemoryExerciseHistory(true);
    renderGame();
    return;
  }
  if (memoryPause) {
    auditoryMemoryState.pause = Number(memoryPause.value);
    renderGame();
    return;
  }
  const minimalPairLevel = event.target.closest("[data-minimal-pair-level]");
  const minimalPairContrast = event.target.closest("[data-minimal-pair-contrast]");
  if (minimalPairLevel) {
    minimalPairState.level = Number(minimalPairLevel.value);
    minimalPairState.contrast = "all";
    minimalPairState.lastExerciseId = null;
    renderGame();
    return;
  }
  if (minimalPairContrast) {
    minimalPairState.contrast = minimalPairContrast.value;
    minimalPairState.lastExerciseId = null;
    renderGame();
    return;
  }
  const levelControl = event.target.closest("[data-exercise-level]");
  if (!levelControl) {
    return;
  }
  const game = levelControl.dataset.exerciseLevel;
  exerciseLevels[game] = Number(levelControl.value);
  renderGame();
});

gameStage.addEventListener("click", (event) => {
  const memoryCard = event.target.closest("[data-memory-card]");
  if (memoryCard && currentGame === "memory") {
    flipMemoryCard(Number(memoryCard.dataset.memoryCard));
    return;
  }
  const memoryAnswer = event.target.closest("[data-memory-answer]");
  if (memoryAnswer && currentGame === "memoria-auditiva" && canAnswer()) {
    if (currentSequence.length < currentAnswer.length) {
      currentSequence.push(memoryAnswer.dataset.memoryAnswer);
      updateAuditoryMemorySelection();
      setFeedback("");
    }
    return;
  }
  const answer = event.target.closest("[data-answer]");
  if (answer && ["pares-minimos", "ling"].includes(currentGame) && canAnswer()) {
    checkAnswer(answer.dataset.answer);
    return;
  }

  const target = event.target.closest("[data-sequence-answer]");
  if (!target || !["identificacion", "comprension"].includes(currentGame) || !canAnswer()) {
    return;
  }
  currentSequence.push(target.dataset.sequenceAnswer);
  updateSequenceStatus();
  if (currentSequence.length === currentAnswer.length) {
    checkSequenceAnswer();
  }
});

function playCurrentStimulus(button) {
  if (!currentPlayable || button.disabled || answerLocked) {
    return;
  }
  const renderStamp = renderVersion;
  stopPlayback();
  const attempt = audioAttempt;
  const current = () => attempt === audioAttempt && renderStamp === renderVersion;
  voiceForAttempt = selectVoiceForAttempt();
  hasPlayedStimulus = false;
  isStimulusPlaying = true;
  playbackStatus.textContent = "Reproduciendo audio";
  const detectionStatus = document.querySelector("#stimulus-status");
  if (detectionStatus && currentGame === "deteccion") detectionStatus.textContent = currentAnswer === "sound" ? "🔊 Hay sonido" : "⏸ No hay sonido";
  updateGameControls();
  setFeedback("Reproduciendo estímulo...");

  const playable = currentPlayable;
  // Con ruido activo, el ruido empieza un poco antes para que el estímulo quede dentro de él.
  const playWithConditions = async () => {
    await prepareAudio();
    if (!current()) return null;
    if (isNoiseEnabled()) {
      const noiseStarted = await startBackgroundNoise();
      if (!current()) {
        return null;
      }
      if (!noiseStarted) throw new Error("No se pudo preparar el ruido de fondo configurado.");
      if (noiseStarted) {
        const leadCompleted = await waitDuringPlayback(NOISE_LEAD_MS, renderStamp);
        if (!leadCompleted) {
          return null;
        }
      }
    }
    return playable(renderStamp);
  };

  playWithConditions()
    .then((duration) => {
      if (!current()) {
        return;
      }
      if (!Number.isFinite(duration) || duration < 0) {
        throw new Error("El audio no se completó.");
      }

      const context = audioContext;
      const end = context.currentTime + duration / 1000;
      function complete() {
        if (!current()) {
          return;
        }
        if (context.state !== "running") {
          interruptAudio();
          return;
        }
        const remaining = end - context.currentTime;
        if (remaining > 0) {
          playbackTimers.push(window.setTimeout(complete, Math.max(10, remaining * 1000)));
          return;
        }
        stopBackgroundNoise();
        hasPlayedStimulus = true;
        isStimulusPlaying = false;
        playbackStatus.textContent = "Audio detenido. Puedes repetirlo.";
        updateGameControls();
        if (feedback.textContent === "Reproduciendo estímulo...") {
          setFeedback("Ahora selecciona tu respuesta.");
        }
      }
      playbackTimers.push(window.setTimeout(complete, duration));
    })
    .catch((error) => {
      if (!current()) {
        return;
      }
      stopPlayback();
      isStimulusPlaying = false;
      playbackStatus.textContent = "No se pudo reproducir el audio. Puedes intentarlo de nuevo.";
      updateGameControls();
      // M-06: un fallo de carga se comunica; el estímulo no se cambia por otro.
      setFeedback(error instanceof AudioLoadError
        ? "No se ha podido cargar el sonido de este ejercicio y no se ha sustituido por otro. Vuelve a intentarlo o recarga la página."
        : `${error.message || "No se ha podido reproducir el estímulo."} Vuelve a pulsar Reproducir.`, "retry");
    });
}

function checkAnswer(answer) {
  if (!canAnswer()) {
    return;
  }
  const isCorrect = answer === currentAnswer;
  if (currentGame === "pares-minimos") {
    minimalPairState.attempts += 1;
    if (isCorrect) {
      minimalPairState.correct += 1;
    }
    updateMinimalPairScore();
  }
  if (currentGame === "ling") {
    lingState.attempts += 1;
    if (isCorrect) {
      lingState.correct += 1;
    }
    updateLingScore();
  }
  setFeedback(isCorrect ? currentPositiveFeedback : currentRetryFeedback, isCorrect ? "ok" : "retry");
  if (isCorrect) {
    lockAnswerAndScheduleNext();
  }
}

function checkSequenceAnswer() {
  if (!canAnswer()) {
    return;
  }
  const isCorrect = currentAnswer.every((answer, index) => answer === currentSequence[index]);
  setFeedback(isCorrect ? currentPositiveFeedback : currentRetryFeedback, isCorrect ? "ok" : "retry");
  if (isCorrect) {
    lockAnswerAndScheduleNext();
  } else {
    currentSequence = [];
    updateSequenceStatus();
  }
}

function confirmAuditoryMemoryAnswer() {
  if (!canAnswer() || currentSequence.length !== currentAnswer.length) {
    return;
  }

  auditoryMemoryState.attempts += 1;
  const isCorrect = currentAnswer.every((answer, index) => answer === currentSequence[index]);
  if (isCorrect) {
    auditoryMemoryState.correct += 1;
    auditoryMemoryState.streak += 1;
    let levelMessage = "";
    if (auditoryMemoryState.progression === "automatic" && auditoryMemoryState.streak >= 3 && auditoryMemoryState.level < 5) {
      auditoryMemoryState.level += 1;
      auditoryMemoryState.streak = 0;
      auditoryMemoryState.lastExerciseId = null;
      auditoryMemoryState.lastSignature = null;
      levelMessage = ` Avanzas al nivel ${auditoryMemoryState.level}.`;
    }
    setFeedback(`${currentPositiveFeedback}${levelMessage}`, "ok");
    updateAuditoryMemoryScore();
    lockAnswerAndScheduleNext();
    return;
  }

  auditoryMemoryState.streak = 0;
  setFeedback(currentRetryFeedback, "retry");
  updateAuditoryMemoryScore();
  updateGameControls();
}

function canAnswer() {
  return hasPlayedStimulus && !isStimulusPlaying && !answerLocked;
}

function updateGameControls() {
  const responsesDisabled = !canAnswer();
  gameStage.querySelectorAll("[data-answer], [data-sequence-answer], [data-memory-answer]").forEach((button) => {
    button.disabled = responsesDisabled;
  });
  gameActions.querySelectorAll("[data-answer], [data-clear-sequence]").forEach((button) => {
    button.disabled = responsesDisabled;
  });
  gameActions.querySelectorAll("[data-play]").forEach((button) => {
    button.disabled = isStimulusPlaying || answerLocked;
  });
  updateAuditoryMemoryControls();
}

function updateAuditoryMemoryControls() {
  if (currentGame !== "memoria-auditiva") {
    return;
  }
  const interactionDisabled = !canAnswer();
  const sequenceIsFull = currentSequence.length >= currentAnswer.length;
  gameStage.querySelectorAll("[data-memory-answer]").forEach((button) => {
    button.disabled = interactionDisabled || sequenceIsFull;
  });
  const deleteButton = gameActions.querySelector("[data-memory-delete]");
  const confirmButton = gameActions.querySelector("[data-memory-confirm]");
  if (deleteButton) {
    deleteButton.disabled = interactionDisabled || currentSequence.length === 0;
  }
  if (confirmButton) {
    confirmButton.disabled = interactionDisabled || currentSequence.length !== currentAnswer.length;
  }
}

function lockAnswerAndScheduleNext() {
  if (answerLocked) return;
  const active = document.activeElement;
  const moveFocus = gameActions.contains(active) || gameStage.contains(active);
  answerLocked = true;
  advanceExerciseLevel();
  scheduleAdvance();
  if (moveFocus) {
    (nextExercise.hidden ? gameTitle : nextExercise).focus();
  }
  updateGameControls();
}

function advanceRound() {
  if (!answerLocked) return;
  const active = document.activeElement;
  const restoreFocus = continuation.contains(active) || active === gameTitle;
  renderGame();
  if (restoreFocus) focusRoundStart();
}

function scheduleAdvance() {
  clearAdvanceTimer();
  updateContinuation();
  if (!answerLocked || advanceDelay.value === "manual") return;

  const renderStamp = renderVersion;
  advanceTimer = window.setTimeout(() => {
    advanceTimer = null;
    if (renderStamp === renderVersion) {
      advanceRound();
    }
  }, Number(advanceDelay.value));
}

function advanceExerciseLevel() {
  if (!(currentGame in exerciseLevels)) {
    return;
  }
  exerciseLevels[currentGame] = Math.min(5, exerciseLevels[currentGame] + 1);
}

function toggleInstructionTranscript(button) {
  const transcript = document.querySelector("#instruction-transcript");
  if (!transcript) {
    return;
  }
  const willShow = transcript.hidden;
  transcript.hidden = !willShow;
  button.setAttribute("aria-expanded", String(willShow));
  button.textContent = willShow ? "Ocultar instrucción escrita" : "Mostrar instrucción escrita";
}

function toggleMinimalPairText(button) {
  minimalPairState.showText = !minimalPairState.showText;
  gameStage.querySelectorAll(".minimal-pair-label").forEach((label) => {
    label.hidden = !minimalPairState.showText;
  });
  button.setAttribute("aria-pressed", String(minimalPairState.showText));
  button.textContent = minimalPairState.showText ? "Ocultar apoyo textual" : "Activar apoyo textual";
}

function minimalPairScoreText() {
  return `Aciertos: ${minimalPairState.correct} · Intentos: ${minimalPairState.attempts}`;
}

function updateMinimalPairScore() {
  const score = document.querySelector("#minimal-pair-score");
  if (score) {
    score.textContent = minimalPairScoreText();
  }
}

function resetMinimalPairSession() {
  minimalPairState.level = 1;
  minimalPairState.contrast = "all";
  minimalPairState.correct = 0;
  minimalPairState.attempts = 0;
  minimalPairState.lastExerciseId = null;
  minimalPairState.currentExerciseId = null;
  minimalPairState.showText = false;
  renderGame();
}

function toggleAuditoryMemoryText(button) {
  auditoryMemoryState.showText = !auditoryMemoryState.showText;
  const alwaysVisible = auditoryMemoryState.currentExercise?.type === "numbers";
  gameStage.querySelectorAll(".auditory-memory-label").forEach((label) => {
    label.hidden = !auditoryMemoryState.showText && !alwaysVisible;
  });
  button.setAttribute("aria-pressed", String(auditoryMemoryState.showText));
  button.textContent = auditoryMemoryState.showText ? "Ocultar apoyo textual" : "Activar apoyo textual";
}

function auditoryMemoryScoreText() {
  const mode = auditoryMemoryModeLabels[auditoryMemoryState.mode];
  const progress = auditoryMemoryState.progression === "automatic"
    ? `${auditoryMemoryState.streak}/3 para subir`
    : `racha ${auditoryMemoryState.streak}`;
  return `Aciertos: ${auditoryMemoryState.correct} · Intentos: ${auditoryMemoryState.attempts} · ${progress} · Nivel ${auditoryMemoryState.level} · ${mode}`;
}

function updateAuditoryMemoryScore() {
  const score = document.querySelector("#auditory-memory-score");
  if (score) {
    score.textContent = auditoryMemoryScoreText();
  }
}

function updateAuditoryMemorySelection() {
  const selection = document.querySelector("#auditory-memory-sequence");
  if (selection) {
    selection.innerHTML = auditoryMemorySelectionMarkup();
  }
  updateAuditoryMemoryControls();
}

function resetAuditoryMemoryExerciseHistory(resetStreak = false) {
  auditoryMemoryState.lastExerciseId = null;
  auditoryMemoryState.lastSignature = null;
  auditoryMemoryState.currentExercise = null;
  if (resetStreak) {
    auditoryMemoryState.streak = 0;
  }
}

function resetAuditoryMemorySession() {
  auditoryMemoryState.level = 1;
  auditoryMemoryState.correct = 0;
  auditoryMemoryState.attempts = 0;
  auditoryMemoryState.streak = 0;
  auditoryMemoryState.showText = false;
  resetAuditoryMemoryExerciseHistory();
  renderGame();
}

function clearAdvanceTimer() {
  if (advanceTimer !== null) {
    window.clearTimeout(advanceTimer);
    advanceTimer = null;
  }
}

function sequenceStatus() {
  const selection = currentSequence.length
    ? `Selección: ${currentSequence.map((item) => targetNames[item]).join(" → ")}`
    : "Selección: ninguna";
  return currentTaskLevel ? `Nivel ${currentTaskLevel} · ${selection}` : selection;
}

function updateSequenceStatus() {
  const status = document.querySelector("#sequence-status");
  if (status) {
    status.textContent = sequenceStatus();
  }
}

function setFeedback(message, state = "") {
  feedback.textContent = message;
  feedback.className = `feedback ${state}`.trim();
}

function stopPlayback() {
  audioAttempt += 1;
  voiceForAttempt = undefined;
  if (audioTest) {
    audioTest.textContent = "Prueba interrumpida. Puedes repetirla.";
    audioTest = null;
  }
  playbackTimers.forEach((timer) => window.clearTimeout(timer));
  playbackTimers = [];
  const pendingWaits = [...playbackWaitCancels];
  playbackWaitCancels = [];
  pendingWaits.forEach((cancel) => cancel());
  activeSources.forEach((source) => {
    try {
      source.stop();
    } catch (error) {
      // La fuente puede haber terminado de forma natural.
    }
  });
  activeSources = [];
  stopBackgroundNoise(true);
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

function ensureAudio() {
  if (!audioContext || audioContext.state === "closed") {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = audioContext.createGain();
    masterGain.gain.value = volumeLevel;
    masterGain.connect(audioContext.destination);
    const context = audioContext;
    context.addEventListener("statechange", () => {
      if (context !== audioContext) return;
      if (context.state === "running") {
        document.querySelector("#sound-ready").textContent = "Audio activado. Puedes comprobar la salida.";
      } else {
        interruptAudio();
      }
    });
  }
  return audioContext;
}

async function prepareAudio() {
  const context = ensureAudio();
  if (context.state === "running") return context;
  if (audioResume?.context === context) return audioResume.promise;
  const promise = resumeAudioContext(context);
  audioResume = { context, promise };
  try {
    return await promise;
  } finally {
    if (audioResume?.promise === promise) audioResume = undefined;
  }
}

async function resumeAudioContext(context) {
  document.querySelector("#sound-ready").textContent = "Activando audio…";
  let timeout;
  try {
    await Promise.race([
      context.resume(),
      new Promise((_, reject) => {
        timeout = window.setTimeout(() => reject(new Error("El navegador no pudo iniciar el sonido a tiempo.")), 3000);
      })
    ]);
    if (context.state !== "running") throw new Error("El sonido sigue suspendido o interrumpido.");
    return context;
  } catch (error) {
    document.querySelector("#sound-ready").textContent = "Activación de audio pendiente. Puedes reintentar.";
    throw error;
  } finally {
    window.clearTimeout(timeout);
  }
}

function interruptAudio() {
  const status = document.querySelector("#sound-ready");
  if (audioContext?.state !== "running") {
    status.textContent = "Activación de audio pendiente. Puedes reintentar.";
  }
  if (!isStimulusPlaying && !pendingListeningCard?.playing && !audioTest) return;
  const activityInterrupted = isStimulusPlaying || pendingListeningCard?.playing;
  stopPlayback();
  if (!activityInterrupted) return;
  if (pendingListeningCard) {
    pendingListeningCard.playing = false;
    pendingListeningCard.failed = true;
    updateContinuation();
  }
  isStimulusPlaying = false;
  hasPlayedStimulus = false;
  playbackStatus.textContent = "Reproducción interrumpida";
  setFeedback("El audio se interrumpió. Repite el estímulo.", "retry");
  updateGameControls();
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) interruptAudio();
});

document.addEventListener("click", event => {
  if (!event.isTrusted || !event.target.closest('.nav-cta, .game-tab, .phase')) return;
  prepareAudio().catch(() => {
    // La siguiente acción voluntaria puede volver a solicitar la activación.
  });
});

function tone({ frequency = 520, start, duration = 0.35, type = "sine", volume = 0.18 }) {
  const context = ensureAudio();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
  oscillator.connect(gain);
  gain.connect(masterGain);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.03);
  trackSource(oscillator);
}

function noise({ start, duration = 0.8, frequency = 1500, filterType = "bandpass", volume = 0.16 }) {
  const context = ensureAudio();
  const buffer = context.createBuffer(1, context.sampleRate * duration, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let index = 0; index < data.length; index += 1) {
    data[index] = Math.random() * 2 - 1;
  }
  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const gain = context.createGain();
  source.buffer = buffer;
  filter.type = filterType;
  filter.frequency.value = frequency;
  gain.gain.setValueAtTime(0.001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);
  source.start(start);
  source.stop(start + duration + 0.02);
  trackSource(source);
}

function trackSource(source) {
  activeSources.push(source);
  source.onended = () => {
    activeSources = activeSources.filter((item) => item !== source);
  };
}

function playDetectionTone() {
  const now = ensureAudio().currentTime;
  tone({ frequency: 620, start: now, duration: 0.55, volume: 0.22 });
  return 850;
}

function playTonePair(tones) {
  const now = ensureAudio().currentTime;
  tones.forEach((settings, index) => {
    tone({ frequency: 520, duration: 0.35, volume: 0.18, ...settings, start: now + index * 0.95 });
  });
  return 2200;
}

async function playAuditoryMemoryExercise(exercise, playbackVersion) {
  if (exercise.type === "instructions") {
    return speak(exercise.spokenInstruction);
  }

  for (let index = 0; index < exercise.audio.length; index += 1) {
    if (playbackVersion !== renderVersion || !isStimulusPlaying) {
      return null;
    }

    const item = exercise.audio[index];
    if (exercise.type === "sounds") {
      const duration = await playEverydaySound(item, playbackVersion);
      if (!Number.isFinite(duration)) {
        return null;
      }
      const soundCompleted = await waitDuringPlayback(duration, playbackVersion);
      if (!soundCompleted) {
        return null;
      }
    } else {
      const spokenText = exercise.type === "numbers" ? item : auditoryMemoryWordVisuals[item].label;
      const speechResult = await speak(spokenText);
      if (speechResult === null || playbackVersion !== renderVersion) {
        return null;
      }
    }

    if (index < exercise.audio.length - 1) {
      const pauseCompleted = await waitDuringPlayback(auditoryMemoryState.pause, playbackVersion);
      if (!pauseCompleted) {
        return null;
      }
    }
  }
  return 0;
}

function waitDuringPlayback(duration, playbackVersion) {
  return new Promise((resolve) => {
    let settled = false;
    let timer = null;

    const finish = (completed) => {
      if (settled) {
        return;
      }
      settled = true;
      if (timer !== null) {
        window.clearTimeout(timer);
        playbackTimers = playbackTimers.filter((item) => item !== timer);
      }
      playbackWaitCancels = playbackWaitCancels.filter((cancel) => cancel !== cancelWait);
      resolve(completed);
    };

    const cancelWait = () => finish(false);
    timer = window.setTimeout(() => {
      finish(playbackVersion === renderVersion && isStimulusPlaying);
    }, duration);
    playbackTimers.push(timer);
    playbackWaitCancels.push(cancelWait);
  });
}

async function playMinimalPairStimulus(exercise, playbackVersion) {
  const spokenText = exercise.sentence || exercise.target;
  if (!exercise.audioSrc) {
    return speak(spokenText);
  }

  // M-06: si la grabación falla, no se sustituye por la voz sintética; se informa del error.
  return playLocalStimulus(
    exercise.audioSrc,
    exercise.audioDuration || 8000,
    playbackVersion
  );
}

// M-06: los sonidos cotidianos se reproducen siempre desde los archivos locales de `sounds/`,
// con o sin conexión a internet. Si un archivo falla, se informa del error y no se sustituye
// por otro estímulo distinto.
function playEverydaySound(sound, playbackVersion) {
  const effect = everydaySoundFiles[sound];
  if (!effect) {
    return Promise.reject(new AudioLoadError(`No hay archivo de audio para «${sound}».`));
  }
  return playLocalStimulus(effect.src, effect.duration, playbackVersion);
}

async function playLocalStimulus(src, maximumDuration, playbackVersion) {
  try {
    return await playLocalAudioBuffer(src, maximumDuration, playbackVersion);
  } catch (error) {
    // Si la persona ya ha cambiado de ejercicio o ha detenido el audio, el fallo no se muestra.
    if (playbackVersion !== renderVersion || !isStimulusPlaying) {
      return null;
    }
    throw error;
  }
}

async function playLocalAudioBuffer(src, maximumDuration, playbackVersion) {
  const attempt = audioAttempt;
  const context = ensureAudio();
  const buffer = await loadLocalSound(src, preloadContext || context);
  if (attempt !== audioAttempt || playbackVersion !== renderVersion || !isStimulusPlaying) {
    return null;
  }

  const source = context.createBufferSource();
  const gain = context.createGain();
  source.buffer = buffer;
  gain.gain.value = 0.9;
  source.connect(gain);
  gain.connect(masterGain);
  const playbackDuration = Math.min(buffer.duration * 1000, maximumDuration);
  source.start();
  source.stop(context.currentTime + playbackDuration / 1000);
  trackSource(source);
  return Math.ceil(playbackDuration);
}

// Error de carga o decodificación de un archivo de audio local (M-06).
class AudioLoadError extends Error {
  constructor(message) {
    super(message);
    this.name = "AudioLoadError";
  }
}

function loadLocalSound(src, context) {
  if (!soundCache[src]) {
    soundCache[src] = new Promise((resolve, reject) => {
      const request = new XMLHttpRequest();
      request.open("GET", src);
      request.responseType = "arraybuffer";
      request.timeout = 6000;
      request.addEventListener("load", () => {
        const successfulStatus = request.status === 0 || (request.status >= 200 && request.status < 300);
        if (!successfulStatus || !request.response) {
          reject(new AudioLoadError(`No se pudo cargar ${src}`));
          return;
        }
        context.decodeAudioData(request.response).then(resolve, () => reject(new AudioLoadError(`No se pudo decodificar ${src}`)));
      }, { once: true });
      request.addEventListener("error", () => reject(new AudioLoadError(`No se pudo cargar ${src}`)), { once: true });
      request.addEventListener("timeout", () => reject(new AudioLoadError(`Se agotó el tiempo de carga de ${src}`)), { once: true });
      request.send();
    }).catch((error) => {
      delete soundCache[src];
      throw error;
    });
  }
  return soundCache[src];
}

async function preloadAudio() {
  if (preloadRunning) return;
  const status = document.querySelector("#asset-ready");
  const retry = document.querySelector("#retry-assets");
  const started = performance.now();
  const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  if (!Offline) {
    status.textContent = "Los sonidos se prepararán al iniciar el ejercicio.";
    return;
  }
  try {
    preloadContext ||= new Offline(1, 1, 44100);
  } catch {
    status.textContent = "Los sonidos se prepararán al iniciar el ejercicio.";
    return;
  }
  const keys = ["car", "dog", "bell", "phone", "motorcycle", "door", "birds", "applause", "water", "rain", "ambulance", "clock"];
  preloadRunning = true;
  retry.hidden = true;
  status.dataset.ready = "pending";
  status.textContent = "Preparando recursos de audio…";
  const files = keys.map(key => everydaySoundFiles[key].src);
  const jobs = [
    () => getNoiseBuffer("babble", preloadContext),
    ...files.slice(0, 4).map(src => () => loadLocalSound(src, preloadContext)),
    ...["low", "high"].flatMap(voice => Object.keys(lingSounds).map(sound =>
      () => getLingBuffer(sound, voice, preloadContext.sampleRate))),
    ...files.slice(4).map(src => () => loadLocalSound(src, preloadContext)),
    ...["pink", "rain"].map(type => () => getNoiseBuffer(type, preloadContext))
  ];
  let failures = 0;
  async function worker() {
    while (jobs.length) {
      try {
        await jobs.shift()();
      } catch {
        failures++;
      }
      await new Promise(resolve => window.setTimeout(resolve, 0));
    }
  }
  await Promise.all([worker(), worker()]);
  preloadRunning = false;
  retry.hidden = failures === 0;
  status.dataset.ready = String(failures === 0);
  status.dataset.elapsed = String(Math.round(performance.now() - started));
  status.textContent = failures
    ? "Preparación parcial. Los recursos pendientes se reintentarán al usarlos."
    : "Recursos de audio preparados.";
}

function selectVoiceForAttempt() {
  if (!spanishVoices.length) refreshVoices();
  const selected = voiceSelect.value;
  return {
    voice: selected ? spanishVoices.find(voice => voice.voiceURI === selected) : spanishVoices[0],
    selected,
    rate: Math.min(1.2, Math.max(0.5, Number(speechRate.value) || 0.82))
  };
}

function speak(text, preferences = voiceForAttempt ||= selectVoiceForAttempt()) {
  if (!("speechSynthesis" in window)) {
    setFeedback("Este navegador no dispone de voz sintética. Prueba la actividad en Chrome o Edge.", "retry");
    return null;
  }
  const { voice: spanishVoice, selected, rate } = preferences;
  if (selected && (!spanishVoice || !spanishVoices.some(voice => voice.voiceURI === selected))) {
    throw new Error("La voz seleccionada ya no está disponible. Elige otra voz y vuelve a probar.");
  }
  if (spanishVoice && !spanishVoices.some(voice => voice.voiceURI === spanishVoice.voiceURI)) {
    throw new Error("La voz de este intento dejó de estar disponible. Vuelve a probar.");
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  if (spanishVoice) {
    utterance.voice = spanishVoice;
  }
  utterance.lang = spanishVoice?.lang || "es-ES";
  utterance.rate = rate;
  utterance.pitch = 1;
  utterance.volume = volumeLevel;
  return new Promise((resolve, reject) => {
    let finished = false;
    let cancelSpeech = null;
    const safetyDuration = Math.max(5000, text.length * 160 / utterance.rate);
    const safetyTimer = window.setTimeout(() => {
      window.speechSynthesis.cancel();
      fail(new Error("La voz del navegador no ha respondido a tiempo."));
    }, safetyDuration);
    playbackTimers.push(safetyTimer);

    function settle(callback, value) {
      if (finished) {
        return;
      }
      finished = true;
      window.clearTimeout(safetyTimer);
      playbackTimers = playbackTimers.filter((timer) => timer !== safetyTimer);
      playbackWaitCancels = playbackWaitCancels.filter((cancel) => cancel !== cancelSpeech);
      callback(value);
    }

    const finish = (duration) => settle(resolve, duration);
    const fail = (error) => settle(reject, error);

    cancelSpeech = () => finish(null);
    playbackWaitCancels.push(cancelSpeech);
    utterance.addEventListener("end", () => finish(0), { once: true });
    utterance.addEventListener("error", (event) => {
      if (["canceled", "interrupted"].includes(event.error)) {
        finish(null);
        return;
      }
      fail(new Error(`No se pudo reproducir la instrucción: ${event.error}`));
    }, { once: true });
    window.speechSynthesis.speak(utterance);
  });
}

function refreshVoices() {
  const selected = voiceSelect.value;
  const preferred = voice => voice.localService && voice.lang.toLowerCase() === "es-es"
    ? voice.name.match(/\b(Helena|Laura|Pablo)\b/i)?.[0]
    : undefined;
  const priority = voice => Number(Boolean(preferred(voice))) * 4
    + Number(voice.localService) * 2 + Number(voice.lang.toLowerCase() === "es-es");
  spanishVoices = (window.speechSynthesis?.getVoices() || [])
    .filter(voice => /^es(?:-|$)/i.test(voice.lang))
    .sort((a, b) => priority(b) - priority(a));
  voiceSelect.replaceChildren(new Option("Automática · priorizar voz local", ""));
  for (const voice of spanishVoices) {
    const name = preferred(voice);
    const label = name ? `${name} (español de España, local)`
      : `${voice.name} (${voice.lang}, ${voice.localService ? "local" : "puede requerir conexión"})`;
    voiceSelect.add(new Option(label, voice.voiceURI));
  }
  if (selected && !spanishVoices.some(voice => voice.voiceURI === selected)) {
    voiceSelect.add(new Option("Voz seleccionada · no disponible", selected));
  }
  voiceSelect.value = selected;
  const missing = ["Helena", "Laura", "Pablo"].filter(name => !spanishVoices.some(voice => preferred(voice) === name));
  document.querySelector("#voice-catalog").textContent = spanishVoices.length
    ? missing.length ? `Voces en español disponibles. No detectadas: ${missing.join(", ")}.`
      : "Helena, Laura y Pablo disponibles en este dispositivo."
    : "El navegador aún no ofrece voces en español. Helena, Laura y Pablo no se han detectado.";
}

async function testSessionAudio(kind) {
  if (isStimulusPlaying || pendingListeningCard) return;
  stopPlayback();
  const attempt = audioAttempt;
  const status = document.querySelector(`#${kind}-ready`);
  status.textContent = "Comprobando…";
  audioTest = status;
  try {
    if (kind === "voice") {
      refreshVoices();
      if (await speak("Esta es una prueba de voz.") === null) throw new Error("No se completó la prueba de voz.");
    } else {
      const context = await prepareAudio();
      if (attempt !== audioAttempt) return;
      tone({ start: context.currentTime });
      await new Promise(resolve => window.setTimeout(resolve, 450));
    }
    if (attempt === audioAttempt) status.textContent = "Prueba completada. Confirma que se ha oído.";
  } catch (error) {
    if (attempt === audioAttempt) status.textContent = `${error.message} Puedes repetir la prueba.`;
  } finally {
    if (attempt === audioAttempt) audioTest = null;
  }
}

// ---------------------------------------------------------------------------
// Sonidos de Ling
// ---------------------------------------------------------------------------

function renderLing() {
  const keys = Object.keys(lingSounds);
  const isDetect = lingState.mode === "detect";
  // En detección, uno de cada cuatro ensayos es silencio para comprobar que la respuesta es fiable.
  const target = isDetect && Math.random() < 0.25
    ? "silence"
    : pickDifferent(keys, lingState.lastSound);
  lingState.lastSound = target;
  const voice = lingState.voice;
  currentPlayable = target === "silence"
    ? () => 1100
    : (playbackVersion) => playLingSound(target, voice, playbackVersion);

  if (isDetect) {
    currentAnswer = target === "silence" ? "quiet" : "heard";
    currentPositiveFeedback = target === "silence"
      ? "Correcto. No ha sonado nada: era un ensayo de silencio."
      : `Correcto. Ha sonado ${lingSounds[target].label.toLowerCase()} (${lingSounds[target].phoneme}).`;
    currentRetryFeedback = "No coincide. Vuelve a escuchar con atención.";
    gameStage.innerHTML = `
      <div class="ling-stage">
        ${stagePrompt("¿Has oído algo?", "Puede sonar uno de los seis sonidos de Ling o no sonar nada.", "Detección")}
        ${lingNote()}
      </div>
    `;
    gameActions.innerHTML = `
      ${lingControls()}
      ${playButton("Reproducir")}
      <button type="button" data-answer="heard">Lo he oído</button>
      <button type="button" data-answer="quiet">No he oído nada</button>
      ${lingScoreMarkup()}
    `;
    return;
  }

  currentAnswer = target;
  const sound = lingSounds[target];
  currentPositiveFeedback = `Correcto. Era ${sound.label.toLowerCase()} (${sound.phoneme}), como en «${sound.hint}».`;
  currentRetryFeedback = "No es ese sonido. Vuelve a escucharlo y compara las opciones.";
  const distractors = shuffle(keys.filter((key) => key !== target)).slice(0, lingState.optionCount - 1);
  const options = shuffle([target, ...distractors]);
  gameStage.innerHTML = `
    <div class="ling-stage">
      <div class="ling-options${options.length > 3 ? " six" : ""}" role="group" aria-label="Sonidos de Ling para elegir">
        ${options.map((key) => lingOptionMarkup(key)).join("")}
      </div>
      ${lingNote()}
    </div>
  `;
  gameActions.innerHTML = `
    ${lingControls()}
    ${playButton("Reproducir sonido")}
    ${lingScoreMarkup()}
  `;
}

function lingOptionMarkup(key) {
  const sound = lingSounds[key];
  return `
    <button type="button" class="ling-option" data-answer="${key}" aria-label="${sound.label} ${sound.phoneme} · ${sound.hint}">
      <span class="ling-symbol" aria-hidden="true">${stimulusMedia(sound)}</span>
      <strong>${sound.label}</strong>
      <small aria-hidden="true">${sound.phoneme} · ${sound.hint}</small>
    </button>
  `;
}

function lingControls() {
  const isDetect = lingState.mode === "detect";
  return `
    <label class="level-control">
      Modo
      <select data-ling-mode>
        <option value="identify"${isDetect ? "" : " selected"}>Identificar el sonido</option>
        <option value="detect"${isDetect ? " selected" : ""}>Detectar sonido o silencio</option>
      </select>
    </label>
    ${isDetect ? "" : `
    <label class="level-control">
      Opciones
      <select data-ling-options>
        <option value="3"${lingState.optionCount === 3 ? " selected" : ""}>3 sonidos</option>
        <option value="6"${lingState.optionCount === 6 ? " selected" : ""}>6 sonidos</option>
      </select>
    </label>`}
    <label class="level-control">
      Voz
      <select data-ling-voice>
        <option value="low"${lingState.voice === "low" ? " selected" : ""}>Grave</option>
        <option value="high"${lingState.voice === "high" ? " selected" : ""}>Aguda</option>
      </select>
    </label>
  `;
}

function lingNote() {
  return `<p class="ling-note">Sonidos sintetizados de forma provisional para la demostración. Para el uso en sesión conviene sustituirlos por grabaciones de voz real.</p>`;
}

function lingScoreText() {
  return `Aciertos: ${lingState.correct} · Intentos: ${lingState.attempts}`;
}

function lingScoreMarkup() {
  return `<span class="minimal-pair-score" id="ling-score" aria-live="polite" aria-atomic="true">${lingScoreText()}</span>`;
}

function updateLingScore() {
  const score = document.querySelector("#ling-score");
  if (score) {
    score.textContent = lingScoreText();
  }
}

async function playLingSound(sound, voice, playbackVersion) {
  const attempt = audioAttempt;
  const context = ensureAudio();
  const buffer = await getLingBuffer(sound, voice, preloadContext?.sampleRate || context.sampleRate);
  if (attempt !== audioAttempt || playbackVersion !== renderVersion || !isStimulusPlaying) {
    return null;
  }
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.connect(context.destination);
  source.start();
  trackSource(source);
  return Math.ceil(buffer.duration * 1000);
}

function getLingBuffer(sound, voice, sampleRate) {
  const key = `${sound}:${voice}`;
  if (!lingBufferCache[key]) {
    lingBufferCache[key] = renderLingBuffer(sound, voice, sampleRate).catch((error) => {
      delete lingBufferCache[key];
      throw error;
    });
  }
  return lingBufferCache[key];
}

// Síntesis provisional: vocales y /m/ con fuente glotal y formantes; /s/ y /ʃ/ con ruido filtrado.
async function renderLingBuffer(sound, voice, sampleRate) {
  const duration = 1;
  const context = createOfflineContext(duration, sampleRate);
  const envelope = context.createGain();
  envelope.gain.setValueAtTime(0, 0);
  envelope.gain.linearRampToValueAtTime(1, 0.08);
  envelope.gain.setValueAtTime(1, duration - 0.2);
  envelope.gain.linearRampToValueAtTime(0, duration - 0.02);
  envelope.connect(context.destination);

  if (sound in lingVowelFormants || sound === "m") {
    const fundamental = voice === "high" ? 220 : 125;
    const source = context.createOscillator();
    source.type = "sawtooth";
    source.frequency.setValueAtTime(fundamental * 1.04, 0);
    source.frequency.linearRampToValueAtTime(fundamental * 0.96, duration);
    const vibrato = context.createOscillator();
    const vibratoDepth = context.createGain();
    vibrato.frequency.value = 5;
    vibratoDepth.gain.value = fundamental * 0.006;
    vibrato.connect(vibratoDepth);
    vibratoDepth.connect(source.frequency);

    if (sound === "m") {
      const lowpass = context.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.value = 320;
      lowpass.Q.value = 0.9;
      const nasal = context.createBiquadFilter();
      nasal.type = "peaking";
      nasal.frequency.value = 250;
      nasal.Q.value = 2;
      nasal.gain.value = 8;
      source.connect(lowpass);
      lowpass.connect(nasal);
      nasal.connect(envelope);
    } else {
      lingVowelFormants[sound].forEach((formant) => {
        const filter = context.createBiquadFilter();
        const gain = context.createGain();
        filter.type = "bandpass";
        filter.frequency.value = formant.frequency;
        filter.Q.value = formant.frequency / formant.bandwidth;
        gain.gain.value = formant.gain;
        source.connect(filter);
        filter.connect(gain);
        gain.connect(envelope);
      });
    }
    vibrato.start(0);
    source.start(0);
    source.stop(duration);
  } else {
    const source = context.createBufferSource();
    source.buffer = whiteNoiseBuffer(context, duration);
    const first = context.createBiquadFilter();
    const second = context.createBiquadFilter();
    if (sound === "s") {
      first.type = "highpass";
      first.frequency.value = 4000;
      first.Q.value = 0.7;
      second.type = "bandpass";
      second.frequency.value = 6500;
      second.Q.value = 1.1;
    } else {
      first.type = "highpass";
      first.frequency.value = 1500;
      first.Q.value = 0.7;
      second.type = "bandpass";
      second.frequency.value = 2700;
      second.Q.value = 1.4;
    }
    source.connect(first);
    first.connect(second);
    second.connect(envelope);
    source.start(0);
  }

  const rendered = await context.startRendering();
  normalizeBuffer(rendered, STIMULUS_REFERENCE_RMS, 0.95);
  return rendered;
}

// ---------------------------------------------------------------------------
// Ruido de fondo
// ---------------------------------------------------------------------------

function isNoiseEnabled() {
  return noiseSettings.level !== "off";
}

function noiseGainValue() {
  return STIMULUS_REFERENCE_RMS * Math.pow(10, -Number(noiseSettings.level) / 20);
}

async function startBackgroundNoise() {
  if (!isNoiseEnabled()) {
    return false;
  }
  if (activeNoise) {
    return true;
  }
  const attempt = audioAttempt;
  const context = await prepareAudio();
  if (attempt !== audioAttempt) return false;
  const token = {};
  activeNoise = { token, source: null, gain: null };
  let buffer;
  try {
    buffer = await getNoiseBuffer(noiseSettings.type, context);
  } catch (error) {
    if (activeNoise && activeNoise.token === token) {
      activeNoise = null;
    }
    return false;
  }
  if (!activeNoise || activeNoise.token !== token) {
    return false;
  }
  const source = context.createBufferSource();
  const gain = context.createGain();
  const now = context.currentTime;
  source.buffer = buffer;
  source.loop = true;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(noiseGainValue(), now + 0.3);
  source.connect(gain);
  gain.connect(context.destination);
  source.start(now, Math.random() * Math.max(0, buffer.duration - 1));
  activeNoise.source = source;
  activeNoise.gain = gain;
  setNoisePlaying(true);
  return true;
}

function stopBackgroundNoise(immediate = false) {
  if (!activeNoise) {
    return;
  }
  const { source, gain } = activeNoise;
  activeNoise = null;
  if (source && gain && audioContext) {
    const now = audioContext.currentTime;
    const fade = immediate ? 0.04 : 0.35;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), now);
    gain.gain.linearRampToValueAtTime(0.0001, now + fade);
    try {
      source.stop(now + fade + 0.02);
    } catch (error) {
      // La fuente puede haberse detenido ya.
    }
  }
  setNoisePlaying(false);
}

function updateNoiseStatus() {
  if (!isNoiseEnabled()) {
    noiseStatus.textContent = "Sin ruido de fondo";
    return;
  }
  const levelLabels = { 10: "bajo (+10 dB)", 5: "medio (+5 dB)", 0: "alto (0 dB)" };
  const level = levelLabels[noiseSettings.level];
  const type = noiseTypeSelect.options[noiseTypeSelect.selectedIndex].text.toLowerCase();
  noiseStatus.textContent = `Ruido activado: ${type}, nivel ${level}`;
}

function setNoisePlaying(isPlaying) {
  noiseStatus.classList.toggle("is-playing", isPlaying);
}

function getNoiseBuffer(type, context) {
  if (!noiseBufferCache[type]) {
    noiseBufferCache[type] = createNoiseBuffer(type, context).catch((error) => {
      delete noiseBufferCache[type];
      throw error;
    });
  }
  return noiseBufferCache[type];
}

// Todos los ruidos se normalizan a RMS 1 para que la ganancia fije la relación señal/ruido.
async function createNoiseBuffer(type, context) {
  if (type === "rain") {
    const decoded = await loadLocalSound(everydaySoundFiles.rain.src, preloadContext || context);
    const mono = context.createBuffer(1, decoded.length, decoded.sampleRate);
    const output = mono.getChannelData(0);
    for (let channel = 0; channel < decoded.numberOfChannels; channel += 1) {
      const input = decoded.getChannelData(channel);
      for (let index = 0; index < input.length; index += 1) {
        output[index] += input[index] / decoded.numberOfChannels;
      }
    }
    limitNoisePeaks(mono);
    return mono;
  }
  if (type === "babble") {
    return renderBabbleBuffer(context.sampleRate);
  }
  const buffer = pinkNoiseBuffer(context, 8);
  limitNoisePeaks(buffer);
  return buffer;
}

// Murmullo: varias «voces» sintéticas que cambian de vocal y de entonación con ritmo silábico.
async function renderBabbleBuffer(sampleRate) {
  const duration = 8;
  const context = createOfflineContext(duration, sampleRate);
  const vowels = [
    [750, 1250], [450, 1900], [290, 2250], [480, 850], [320, 760]
  ];
  for (let talker = 0; talker < 6; talker += 1) {
    const baseFrequency = 95 + Math.random() * 135;
    const source = context.createOscillator();
    const firstFormant = context.createBiquadFilter();
    const secondFormant = context.createBiquadFilter();
    const secondGain = context.createGain();
    const envelope = context.createGain();
    source.type = "sawtooth";
    firstFormant.type = "bandpass";
    secondFormant.type = "bandpass";
    firstFormant.Q.value = 5;
    secondFormant.Q.value = 9;
    secondGain.gain.value = 0.5;
    envelope.gain.setValueAtTime(0, 0);
    source.connect(firstFormant);
    source.connect(secondFormant);
    firstFormant.connect(envelope);
    secondFormant.connect(secondGain);
    secondGain.connect(envelope);
    envelope.connect(context.destination);

    let time = Math.random() * 0.3;
    while (time < duration) {
      const syllable = 0.12 + Math.random() * 0.16;
      const [f1, f2] = vowels[Math.floor(Math.random() * vowels.length)];
      firstFormant.frequency.setTargetAtTime(f1, time, 0.03);
      secondFormant.frequency.setTargetAtTime(f2, time, 0.03);
      source.frequency.setTargetAtTime(baseFrequency * (0.85 + Math.random() * 0.3), time, 0.06);
      envelope.gain.setTargetAtTime(0.6 + Math.random() * 0.4, time, 0.02);
      envelope.gain.setTargetAtTime(0, time + syllable, 0.03);
      time += syllable + 0.03 + Math.random() * 0.09;
      if (Math.random() < 0.12) {
        time += 0.3 + Math.random() * 0.5;
      }
    }
    source.start(0);
  }
  const rendered = await context.startRendering();
  limitNoisePeaks(rendered);
  return rendered;
}

function createOfflineContext(duration, sampleRate) {
  const OfflineContext = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  return new OfflineContext(1, Math.ceil(sampleRate * duration), sampleRate);
}

function whiteNoiseBuffer(context, duration) {
  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let index = 0; index < data.length; index += 1) {
    data[index] = Math.random() * 2 - 1;
  }
  return buffer;
}

function pinkNoiseBuffer(context, duration) {
  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
  const data = buffer.getChannelData(0);
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let index = 0; index < data.length; index += 1) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99765 * b0 + white * 0.099046;
    b1 = 0.963 * b1 + white * 0.2965164;
    b2 = 0.57 * b2 + white * 1.0526913;
    data[index] = b0 + b1 + b2 + white * 0.1848;
  }
  return buffer;
}

// Limita suavemente los picos (p. ej., gotas fuertes en la lluvia) para que el ruido no sature a 0 dB.
function limitNoisePeaks(buffer, maximumCrest = 6) {
  normalizeBuffer(buffer, 1, Infinity);
  const data = buffer.getChannelData(0);
  for (let index = 0; index < data.length; index += 1) {
    data[index] = maximumCrest * Math.tanh(data[index] / maximumCrest);
  }
  return normalizeBuffer(buffer, 1, Infinity);
}

function normalizeBuffer(buffer, targetRms, maximumPeak) {
  const data = buffer.getChannelData(0);
  let sumOfSquares = 0;
  let peak = 0;
  for (let index = 0; index < data.length; index += 1) {
    sumOfSquares += data[index] * data[index];
    peak = Math.max(peak, Math.abs(data[index]));
  }
  const rms = Math.sqrt(sumOfSquares / data.length);
  if (!rms || !peak) {
    return buffer;
  }
  const scale = Math.min(targetRms / rms, maximumPeak / peak);
  for (let index = 0; index < data.length; index += 1) {
    data[index] *= scale;
  }
  return buffer;
}

// ---------------------------------------------------------------------------
// Memory de imágenes y palabras
// ---------------------------------------------------------------------------

function renderMemoryGame() {
  const state = memoryGameState;
  const pairCount = memoryPairCounts[state.level];
  const words = shuffle(memoryWords).slice(0, pairCount);
  const faces = {
    "image-word": ["image", "word"],
    "image-image": ["image", "image"],
    listening: ["sound", "sound"]
  }[state.mode];
  const cards = [];
  words.forEach((word) => {
    faces.forEach((face) => cards.push({ word, face, flipped: false, matched: false }));
  });
  state.cards = shuffle(cards);
  state.flipped = [];
  state.moves = 0;
  state.pairsFound = 0;
  state.locked = false;

  const columns = state.cards.length <= 6 ? 3 : 4;
  gameStage.innerHTML = `
    <div class="memory-board" style="--memory-columns: ${columns}" role="group" aria-label="Tablero de ${state.cards.length} cartas">
      ${state.cards.map((card, index) => `<button type="button" class="memory-card" data-memory-card="${index}"></button>`).join("")}
    </div>
  `;
  state.cards.forEach((card, index) => updateMemoryCard(index));

  const isListening = state.mode === "listening";
  gameActions.innerHTML = `
    <label class="level-control">
      Modo
      <select data-memory-game-mode>
        ${Object.entries(memoryModeLabels).map(([value, label]) => `<option value="${value}"${value === state.mode ? " selected" : ""}>${label}</option>`).join("")}
      </select>
    </label>
    <label class="level-control">
      Parejas
      <select data-memory-game-level>
        ${Object.entries(memoryPairCounts).map(([level, pairs]) => `<option value="${level}"${Number(level) === state.level ? " selected" : ""}>${pairs} parejas</option>`).join("")}
      </select>
    </label>
    <button type="button" data-memory-game-speak aria-pressed="${isListening || state.speakOnFlip}"${isListening ? " disabled" : ""}>${isListening ? "Voz al girar: siempre en este modo" : state.speakOnFlip ? "Voz al girar: activada" : "Voz al girar: desactivada"}</button>
    <button type="button" data-memory-game-new>Nueva partida</button>
    <span class="minimal-pair-score" id="memory-game-score" aria-live="polite" aria-atomic="true">${memoryScoreText()}</span>
  `;
}

function updateMemoryCard(index) {
  const card = memoryGameState.cards[index];
  const button = gameStage.querySelector(`[data-memory-card="${index}"]`);
  if (!card || !button) {
    return;
  }
  const visual = auditoryMemoryWordVisuals[card.word];
  const position = `Carta ${index + 1}`;
  const isVisible = card.flipped || card.matched;
  let content = `<span class="memory-card-back" aria-hidden="true">?</span>`;
  let label = `${position}, boca abajo`;

  if (isVisible) {
    const face = card.face === "sound" && card.matched ? "image-word" : card.face;
    if (face === "image") {
      content = `<span class="memory-card-symbol" aria-hidden="true">${stimulusMedia(visual)}</span>`;
      label = `${position}: imagen de ${visual.label.toLowerCase()}`;
    } else if (face === "word") {
      content = `<span class="memory-card-word" aria-hidden="true">${visual.label}</span>`;
      label = `${position}: palabra ${visual.label.toLowerCase()}`;
    } else if (face === "sound") {
      content = `<span class="memory-card-symbol" aria-hidden="true">🔊</span>`;
      label = `${position}: carta escuchada`;
    } else {
      content = `<span class="memory-card-symbol" aria-hidden="true">${stimulusMedia(visual)}</span><span class="memory-card-caption" aria-hidden="true">${visual.label}</span>`;
      label = `${position}: ${visual.label.toLowerCase()}`;
    }
  }
  if (card.matched) {
    label += ", pareja encontrada";
  }

  button.innerHTML = content;
  button.setAttribute("aria-label", label);
  button.classList.toggle("is-flipped", isVisible);
  button.classList.toggle("is-matched", card.matched);
  button.setAttribute("aria-disabled", String(card.matched));
}

function flipMemoryCard(index) {
  const state = memoryGameState;
  const card = state.cards[index];
  if (!card || state.locked || pendingListeningCard || card.matched || card.flipped) {
    return;
  }
  if (state.mode === "listening") {
    pendingListeningCard = { index, playing: false, failed: false };
    playListeningCard();
    return;
  }
  revealMemoryCard(index);
}

async function playListeningCard() {
  const pending = pendingListeningCard;
  if (!pending || pending.playing) return;
  stopPlayback();
  const attempt = audioAttempt;
  voiceForAttempt = selectVoiceForAttempt();
  const retryFocused = document.activeElement === retryMemoryVoice;
  pending.playing = true;
  pending.failed = false;
  if (retryFocused) gameStage.querySelector(`[data-memory-card="${pending.index}"]`).focus();
  updateContinuation();
  setFeedback("Reproduciendo pista de la carta…");
  try {
    if (isNoiseEnabled()) {
      if (!await startBackgroundNoise()) throw new Error("Ruido de fondo no disponible.");
      await new Promise(resolve => window.setTimeout(resolve, 300));
    }
    if (attempt !== audioAttempt) return;
    const word = memoryGameState.cards[pending.index].word;
    if (await speak(auditoryMemoryWordVisuals[word].label) === null) throw new Error("Pista interrumpida.");
    if (attempt !== audioAttempt) return;
    pendingListeningCard = null;
    revealMemoryCard(pending.index);
  } catch {
    if (attempt !== audioAttempt) return;
    pending.failed = true;
    setFeedback("No se completó la pista. Puedes repetirla sin sumar un movimiento.", "retry");
  } finally {
    if (attempt === audioAttempt) {
      pending.playing = false;
      stopBackgroundNoise();
      updateContinuation();
    }
  }
}

function revealMemoryCard(index) {
  const state = memoryGameState;
  const card = state.cards[index];
  card.flipped = true;
  state.flipped.push(index);
  updateMemoryCard(index);
  if (state.mode !== "listening" && state.speakOnFlip) {
    speakMemoryWord(card.word);
  }
  if (state.flipped.length < 2) {
    setFeedback("");
    return;
  }

  state.moves += 1;
  const flippedIndexes = state.flipped;
  const [first, second] = flippedIndexes.map((cardIndex) => state.cards[cardIndex]);
  state.flipped = [];

  if (first.word === second.word) {
    first.matched = true;
    second.matched = true;
    state.pairsFound += 1;
    flippedIndexes.forEach((cardIndex) => updateMemoryCard(cardIndex));
    const label = auditoryMemoryWordVisuals[first.word].label;
    if (state.pairsFound === state.cards.length / 2) {
      setFeedback(`¡Enhorabuena! Has encontrado las ${state.pairsFound} parejas en ${state.moves} movimientos.`, "ok");
    } else {
      setFeedback(`¡Pareja encontrada! ${label}.`, "ok");
    }
  } else {
    state.locked = true;
    setFeedback("No son pareja. Recuerda dónde estaban y vuelve a intentarlo.", "retry");
    pendingMemoryCards = flippedIndexes;
    scheduleMemoryHide();
  }
  updateMemoryScore();
}

function scheduleMemoryHide() {
  window.clearTimeout(memoryGameState.flipBackTimer);
  memoryGameState.flipBackTimer = null;
  updateContinuation();
  if (!pendingMemoryCards.length || memoryExposure.value === "manual") return;
  const originalDelay = memoryGameState.mode === "listening" ? 2000 : 1400;
  const delay = memoryExposure.value === "original" ? originalDelay : Number(memoryExposure.value);
  memoryGameState.flipBackTimer = window.setTimeout(concealMemoryCards, delay);
}

function concealMemoryCards() {
  if (!pendingMemoryCards.length) return;
  const cards = pendingMemoryCards;
  const restoreFocus = document.activeElement === hideMemoryCards;
  pendingMemoryCards = [];
  cards.forEach((index) => {
    memoryGameState.cards[index].flipped = false;
    updateMemoryCard(index);
  });
  memoryGameState.locked = false;
  scheduleMemoryHide();
  if (restoreFocus) gameStage.querySelector(`[data-memory-card="${cards[1]}"]`).focus();
}

function speakMemoryWord(word) {
  const preferences = selectVoiceForAttempt();
  const token = ++memoryGameState.speechToken;
  const renderStamp = renderVersion;
  const isCurrent = () => token === memoryGameState.speechToken && renderStamp === renderVersion;
  (async () => {
    try {
    if (isNoiseEnabled()) {
      const noiseStarted = await startBackgroundNoise();
      if (!isCurrent()) {
        return;
      }
      if (noiseStarted) {
        await new Promise((resolve) => window.setTimeout(resolve, 300));
        if (!isCurrent()) {
          return;
        }
      }
    }
      await speak(auditoryMemoryWordVisuals[word].label, preferences);
    } catch (error) {
      if (isCurrent()) playbackStatus.textContent = "No se pudo reproducir la voz opcional de la carta.";
    }
    if (isCurrent()) {
      stopBackgroundNoise();
    }
  })();
}

function memoryScoreText() {
  return `Parejas: ${memoryGameState.pairsFound}/${memoryGameState.cards.length / 2} · Movimientos: ${memoryGameState.moves}`;
}

function updateMemoryScore() {
  const score = document.querySelector("#memory-game-score");
  if (score) {
    score.textContent = memoryScoreText();
  }
}

function clearMemoryFlipBackTimer() {
  pendingMemoryCards = [];
  if (memoryGameState.flipBackTimer !== null) {
    window.clearTimeout(memoryGameState.flipBackTimer);
    memoryGameState.flipBackTimer = null;
  }
  memoryGameState.locked = false;
  memoryGameState.speechToken += 1;
}

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function pickDifferent(items, previous, getKey = (item) => item) {
  const available = items.filter((item) => getKey(item) !== previous);
  return pick(available.length ? available : items);
}

function shuffle(items) {
  const shuffledItems = [...items];
  for (let index = shuffledItems.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledItems[index], shuffledItems[randomIndex]] = [shuffledItems[randomIndex], shuffledItems[index]];
  }
  return shuffledItems;
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

setGame(currentGame);
window.setTimeout(preloadAudio, 0);
