import type { Metadata } from "next";
import { metadatosPagina } from "@andrei-leads/core";

import { Llamar, WhatsApp } from "@/components/Botones";
import { CabeceraInterior } from "@/components/secciones/CabeceraInterior";
import { Escaparate } from "@/components/secciones/Escaparate";
import { ListaTaller } from "@/components/secciones/ListaTaller";
import { mensajeInicio } from "@/lib/mensajes";
import config from "@/site.config";

export const metadata: Metadata = metadatosPagina(config, { ruta: "/servicios", titulo: "Arreglos" });

const NUMEROS = ["Un", "Dos", "Tres", "Cuatro", "Cinco", "Seis", "Siete", "Ocho", "Nueve", "Diez", "Once", "Doce"];
/** «Diez carteles» del canvas, con el número de servicios que haya. */
const carteles = (n: number) => (n === 1 ? "Un cartel" : `${NUMEROS[n - 1] ?? n} carteles`);

/** «Todos los arreglos» (Servicios.dc.html): cabecera de persiana, el escaparate y la lista del taller. */
export default function Page() {
  const { contacto } = config;
  return (
    <main>
      <CabeceraInterior migas={[{ href: "/", texto: "Inicio" }, { texto: "Arreglos" }]}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div className="flex flex-[1_1_360px] flex-col gap-3">
            <h1 className="m-0 font-titulo text-h1-interior leading-none font-bold">Todos los arreglos</h1>
            <p className="m-0 text-[19px] leading-[1.45] font-bold">
              {carteles(config.servicios.length)} y una lista larga. Si lo suyo no sale, llámenos igual: seguro que también lo
              hacemos.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Llamar telefono={contacto.telefono} />
            <WhatsApp numero={contacto.whatsapp} mensaje={mensajeInicio(contacto)}>
              Mándenos una foto
            </WhatsApp>
          </div>
        </div>
      </CabeceraInterior>
      <Escaparate />
      <ListaTaller />
    </main>
  );
}
