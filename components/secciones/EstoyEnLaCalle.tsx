import { formatearHorario } from "@andrei-leads/core";

import { Fila, Llamar, WhatsApp } from "@/components/Botones";
import { Cartel } from "@/components/Cartel";
import { Pose } from "@/components/Pose";
import { mensajeInicio } from "@/lib/mensajes";
import { TELEFONO_CALLE, telefonoCartel } from "@/lib/telefono";
import config from "@/site.config";

/**
 * «Estoy en la calle» (Main.dc.html y Contacto.dc.html): el cartel de la puerta del taller sobre
 * las lamas, con el monigote al teléfono. Llamar al móvil de la calle + WhatsApp + horario.
 */
export function EstoyEnLaCalle() {
  const { contacto } = config;
  const horario = formatearHorario(contacto.horario)
    .map((l) => `${l.dias}, ${l.horas}`)
    .join(" · ");
  return (
    <section aria-labelledby="t-calle" className="lamas overflow-hidden border-t-4 border-texto px-[clamp(16px,4vw,40px)] py-14">
      <div className="mx-auto flex max-w-[1100px] flex-wrap items-center gap-x-12 gap-y-[30px]">
        <div className="flex flex-[1_1_340px] flex-col gap-[18px]">
          <Cartel
            giro="-2deg"
            celo="ninguno"
            className="self-start border-8 border-primario px-[22px] py-3.5 text-center font-black tracking-[.04em] outline-3 outline-texto"
          >
            <p className="m-0 text-[26px] leading-[1.15]">
              ESTOY EN
              <br />
              LA CALLE
            </p>
            <p className="mt-2 mb-0 text-xl tabular-nums">TLF {telefonoCartel(TELEFONO_CALLE)}</p>
          </Cartel>
          <h2 id="t-calle" className="mt-1.5 mb-0 font-titulo text-[clamp(2rem,1.5rem+2.2vw,3.2rem)] leading-[1.05] font-bold">
            ¿Ha venido y está cerrado?
          </h2>
          <p className="m-0 text-xl leading-[1.45] font-bold">Estoy en la calle, arreglando algo. Llámeme al móvil y le digo cuándo paso.</p>
          <Fila>
            <Llamar telefono={TELEFONO_CALLE} />
            <WhatsApp numero={contacto.whatsapp} mensaje={mensajeInicio(contacto)}>
              Escribir por WhatsApp
            </WhatsApp>
          </Fila>
          {horario && <p className="m-0 text-base font-extrabold">{horario}</p>}
        </div>
        <Pose pose="telefono" sizes="(min-width: 768px) 460px, 100vw" className="asoma-y mx-auto w-full max-w-[460px] flex-[1_1_300px]" />
      </div>
    </section>
  );
}
