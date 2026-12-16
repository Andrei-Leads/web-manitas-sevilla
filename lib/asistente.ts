/*
 * Textos fijos del asistente «A medida» y composición del mensaje (encargo §3 y §5). Sin imports:
 * lo usa el componente cliente `Asistente` y no puede arrastrar core ni site.config al navegador.
 */

/** Paso 2, «¿Qué hay que hacer?»: [texto del botón, frase del mensaje]. (El Manitas: sustituye al tamaño del hueco.) */
export const TAMANOS = [
  ["Arreglar algo", "Es para arreglar algo que ya tengo."],
  ["Montar o colocar", "Es para montar o colocar algo nuevo."],
  ["Cambiar algo", "Es para cambiar algo por uno nuevo."],
  ["No lo sé", "No sé bien qué hace falta; mejor lo veis."],
] as const;

/** Paso 3, «¿Para cuándo?»: [texto, frase del mensaje, muestra]. (El Manitas: sustituye al acabado.) */
export const ACABADOS = [
  ["Lo antes posible", "Lo necesito lo antes posible.", "pronto"],
  ["Esta semana", "Me vendría bien esta semana.", "semana"],
  ["Sin prisa", "No me corre prisa.", "sinprisa"],
] as const;

/** Mensaje general si el cliente no trae `contacto.mensajeWhatsapp`. */
export const MENSAJE_BASE =
  "Hola, os escribo desde la web. Necesito un manitas; os mando una foto de lo que hay que hacer.";

/** Sin `servicios[].mensajeWhatsapp`: el de la opción del paso 1 sin JS, la ficha y su CTA. */
export function mensajePorServicio(frase: string): string {
  return `Hola, necesito ayuda con ${frase}. Os mando una foto.`;
}

/**
 * Plantilla común de la tanda (decisión de Ysst, 23-nov-2026): «Hola, quiero presupuesto para
 * {servicio}.» y cada respuesta como frase aparte («El hueco mide entre 1 y 2 m. Prefiero acabado
 * lacado. Os mando foto del hueco.»), para que ningún título de servicio («Huecos difíciles»,
 * «Reparar una puerta que roza») rompa la frase. Mientras falta una respuesta, su frase se omite.
 * Sin servicio, `base` (el mensaje general).
 * `frase`: el título del servicio con `minusculaInicial` de core, calculado en el servidor.
 */
export function componerMensaje(base: string, frase?: string, tamano?: number, acabado?: number): string {
  if (!frase) return base;
  const partes = [`Hola, necesito ayuda con ${frase}.`];
  if (tamano !== undefined) partes.push(TAMANOS[tamano][1]);
  if (acabado !== undefined) partes.push(ACABADOS[acabado][1]);
  partes.push("Os mando una foto.");
  return partes.join(" ");
}
