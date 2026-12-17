import { mensajeGeneral, mensajeServicio, minusculaInicial, type Servicio, type SiteConfig } from "@andrei-leads/core";

/*
 * Mensajes de WhatsApp de «La persiana», de usted como los carteles del taller. Los de core
 * (MENSAJE_GENERICO, MENSAJE_NO_ENCONTRADA) tratan de vosotros: aquí se pasan los propios.
 */

/** Cabecera, hero, barra, contacto y cierres: `contacto.mensajeWhatsapp` o este. */
export const MENSAJE_INICIO = "Hola, les escribo desde la web. Necesito un manitas; les mando una foto de lo que hay que hacer.";

/** La 404 (canvas NoEncontrada). */
export const MENSAJE_NO_ENCONTRADA = "Hola, he llegado a una página de su web que no existe. Necesito un manitas.";

export function mensajeInicio(contacto: SiteConfig["contacto"]) {
  return mensajeGeneral(contacto, MENSAJE_INICIO);
}

/** Cada servicio manda su mensaje de site.config; sin él, uno de usted con su título. */
export function mensajeDeServicio(servicio: Servicio) {
  return mensajeServicio(servicio, (t) => `Hola, necesito ayuda con ${minusculaInicial(t)}. Les mando una foto.`);
}
