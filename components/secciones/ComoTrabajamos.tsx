import { pasosProceso } from "@andrei-leads/core";

import { Cartel } from "@/components/Cartel";
import { Pose } from "@/components/Pose";
import { Pasos } from "@/components/secciones/Pasos";
import config from "@/site.config";

/** «Cómo trabajamos» (Main.dc.html): tres pasos, el cartel «SERVICIO *Rápido *Limpio *Ecológico» y el monigote en bici. */
export function ComoTrabajamos() {
  const pasos = pasosProceso(config.proceso, "urgencias").map((p) => p.titulo);
  return (
    <section aria-labelledby="t-como" className="overflow-hidden border-t-4 border-texto px-[clamp(16px,4vw,40px)] py-14">
      <div className="contenedor flex flex-wrap items-center gap-x-14 gap-y-9">
        <div className="flex flex-[1_1_340px] flex-col gap-[22px]">
          <h2 id="t-como" className="h2 text-primario">
            Cómo trabajamos
          </h2>
          <Pasos pasos={pasos} girados />
          <p className="m-0 font-titulo text-[22px] leading-[1.25] font-semibold">Su armario por la mañana… su armario por la tarde.</p>
        </div>
        <div className="relative flex flex-[1_1_340px] flex-col items-center">
          <Cartel giro="1.4deg" className="w-[min(100%,360px)] border-3 px-[26px] pt-[22px] pb-2 text-center">
            <p className="m-0 text-[30px] font-black tracking-[.06em] underline decoration-[3px] underline-offset-[6px]">SERVICIO</p>
            <p className="mt-3 mb-0 text-2xl leading-normal font-extrabold">
              *Rápido
              <br />
              *Limpio
              <br />
              *Ecológico
            </p>
          </Cartel>
          <Pose pose="bici" sizes="(min-width: 420px) 420px, 100vw" className="asoma -mt-1.5 w-[min(100%,420px)]" />
          <p className="m-0 text-center text-[17px] font-extrabold">Ni atascos ni aparcamiento: vamos en bici.</p>
        </div>
      </div>
    </section>
  );
}
