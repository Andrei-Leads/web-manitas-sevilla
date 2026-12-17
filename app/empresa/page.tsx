import type { Metadata } from "next";
import Image from "next/image";
import { metadatosPagina } from "@andrei-leads/core";

import { Llamar, WhatsApp } from "@/components/Botones";
import { Cartel } from "@/components/Cartel";
import { Pose } from "@/components/Pose";
import { CabeceraInterior } from "@/components/secciones/CabeceraInterior";
import { Cierre } from "@/components/secciones/Cierre";
import { mensajeInicio } from "@/lib/mensajes";
import { DETALLE_GARANTIA, PIE_FOTO, TITULO_GARANTIA } from "@/lib/textos";
import config from "@/site.config";

export const metadata: Metadata = metadatosPagina(config, { ruta: "/empresa", titulo: "El taller" });

const GIROS_FOTO = ["-2deg", "1.6deg", "-1deg", "2deg"];
const GIROS_GARANTIA = ["-0.8deg", "0.6deg", "-0.4deg"];

/** «El taller» (Empresa.dc.html): quién viene a su casa, las fotos del taller y lo que se cumple. */
export default function Page() {
  const { contacto, empresa, garantias } = config;
  const [entradilla, ...historia] = empresa.historia;

  return (
    <main>
      <CabeceraInterior migas={[{ href: "/", texto: "Inicio" }, { texto: "El taller" }]}>
        <div className="flex flex-wrap items-center gap-x-12 gap-y-5">
          <div className="flex flex-[1_1_360px] flex-col gap-3.5">
            <h1 className="m-0 font-titulo text-h1-interior leading-none font-bold">El taller</h1>
            {entradilla && <p className="m-0 text-xl leading-[1.45] font-bold">{entradilla}</p>}
          </div>
          <Pose
            pose="bici"
            preload
            sizes="(min-width: 640px) 420px, 90vw"
            className="w-full max-w-[420px] flex-[1_1_280px] rounded-[18px] border-3 border-texto bg-fondo"
          />
        </div>
      </CabeceraInterior>

      {(historia.length > 0 || empresa.imagenes.length > 0) && (
        <section aria-labelledby="t-historia" className="px-[clamp(16px,4vw,40px)] py-[52px]">
          <div className="contenedor flex flex-wrap items-start gap-x-14 gap-y-10">
            {historia.length > 0 && (
              <div className="flex flex-[1_1_360px] flex-col gap-4 text-[19px] leading-[1.6]">
                <h2 id="t-historia" className="h2-ficha text-primario">
                  Quién viene a su casa
                </h2>
                {historia.map((p) => (
                  <p key={p} className="m-0">
                    {p}
                  </p>
                ))}
              </div>
            )}
            {empresa.imagenes.length > 0 && (
              <ul
                className="m-0 grid flex-[1_1_380px] list-none grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-x-[22px] gap-y-[26px] p-0"
              >
                {empresa.imagenes.map((img, i) => (
                  <li key={img.src}>
                    <Cartel como="figure" giro={GIROS_FOTO[i % GIROS_FOTO.length]} celo="izquierdo" className="m-0 bg-superficie px-2.5 pt-2.5 pb-3.5">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={600}
                        height={450}
                        quality={90}
                        sizes="(min-width: 1024px) 280px, (min-width: 520px) 45vw, 90vw"
                        className="block aspect-[4/3] h-auto w-full object-cover"
                      />
                      {PIE_FOTO[img.src] && <figcaption className="mt-2.5 font-titulo text-lg font-semibold">{PIE_FOTO[img.src]}</figcaption>}
                    </Cartel>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {garantias.length > 0 && (
        <section aria-labelledby="t-gar" className="border-t-4 border-texto bg-primario px-[clamp(16px,4vw,40px)] py-[52px]">
          <div className="contenedor flex flex-wrap items-center gap-x-12 gap-y-[30px]">
            <Pose
              pose="pulgar"
              sizes="(min-width: 640px) 380px, 90vw"
              className="asoma-y w-full max-w-[380px] flex-[1_1_260px] rounded-[18px] border-3 border-texto bg-persiana"
            />
            <div className="flex flex-[1_1_380px] flex-col gap-4">
              <h2 id="t-gar" className="h2-ficha text-white">
                Lo que ponemos en los carteles, lo cumplimos
              </h2>
              <ul className="m-0 flex list-none flex-col gap-4 p-0">
                {garantias.map((g, i) => (
                  <Cartel key={g} como="li" giro={GIROS_GARANTIA[i % GIROS_GARANTIA.length]} celo="ninguno" pega={false} className="bg-superficie px-[18px] py-3.5">
                    <p className="m-0 text-xl font-black tracking-[.03em] uppercase">{TITULO_GARANTIA[g] ?? g}</p>
                    {DETALLE_GARANTIA[g] && <p className="mt-1 mb-0 text-[17px]">{DETALLE_GARANTIA[g]}</p>}
                  </Cartel>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <Cierre titulo="¿Le hace falta un manitas?" telefono={contacto.telefono}>
        <Llamar telefono={contacto.telefono}>Llamar ahora</Llamar>
        <WhatsApp numero={contacto.whatsapp} mensaje={mensajeInicio(contacto)} />
      </Cierre>
    </main>
  );
}
