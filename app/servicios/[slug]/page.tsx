import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buscarServicio, metadatosServicio, otrosServicios, parametrosServicios, pasosProceso, type Servicio } from "@andrei-leads/core";

import { Llamar, WhatsApp } from "@/components/Botones";
import { Cartel } from "@/components/Cartel";
import { IconoServicio } from "@/components/Pose";
import { CabeceraInterior } from "@/components/secciones/CabeceraInterior";
import { Cierre } from "@/components/secciones/Cierre";
import { OtrosCarteles } from "@/components/secciones/OtrosCarteles";
import { Pasos } from "@/components/secciones/Pasos";
import { Preguntas } from "@/components/secciones/Preguntas";
import { NotaResena } from "@/components/secciones/Resenas";
import { mensajeDeServicio } from "@/lib/mensajes";
import { EXTRA_SERVICIO } from "@/lib/textos";
import config from "@/site.config";

// Un slug que no existe da 404 desde la primera petición (kit AGENTS.md §11, «falso 404»).
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return parametrosServicios(config);
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return metadatosServicio(config, slug);
}

/** Entradilla de la cabecera: la del canvas, o los párrafos de `contenido`, o la descripción. */
function entradilla(servicio: Servicio): string[] {
  const extra = EXTRA_SERVICIO[servicio.slug]?.entradilla;
  if (extra) return [extra];
  return servicio.contenido.length > 0 ? servicio.contenido : [servicio.descripcion];
}

/** Página de cada arreglo (ServicioCarpinteria.dc.html). */
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const servicio = buscarServicio(config, slug);
  if (!servicio) notFound();

  const { contacto, resenas } = config;
  const extra = EXTRA_SERVICIO[servicio.slug] ?? {};
  const queHacemos = extra.queHacemos ?? servicio.incluye;
  const pasos = pasosProceso(config.proceso, "urgencias").map((p) => p.titulo);
  if (extra.primerPaso) pasos[0] = extra.primerPaso;
  const resena = extra.resena ? resenas.find((r) => r.autor === extra.resena) : undefined;
  const mensaje = mensajeDeServicio(servicio);
  const textoFoto = extra.textoFoto ?? "Mándenos una foto";

  return (
    <main>
      <CabeceraInterior
        migas={[{ href: "/", texto: "Inicio" }, { href: "/servicios", texto: "Arreglos" }, { texto: servicio.titulo }]}
      >
        <div className="flex flex-wrap items-center gap-x-11 gap-y-5">
          <IconoServicio
            slug={servicio.slug}
            tamano={150}
            className="h-auto w-[clamp(110px,20vw,190px)] -rotate-3 rounded-3xl border-3 border-texto bg-fondo p-3.5"
          />
          <div className="flex flex-[1_1_340px] flex-col gap-3.5">
            <h1 className="m-0 font-titulo text-h1-interior leading-none font-bold">{servicio.titulo}</h1>
            {entradilla(servicio).map((p) => (
              <p key={p} className="m-0 text-[19px] leading-[1.45] font-bold">
                {p}
              </p>
            ))}
            <div className="flex flex-wrap gap-3">
              <Llamar telefono={contacto.telefono} />
              <WhatsApp numero={contacto.whatsapp} mensaje={mensaje}>
                {textoFoto}
              </WhatsApp>
            </div>
          </div>
        </div>
      </CabeceraInterior>

      <section aria-labelledby="t-que" className="px-[clamp(16px,4vw,40px)] py-[52px]">
        <div className="contenedor flex flex-wrap items-start gap-x-14 gap-y-10">
          <Cartel giro="-.8deg" className="relative flex-[1_1_340px] bg-superficie px-5 py-6">
            <h2 id="t-que" className="h2-ficha mb-4">
              Qué hacemos
            </h2>
            <ul className="lista-monigote m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))] gap-x-5 gap-y-2.5 p-0 text-lg leading-[1.3] font-extrabold">
              {queHacemos.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
            {extra.nota && (
              <p className="mt-[18px] mb-0 border-t-2 border-dashed border-texto pt-3.5 font-titulo text-xl font-semibold">{extra.nota}</p>
            )}
          </Cartel>
          <div className="flex flex-[1_1_320px] flex-col gap-[18px]">
            <h2 className="h2-ficha text-primario">Cómo va</h2>
            <Pasos pasos={pasos} />
            {resena && (
              <div className="mt-2">
                <NotaResena resena={resena} giro="1deg" compacta />
              </div>
            )}
          </div>
        </div>
      </section>

      <Preguntas preguntas={servicio.preguntas} />
      <OtrosCarteles servicios={otrosServicios(config.servicios, servicio)} actual={servicio.slug} />

      <Cierre titulo={extra.cierre ?? "¿Le hace falta un manitas?"} telefono={contacto.telefono}>
        <Llamar telefono={contacto.telefono}>Llamar ahora</Llamar>
        <WhatsApp numero={contacto.whatsapp} mensaje={mensaje}>
          {textoFoto}
        </WhatsApp>
      </Cierre>
    </main>
  );
}
