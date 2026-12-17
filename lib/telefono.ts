import { telefonoVisible } from "@andrei-leads/core";

import { telefonosExtra } from "@/site.config";

/**
 * «635 105 252»: de tres en tres, como en la persiana y en los carteles (Sistema · Tipografía).
 * core da «635 10 52 52» (`telefonoVisible`), que aquí solo se usa en el cartel «Estoy en la calle»,
 * escrito así en la puerta del taller.
 */
export function telefonoTres(telefono: string): string {
  const d = telefono.replace(/\D/g, "").replace(/^34(?=\d{9}$)/, "");
  return d.length === 9 ? `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}` : telefono;
}

/** Tal como está escrito en el cartel de la puerta: «635 84 95 99». */
export const telefonoCartel = telefonoVisible;

/** El fijo del taller (rótulo, bici, ficha de Google). */
export const TELEFONO_TALLER = telefonosExtra.taller.numero;
/** El móvil del cartel «Estoy en la calle». */
export const TELEFONO_CALLE = telefonosExtra.calle.numero;
