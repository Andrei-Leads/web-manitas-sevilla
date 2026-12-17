import type { Metadata } from "next";
import { BotonLlamada, metadatosPagina } from "@andrei-leads/core";

import { WhatsApp } from "@/components/Botones";
import { CabeceraInterior } from "@/components/secciones/CabeceraInterior";
import { DondeEstamos } from "@/components/secciones/DondeEstamos";
import { EstoyEnLaCalle } from "@/components/secciones/EstoyEnLaCalle";
import { mensajeInicio } from "@/lib/mensajes";
import { telefonoTres } from "@/lib/telefono";
import config, { telefonosExtra } from "@/site.config";

export const metadata: Metadata = metadatosPagina(config, { ruta: "/contacto", titulo: "Contacto" });

type Tarjeta = { etiqueta: string; numero: string; nota: string };

/** Las tres tarjetas de teléfono del canvas, sin repetir número si alguno coincide. */
function tarjetas(): Tarjeta[] {
  const lista: Tarjeta[] = [
    { etiqueta: telefonosExtra.taller.etiqueta, numero: telefonosExtra.taller.numero, nota: "Teléfono fijo" },
    { etiqueta: "Móvil", numero: config.contacto.telefono, nota: "El de la persiana" },
    { etiqueta: telefonosExtra.calle.etiqueta, numero: telefonosExtra.calle.numero, nota: "Si el taller está cerrado" },
  ];
  return [...new Map(lista.map((t) => [t.numero, t])).values()];
}

/** «Contacto» (Contacto.dc.html): los tres teléfonos, «Estoy en la calle» y dónde estamos. */
export default function Page() {
  const { contacto } = config;
  return (
    <main>
      <CabeceraInterior migas={[{ href: "/", texto: "Inicio" }, { texto: "Contacto" }]}>
        <h1 className="m-0 font-titulo text-h1-interior leading-none font-bold">Contacto</h1>
        <p className="m-0 text-[19px] leading-[1.45] font-bold">Llame, escriba o pase por el taller. Lo coge él, no una centralita.</p>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-4">
          {tarjetas().map((t) => (
            <BotonLlamada
              key={t.numero}
              telefono={t.numero}
              className="btn flex flex-col items-start gap-0.5 border-3 border-texto bg-superficie px-[18px] py-3.5 text-texto no-underline shadow-dura"
            >
              <span className="text-sm font-black tracking-[.1em] uppercase">{t.etiqueta}</span>
              <span className="font-titulo text-[clamp(2.2rem,1.6rem+3vw,3.6rem)] leading-[1.05] font-bold text-primario tabular-nums">
                {telefonoTres(t.numero)}
              </span>
              <span className="text-[15px] font-bold">{t.nota}</span>
            </BotonLlamada>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <WhatsApp numero={contacto.whatsapp} mensaje={mensajeInicio(contacto)} />
        </div>
      </CabeceraInterior>
      <EstoyEnLaCalle />
      <DondeEstamos />
    </main>
  );
}
