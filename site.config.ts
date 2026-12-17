// site.config.ts · El Manitas de Sevilla («La persiana»)
// Contrato de @andrei-leads/core 0.9.0. Datos reales salvo los marcados // PROVISIONAL o // PENDIENTE.
import { defineSiteConfig } from "@andrei-leads/core";

export default defineSiteConfig({
  negocio: {
    nombre: "El Manitas de Sevilla",
    nombreLegal: "Nombre del titular (ficticio)", // PROVISIONAL
    nif: "00000000T", // PROVISIONAL
    sector: "Carpintero, persianero y manitas a domicilio",
    descripcionCorta: "Carpintero, persianero y manitas a domicilio en Sevilla. Cuadros, persianas, estores, muebles y todo lo que usted necesite.",
    logo: { src: "/marca/monigote-mini.svg", alt: "El Manitas de Sevilla" },
    tipoSchema: ["HomeAndConstructionBusiness", "GeneralContractor"],
  },
  contacto: {
    // El número pintado en la persiana: es el BotonLlamada gigante del hero.
    telefono: "+34635105252", // PENDIENTE: Ysst confirma si el principal es este o el fijo
    whatsapp: "+34635849599", // PENDIENTE: confirmar qué móvil tiene WhatsApp
    email: "hola@elmanitas.example", // PROVISIONAL
    direccion: {
      calle: "Calle Rico Cejudo, 67", // PENDIENTE: el cartel dice C/ Miguel Adán 22, 41015
      cp: "41005",
      ciudad: "Sevilla",
      provincia: "Sevilla",
    },
    horario: [
      { dias: ["lunes", "martes", "miercoles", "jueves", "viernes"], abre: "09:00", cierra: "21:00" },
      { dias: ["sabado"], abre: "09:00", cierra: "14:00" },
    ],
    mensajeWhatsapp: "Hola, les escribo desde la web. Necesito un manitas; les mando una foto de lo que hay que hacer.",
    urgencias24h: false,
    coordenadas: { lat: 37.3856502, lng: -5.9630467 }, // De la ficha de Google (Rico Cejudo 67)
    fichaGoogle: "https://maps.google.com/?cid=4130627013235254046",
  },
  zonas: ["Sevilla"],
  servicios: [
    {
      titulo: "Colgar cuadros",
      slug: "colgar-cuadros",
      descripcion: "Cuadros grandes y pequeños, bien nivelados, en cualquier pared.",
      contenido: [
        "Cuadros grandes y pequeños, bien nivelados, en cualquier pared."
      ],
      incluye: [
        "Cuadros grandes y pequeños",
        "Composiciones de varios",
        "En ladrillo, pladur o azulejo",
        "Bien nivelados, a la primera"
      ],
      imagenes: [],
      preguntas: [],
      mensajeWhatsapp: "Hola, necesito colgar unos cuadros. Les mando una foto de la pared."
    },
    {
      titulo: "Espejos",
      slug: "espejos",
      descripcion: "Colgamos y fijamos espejos de baño, de entrada y de cuerpo entero.",
      contenido: [
        "Colgamos y fijamos espejos de baño, de entrada y de cuerpo entero."
      ],
      incluye: [
        "De baño y de entrada",
        "De cuerpo entero",
        "Bien fijados a la pared",
        "Sin romper el azulejo"
      ],
      imagenes: [],
      preguntas: [],
      mensajeWhatsapp: "Hola, necesito colgar un espejo. Les mando una foto."
    },
    {
      titulo: "Lámparas",
      slug: "lamparas",
      descripcion: "Colgamos y cambiamos lámparas, plafones, apliques y ventiladores de techo.",
      contenido: [
        "Colgamos y cambiamos lámparas, plafones, apliques y ventiladores de techo."
      ],
      incluye: [
        "Colgar y cambiar lámparas",
        "Plafones y apliques",
        "Ventiladores de techo",
        "Se lo dejamos funcionando"
      ],
      imagenes: [],
      preguntas: [],
      mensajeWhatsapp: "Hola, necesito poner una lámpara. Les mando una foto."
    },
    {
      titulo: "Estores",
      slug: "estores",
      descripcion: "Montamos estores, cortinas y venecianas, y arreglamos los que no suben.",
      contenido: [
        "Montamos estores, cortinas y venecianas, y arreglamos los que no suben."
      ],
      incluye: [
        "Montar estores",
        "Cortinas y venecianas",
        "Arreglar los que no suben",
        "A su medida"
      ],
      imagenes: [],
      preguntas: [],
      mensajeWhatsapp: "Hola, necesito montar unos estores. Les mando las medidas."
    },
    {
      titulo: "Colocar rieles",
      slug: "rieles",
      descripcion: "Rieles y barras de cortina, de techo o de pared, rectos y firmes.",
      contenido: [
        "Rieles y barras de cortina, de techo o de pared, rectos y firmes."
      ],
      incluye: [
        "Rieles de techo y de pared",
        "Barras de cortina",
        "Bien rectos y firmes",
        "Con sus soportes"
      ],
      imagenes: [],
      preguntas: [],
      mensajeWhatsapp: "Hola, necesito colocar unos rieles de cortina."
    },
    {
      titulo: "Accesorios de baño",
      slug: "accesorios-de-bano",
      descripcion: "Toalleros, portarrollos, estantes, barras de ducha, mamparas y espejos.",
      contenido: [
        "Toalleros, portarrollos, estantes, barras de ducha, mamparas y espejos."
      ],
      incluye: [
        "Toalleros y portarrollos",
        "Estantes y barras de ducha",
        "Mamparas",
        "Espejos del baño"
      ],
      imagenes: [],
      preguntas: [],
      mensajeWhatsapp: "Hola, necesito poner unos accesorios en el baño."
    },
    {
      titulo: "Instalar y montar",
      slug: "instalar-y-montar",
      descripcion: "Montamos muebles de kit, estanterías y baldas; cambiamos enchufes y apliques.",
      contenido: [
        "Montamos muebles de kit, estanterías y baldas; cambiamos enchufes y apliques."
      ],
      incluye: [
        "Muebles de kit",
        "Estanterías y baldas",
        "Cambiar enchufes",
        "Poner apliques"
      ],
      imagenes: [],
      preguntas: [],
      mensajeWhatsapp: "Hola, necesito montar un mueble. Les mando una foto."
    },
    {
      titulo: "Carpintería y arreglos de muebles",
      slug: "carpinteria-y-arreglos",
      descripcion: "Cortes, canteados, bisagras, guías y cajones; mesas y sillas; arreglos de armarios.",
      contenido: [
        "Baldas que cortar, cajones que no corren, puertas que rozan, mesas que cojean. Lo arreglamos en su casa, con la herramienta que hace falta.",
        "También hacemos mesas de camilla a medida y forramos armarios. Su armario por la mañana… su armario por la tarde."
      ],
      incluye: [
        "Cortes de baldas y canteados",
        "Bisagras, guías y cajones",
        "Cepillar puertas que rozan",
        "Mesas de camilla a medida"
      ],
      imagenes: [],
      preguntas: [
        {
          pregunta: "¿Vienen por un arreglo pequeño?",
          respuesta: "Sí. Una bisagra suelta o una balda también es un trabajo, y para eso estamos."
        },
        {
          pregunta: "¿Les puedo mandar una foto antes?",
          respuesta: "Mejor todavía. Mándenos una foto por WhatsApp y así ya sabemos qué herramienta llevar."
        },
        {
          pregunta: "¿Hacen muebles a medida?",
          respuesta: "Mesas de camilla, baldas y cortes a medida, sí. Para un mueble grande, pregúntenos y lo vemos."
        },
        {
          pregunta: "¿Cuánto cuesta?",
          respuesta: "Depende del arreglo. Mándenos una foto o llámenos y le orientamos antes de ir."
        }
      ],
      mensajeWhatsapp: "Hola, tengo un mueble que arreglar. Les mando una foto."
    },
    {
      titulo: "Manitas para todo",
      slug: "manitas-para-todo",
      descripcion: "Grifos, cisternas, cerraduras y pequeñas reformas: un manitas para todo.",
      contenido: [
        "Grifos, cisternas, cerraduras y pequeñas reformas: un manitas para todo."
      ],
      incluye: [
        "Grifos y cisternas",
        "Cerraduras",
        "Pintura y albañilería pequeña",
        "Pequeñas reformas"
      ],
      imagenes: [],
      preguntas: [],
      mensajeWhatsapp: "Hola, necesito un manitas para un arreglo en casa. Les mando una foto."
    },
    {
      titulo: "Persianas",
      slug: "persianas",
      descripcion: "Cambio de cinta, lamas, ejes y recogedores; persianas atascadas y cierres antiguos.",
      contenido: [
        "Cambiamos cintas, lamas, ejes y recogedores, y arreglamos persianas atascadas o que no bajan.",
        "Con paciencia, también los cierres antiguos de difícil acceso, con cristal fijo arriba."
      ],
      incluye: [
        "Cambio de cinta",
        "Lamas, ejes y recogedores",
        "Persianas atascadas o que no bajan",
        "Cierres antiguos de difícil acceso"
      ],
      imagenes: [],
      preguntas: [],
      mensajeWhatsapp: "Hola, tengo una persiana que no va bien. Les mando una foto."
    }
  ],
  trabajos: [],
  // Sin valoracion: la media de Google (3,7) no se enseña.
  resenas: [
    { autor: "María", puntuacion: 5, fuente: "google", texto: "Muy satisfecha con el trabajo porque tengo un cierre antiguo con un cristal fijo en la parte de arriba que hace muy difícil el acceso a la persiana para su arreglo y este señor tiene mucha paciencia y la arregla. Además vino al día siguiente del aviso y es barato." }, // PROVISIONAL: puntuación por confirmar en Google
    { autor: "José S.", puntuacion: 5, fuente: "google", texto: "Llamé para ver si podían hacer el trabajo, que era cortar puertas de cuarto de baño e instalarlas, y vinieron al día siguiente con un presupuesto muy ajustado. Acepté inmediatamente, empezaron a trabajar y en menos de 24 horas todo solucionado. Les estoy muy agradecido." }, // PROVISIONAL: puntuación
    { autor: "Ana C.", puntuacion: 5, fuente: "google", texto: "Me han forrado un armario y quedó precioso; también me pusieron unas baldas en otro, me arreglaron unos cajones y el suelo, que tenía unos defectos. Todo perfecto, a un buen precio y muy profesional." }, // PROVISIONAL: puntuación
  ],
  proceso: [
    { titulo: "Nos llama o nos manda una foto", texto: "Por teléfono o por WhatsApp, como le venga mejor." },
    { titulo: "Vamos en bici, al día siguiente o antes", texto: "Con la caja de herramientas en el cajón azul." },
    { titulo: "Se lo dejamos arreglado y limpio", texto: "Y recogido. Trabajos garantizados." },
  ],
  acreditaciones: [],
  garantias: ["Trabajos garantizados", "Servicio rápido y limpio", "Vamos en bici: servicio ecológico"],
  marcas: [],
  empresa: {
    historia: [ // PROVISIONAL: revisar con el dueño. El 1.º es la entradilla de /empresa; el resto, «Quién viene a su casa».
      "Un taller pequeño de barrio, de los de toda la vida, en la calle Rico Cejudo. Aquí se arregla de todo.",
      "Casi nunca estamos en el taller: estamos en casa de alguien, colgando un cuadro, cambiando la cinta de una persiana o montando un mueble. Por eso en la puerta hay un cartel que dice «Estoy en la calle».",
      "Vamos en bici, con el cajón azul lleno de herramientas. Si hace falta algo grande, vamos en el coche del monigote.",
      "Y el señor del bigote de la persiana es el Manitas. Lo pintaron en la persiana del taller y ahora también vive en esta web.",
    ],
    imagenes: [
      { src: "/fotos/local-rico-cejudo.webp", alt: "Fachada naranja del taller con la persiana pintada y el rótulo de letras azules", origen: "ficha-google" },
      { src: "/fotos/bici-persianero.webp", alt: "Bici naranja con un cajón azul rotulado «Carpintero persianero · Arreglos»", origen: "ficha-google" },
      { src: "/fotos/persiana-mural.webp", alt: "Persiana del taller pintada con el monigote del Manitas y el teléfono", origen: "ficha-google" },
      { src: "/fotos/local-coche.webp", alt: "Coche azul y naranja con el monigote pintado en el capó, aparcado frente al taller", origen: "ficha-google" },
    ],
    equipo: [],
  },
  imagenesHero: [], // El hero es el monigote en SVG: sin foto.
  galeria: [],
  preguntas: [],
  marca: { colorPrimario: "#174489" },
  seo: {
    titulo: "El Manitas de Sevilla · Carpintero, persianero y manitas",
    descripcion: "Carpintero, persianero y manitas a domicilio en Sevilla. Colgamos cuadros, arreglamos persianas, montamos muebles y lo que usted necesite.",
    url: "https://web-manitas-sevilla.vercel.app", // PROVISIONAL: dominio por confirmar
  },
  // Demo: Vercel Web Analytics sin cookies (regla de kit para demos). Activar también en Vercel.
  analitica: { vercel: true },
});

/**
 * Teléfonos que la web enseña además de `contacto.telefono` (decisión de Ysst, 17/12/2026: fuera del
 * contrato de core, que no tiene campo para un segundo teléfono; Zod de core no lo valida).
 * - `taller`: el fijo del rótulo, la bici y la ficha de Google (cabecera, escaparate, pie).
 * - `calle`: el móvil del cartel «Estoy en la calle» de la puerta.
 */
export const telefonosExtra = {
  taller: { etiqueta: "El taller", numero: "+34954047385" },
  calle: { etiqueta: "Móvil «Estoy en la calle»", numero: "+34635849599" }, // PENDIENTE: confirmar que es el de WhatsApp
} as const;
