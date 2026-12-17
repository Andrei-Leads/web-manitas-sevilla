/*
 * Textos fijos del diseño «La persiana» (canvas de Claude Design), que no están en el contrato
 * de site.config. Copia literal del canvas; de usted, como los carteles del taller.
 */

/** «La lista del Taller de arreglos a domicilio», el cartel del escaparate (ListaTaller.dc.html). */
export const LISTA_TALLER: readonly (readonly string[])[] = [
  ["Mesas", "Sillas", "Puertas", "Muebles", "Cocinas", "Armarios"],
  ["Barras de cortina", "Muebles en kit", "Estanterías", "Cerraduras", "Bisagras", "Guías de cajones"],
  ["Cajones", "Baños", "Cierres", "Aluminio", "Ventanas", "Mamparas"],
  ["Cristales", "Cisternas", "Grifos", "Campanas", "Enchufes", "Cerrajería · Montajes"],
];

/** Frase del dueño, al pie del escaparate. */
export const FRASE_DUENO =
  "«Todo lo que necesite se lo hacemos al instante: mesas, sillas, cajones, cortes, canteados, guías, bisagras…»";

/** Segunda línea de cada garantía en /empresa (Empresa.dc.html). Sin texto, sale solo el título. */
export const DETALLE_GARANTIA: Record<string, string> = {
  "Trabajos garantizados": "Si algo no queda bien, volvemos.",
  "Servicio rápido y limpio": "Se lo dejamos arreglado y recogido.",
  "Vamos en bici: servicio ecológico": "Servicio ecológico, sin atascos ni aparcamiento.",
};
/** Título visible de cada garantía en /empresa (el canvas acorta la tercera). */
export const TITULO_GARANTIA: Record<string, string> = {
  "Vamos en bici: servicio ecológico": "Vamos en bici",
};

/** Pie de cada foto de /empresa (Empresa.dc.html), por archivo. Sin pie, la foto sale sin él. */
export const PIE_FOTO: Record<string, string> = {
  "/fotos/local-rico-cejudo.webp": "La puerta del taller, en Rico Cejudo",
  "/fotos/bici-persianero.webp": "La bici del cajón azul",
  "/fotos/persiana-mural.webp": "El monigote, en la persiana",
  "/fotos/local-coche.webp": "El coche, con el monigote en el capó",
};

/** El servicio destacado del escaparate («Lo que más nos piden»). */
export const SLUG_DESTACADO = "persianas";

type ExtraServicio = {
  /** Entradilla de la cabecera de su página (sin ella, `descripcion`). */
  entradilla?: string;
  /** «Qué hacemos» en su página (sin ella, `incluye`). */
  queHacemos?: readonly string[];
  /** Nota al pie de «Qué hacemos». */
  nota?: string;
  /** Primer paso de «Cómo va» (sin él, el del proceso de site.config). */
  primerPaso?: string;
  /** Texto del botón de WhatsApp de la cabecera y del cierre. */
  textoFoto?: string;
  /** Título del cierre con el teléfono pintado. */
  cierre?: string;
  /** Autor de la reseña que se cita en su página y en su cartel. */
  resena?: string;
  /** Cita corta de esa reseña para el cartel del escaparate. */
  citaCorta?: string;
};

/** Lo que el canvas cambia por servicio (ServicioCarpinteria.dc.html y el cartel de Persianas). */
export const EXTRA_SERVICIO: Record<string, ExtraServicio> = {
  "carpinteria-y-arreglos": {
    entradilla: "Baldas que cortar, cajones que no corren, puertas que rozan, mesas que cojean. Se lo arreglamos en su casa.",
    queHacemos: [
      "Cortes de baldas a medida",
      "Canteados",
      "Bisagras y puertas descolgadas",
      "Cepillar puertas que rozan",
      "Guías y cajones que no corren",
      "Mesas y sillas que cojean",
      "Mesas de camilla a medida",
      "Arreglos y forrado de armarios",
    ],
    nota: "Especialista en armarios: su armario por la mañana… su armario por la tarde.",
    primerPaso: "Nos manda una foto del mueble",
    textoFoto: "Mándenos una foto del mueble",
    cierre: "¿Tiene un mueble que arreglar?",
    resena: "Ana C.",
  },
  persianas: {
    primerPaso: "Nos manda una foto de la persiana",
    textoFoto: "Mándenos una foto de la persiana",
    cierre: "¿Tiene una persiana que no va bien?",
    resena: "María",
    citaCorta: "«Tengo un cierre antiguo que hace muy difícil el acceso a la persiana… este señor tiene mucha paciencia y la arregla.»",
  },
};

/** Giro de cada cartel del escaparate, en orden (canvas: −1,5° … −0,7°). */
export const GIROS = ["-1.5deg", "1.2deg", "-0.8deg", "1.5deg", "-1.2deg", "0.9deg", "-1.4deg", "1.1deg", "-0.7deg", "1.3deg"];
export const giro = (i: number) => GIROS[i % GIROS.length];
