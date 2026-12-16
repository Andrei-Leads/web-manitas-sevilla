import { minusculaInicial, type Servicio } from "@andrei-leads/core";

import { Asistente } from "@/components/Asistente";
import { IconoServicio } from "@/components/IconoServicio";
import { mensajeDeServicio } from "@/lib/mensajes";

type Props = {
  servicios: readonly Pick<Servicio, "titulo" | "slug" | "imagenes" | "mensajeWhatsapp">[];
  /** `contacto.whatsapp`. Sin él, no hay asistente (quien lo usa pinta la alternativa con llamada). */
  whatsapp?: string;
  mensajeBase: string;
  /** Ficha de servicio: empieza en el paso 2 con este servicio. */
  servicioInicial?: string;
};

/**
 * Envoltorio de servidor del `Asistente`: le pasa props planas (nunca `site.config`) y pinta aquí
 * las miniaturas 1:1 de 96 px (AVIF, calidad 60, sin precarga) con la etiqueta «IA» reducida.
 */
export function AsistenteServidor({ servicios, whatsapp, mensajeBase, servicioInicial }: Props) {
  if (!whatsapp) return null;
  const opciones = servicios.map((s) => {
    return {
      titulo: s.titulo,
      slug: s.slug,
      frase: minusculaInicial(s.titulo),
      mensaje: mensajeDeServicio(s),
      // El Manitas: la herramienta de cada servicio en lugar de la foto (todas iguales).
      miniatura: <IconoServicio slug={s.slug} className="rounded-[14px]" />,
    };
  });
  return (
    <Asistente
      opciones={opciones}
      numero={whatsapp}
      mensajeBase={mensajeBase}
      servicioInicial={servicioInicial}
      conMiniaturas
    />
  );
}
