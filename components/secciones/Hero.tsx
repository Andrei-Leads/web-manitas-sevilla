import { Fila, TelefonoPintado, WhatsApp } from "@/components/Botones";
import { IconoBici, IconoEscudo } from "@/components/Iconos";
import { Monigote } from "@/components/Monigote";
import { mensajeInicio } from "@/lib/mensajes";
import config from "@/site.config";

/**
 * Hero = la persiana bajada (Main.dc.html). Las lamas son una capa de CSS que sube con el scroll
 * (`.persiana-sube`, animation-timeline: view()) y deja ver el cristal del escaparate. El teléfono
 * pintado, dos veces, es el BotonLlamada. El monigote se mueve al lado; el h1, el teléfono y los
 * botones no se mueven nunca. Con «reducir movimiento», la persiana se queda bajada.
 */
export function Hero() {
  const { contacto } = config;
  return (
    <section aria-labelledby="t-hero" className="relative overflow-hidden border-b-4 border-texto bg-cristal">
      <div aria-hidden="true" className="lamas persiana-sube absolute inset-0 z-0 origin-top" />
      <div className="contenedor marco-puerta relative z-10 px-[clamp(14px,4vw,40px)] pt-[18px] pb-[26px]">
        <div className="text-center">
          <TelefonoPintado telefono={contacto.telefono} />
        </div>
        <p className="mt-1.5 text-center text-base font-extrabold">Lo coge él, no una centralita</p>
        <div className="mt-[22px] flex flex-wrap items-center gap-x-12 gap-y-[18px]">
          <div className="flex flex-[1_1_360px] flex-col gap-[18px]">
            <h1 id="t-hero" className="m-0 font-titulo text-h1 leading-[1.02] font-bold">
              Todo lo que usted necesite, se lo arreglamos al instante
            </h1>
            <p className="m-0 text-[19px] leading-[1.45] font-bold">
              Cuadros, persianas, estores, muebles… Vamos a su casa y se lo dejamos arreglado y limpio.
            </p>
            <Fila>
              <WhatsApp numero={contacto.whatsapp} mensaje={mensajeInicio(contacto)} />
            </Fila>
            <p className="m-0 flex flex-wrap gap-x-[18px] gap-y-1.5 text-base font-extrabold">
              <span className="inline-flex items-center gap-2">
                <IconoBici />
                Vamos a su casa en bici
              </span>
              <span className="inline-flex items-center gap-2">
                <IconoEscudo />
                Trabajos garantizados
              </span>
            </p>
          </div>
          <Monigote className="mx-auto max-w-[560px] flex-[1_1_320px]" />
        </div>
        <div className="mt-4 text-center">
          <TelefonoPintado telefono={contacto.telefono} />
        </div>
      </div>
    </section>
  );
}
