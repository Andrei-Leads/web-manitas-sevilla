// El Manitas de Sevilla (lead ChIJW4Lwbr9uEg0RHiOFL2LvUjk), demo sobre «A medida» (carpinteria-madera-2).
// Datos de su ficha de Google Maps y de los carteles de su local y de su bici (fotos de la ficha).
// Provisionales, marcados con PROVISIONAL y anotados en CLIENTE-REAL.md §0: nombreLegal, nif, email,
// WhatsApp (el móvil del cartel), historia. Fotos de servicios: las de IA del template; las reales
// (local y bici) son de la ficha de Google.
import { defineSiteConfig, type Imagen } from "@andrei-leads/core";

const ia = (src: string, alt: string): Imagen => ({ src: `/ejemplo/${src}`, alt, origen: "ia" });
const ficha = (src: string, alt: string): Imagen => ({ src: `/fotos/${src}`, alt, origen: "ficha-google" });

export default defineSiteConfig({
  negocio: {
    nombre: "El Manitas de Sevilla",
    nombreLegal: "El Manitas de Sevilla", // PROVISIONAL: nombre y apellidos del titular
    nif: "B00000000", // PROVISIONAL
    sector: "Manitas y carpintero",
    descripcionCorta: "Carpintero y manitas a domicilio en Sevilla: persianas, armarios, puertas, cerraduras, cocinas y los arreglos de la casa.",
    tipoSchema: ["HomeAndConstructionBusiness"],
  },
  contacto: {
    telefono: "+34954047385",
    whatsapp: "+34635849599", // PROVISIONAL: el móvil de los carteles del local y de la bici; confirmar que tiene WhatsApp
    email: "hola@elmanitasdesevilla.example", // PROVISIONAL
    direccion: { calle: "Calle Rico Cejudo, 67", cp: "41005", ciudad: "Sevilla", provincia: "Sevilla" },
    coordenadas: { lat: 37.3856502, lng: -5.9630467 },
    horario: [
      { dias: ["lunes", "martes", "miercoles", "jueves", "viernes"], abre: "09:00", cierra: "21:00" },
      { dias: ["sabado"], abre: "09:00", cierra: "14:00" },
    ],
    mensajeWhatsapp: "Hola, os escribo desde la web. Necesito un manitas; os mando una foto de lo que hay que hacer.",
    urgencias24h: false,
    fichaGoogle: "https://maps.google.com/?cid=4130627013235254046",
  },
  zonas: [],
  servicios: [
    {
      titulo: "Persianas", slug: "persianas",
      descripcion: "Cintas, lamas, cierres y persianas atascadas. Vamos a tu casa y la dejamos subiendo y bajando.",
      contenido: [], incluye: ["Cambio de cinta", "Lamas", "Cierres", "Persianas atascadas"],
      imagenes: [], preguntas: [],
      mensajeWhatsapp: "Hola, tengo una persiana que no va bien. Os mando una foto.",
    },
    {
      titulo: "Armarios", slug: "armarios",
      descripcion: "Somos especialistas en armarios: arreglos, forrado, baldas, cajones y guías.",
      contenido: [], incluye: ["Arreglos", "Forrado de armarios", "Baldas", "Cajones y guías", "Bisagras"],
      imagenes: [ia("armario-interior.webp", "Interior de armario con barra, cajones y baldas")],
      preguntas: [],
    },
    {
      titulo: "Puertas y cerraduras", slug: "puertas-y-cerraduras",
      descripcion: "Cortamos, ajustamos y colocamos puertas; cambiamos cerraduras y bisagras.",
      contenido: [], incluye: ["Puertas", "Cerraduras", "Bisagras", "Cerrajería"],
      imagenes: [ia("puerta-paso-lacada.webp", "Puerta de paso lacada en blanco")],
      preguntas: [],
    },
    {
      titulo: "Muebles y montajes", slug: "muebles-y-montajes",
      descripcion: "Mesas, sillas, cajones y muebles en kit: los arreglamos o te los montamos.",
      contenido: [], incluye: ["Mesas", "Sillas", "Muebles en kit", "Montajes"],
      imagenes: [ia("taller-piezas.webp", "Piezas de madera cortadas en el taller")],
      preguntas: [],
    },
    {
      titulo: "Cocinas", slug: "cocinas",
      descripcion: "Las cocinas no siempre hay que cambiarlas: se pueden arreglar, reformar o ampliar.",
      contenido: [], incluye: ["Arreglos", "Reformas", "Ampliaciones"],
      imagenes: [ia("cocina-roble-claro.webp", "Cocina con muebles de madera clara")],
      preguntas: [],
    },
    {
      titulo: "Estanterías y barras de cortina", slug: "estanterias-y-cortinas",
      descripcion: "Colgamos estanterías, baldas y barras de cortina bien niveladas.",
      contenido: [], incluye: ["Estanterías", "Baldas", "Barras de cortina"],
      imagenes: [ia("buhardilla-estanteria.webp", "Estantería de madera en una pared")],
      preguntas: [],
    },
    {
      titulo: "Grifos y cisternas", slug: "grifos-y-cisternas",
      descripcion: "Pequeños arreglos de fontanería en el baño y la cocina.",
      contenido: [], incluye: ["Grifos", "Cisternas", "Baños"],
      imagenes: [], preguntas: [],
    },
    {
      titulo: "Enchufes y campanas", slug: "enchufes-y-campanas",
      descripcion: "Cambiamos enchufes y montamos campanas extractoras.",
      contenido: [], incluye: ["Enchufes", "Campanas extractoras"],
      imagenes: [], preguntas: [],
    },
    {
      titulo: "Ventanas, mamparas y cristales", slug: "ventanas-mamparas-y-cristales",
      descripcion: "Ajustes de ventanas y cierres de aluminio, mamparas y cristales.",
      contenido: [], incluye: ["Aluminio", "Ventanas", "Cierres", "Mamparas", "Cristales"],
      imagenes: [], preguntas: [],
    },
    {
      titulo: "Otro arreglo", slug: "otro-arreglo",
      descripcion: "¿No está en la lista? Cuéntanoslo: hacemos todo lo que usted necesite.",
      contenido: [], incluye: [], imagenes: [], preguntas: [],
      mensajeWhatsapp: "Hola, necesito un arreglo en casa que no está en la lista. Os mando una foto.",
    },
  ],
  trabajos: [],
  // Media 3,7 en Google: sin `valoracion`. Solo las reseñas buenas sobre su trabajo (ficha, 16-dic-2026).
  resenas: [
    {
      autor: "María",
      texto: "Muy satisfecha con el trabajo porque tengo un cierre antiguo con un cristal fijo en la parte de arriba que hace muy difícil el acceso a la persiana para su arreglo y este señor tiene mucha paciencia y la arregla. Además vino al día siguiente del aviso y es barato.",
      puntuacion: 5, fuente: "google",
    },
    {
      autor: "José S.",
      texto: "Llamé para ver si podían hacer el trabajo, que era cortar puertas de cuarto de baño e instalarlas, y vinieron al día siguiente con un presupuesto muy ajustado. Acepté inmediatamente, empezaron a trabajar y en menos de 24 horas todo solucionado. Les estoy muy agradecido.",
      puntuacion: 5, fuente: "google",
    },
    {
      autor: "Ana C.",
      texto: "Me han forrado un armario y quedó precioso; también me pusieron unas baldas en otro, me arreglaron unos cajones y el suelo, que tenía unos defectos. Todo perfecto, a un buen precio y muy profesional.",
      puntuacion: 5, fuente: "google",
    },
  ],
  // Lo que cuentan sus carteles: a domicilio, en bici, «servicio rápido, limpio».
  proceso: [
    { titulo: "Nos cuentas qué pasa", texto: "Llámanos o mándanos una foto por WhatsApp de lo que hay que arreglar." },
    { titulo: "Vamos a tu casa", texto: "Con la bici y la bolsa de herramientas, el día que quedemos." },
    { titulo: "Lo dejamos arreglado y limpio", texto: "Servicio rápido y limpio. Trabajos garantizados." },
  ],
  acreditaciones: [],
  // Lo que dicen sus carteles («Trabajos garantizados», «Servicio rápido, limpio, ecológico» con una bici).
  garantias: ["Trabajos garantizados", "Servicio rápido y limpio", "Vamos en bici: servicio ecológico"],
  marcas: [],
  imagenesHero: [ficha("persiana-mural.webp", "Persiana naranja del local pintada con el dibujo de El Manitas, martillo y formón en mano, bajo el rótulo «Carpintero persianero»")],
  galeria: [],
  empresa: {
    // PROVISIONAL: escrita con lo que cuentan sus carteles; revisar con él.
    historia: [
      "En El Manitas de Sevilla hacemos de carpinteros, de persianeros y de todo lo que haga falta en casa: arreglar un armario, cambiar una cerradura, colgar una estantería o montar un mueble.",
      "Salimos del taller con la bici y la bolsa de herramientas. Servicio rápido, limpio y a domicilio.",
    ],
    imagenes: [
      ficha("local-coche.webp", "Fachada naranja y azul de El Manitas, carpintero persianero, con su coche rotulado delante"),
      ficha("local-rico-cejudo.webp", "Fachada naranja y azul del local de El Manitas, con la lista de arreglos en los carteles"),
      ficha("bici-persianero.webp", "Cajón de la bici con el rótulo «Carpintero persianero» y el teléfono 954 047 385"),
    ],
    equipo: [],
  },
  preguntas: [],
  marca: { colorPrimario: "#1f4fa8" },
  seo: {
    titulo: "El Manitas de Sevilla · Carpintero y manitas a domicilio",
    descripcion: "Persianas, armarios, puertas, cerraduras, cocinas, muebles y pequeños arreglos de la casa en Sevilla. Llama o escribe por WhatsApp.",
    url: "https://web-manitas-sevilla.vercel.app",
  },
  analitica: { vercel: true },
});
