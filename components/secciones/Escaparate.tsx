import Image from "next/image";
import Link from "next/link";
import { BotonLlamada, BotonWhatsApp, LogoWhatsApp, type Servicio } from "@andrei-leads/core";

import { Cartel } from "@/components/Cartel";
import { IconoServicio } from "@/components/Pose";
import { mensajeDeServicio } from "@/lib/mensajes";
import { TELEFONO_CALLE, TELEFONO_TALLER, telefonoTres } from "@/lib/telefono";
import { EXTRA_SERVICIO, FRASE_DUENO, giro, SLUG_DESTACADO } from "@/lib/textos";
import config from "@/site.config";

/** Botones de un cartel: «Ver más» y «Pedir por WhatsApp» (boton-cartel). */
function BotonesCartel({ servicio, whatsapp }: { servicio: Servicio; whatsapp?: string }) {
  return (
    <div className="flex flex-wrap gap-2.5">
      <Link href={`/servicios/${servicio.slug}`} className="btn btn-cartel">
        Ver más<span className="sr-only">: {servicio.titulo}</span>
      </Link>
      {whatsapp && (
        <BotonWhatsApp numero={whatsapp} mensaje={mensajeDeServicio(servicio)} className="btn btn-cartel btn-cartel-azul">
          <LogoWhatsApp size={18} />
          Pedir por WhatsApp
        </BotonWhatsApp>
      )}
    </div>
  );
}

/**
 * El escaparate (Escaparate.dc.html): marco azul de la puerta, persiana azul con el fijo del taller
 * y, en el cristal, un cartel por servicio. Arriba, el cartel central «El Manitas DE» y el de
 * Persianas, el que más piden. Con un solo servicio: cartel central + su cartel, sin rejilla.
 */
export function Escaparate() {
  const { contacto, servicios, resenas } = config;
  const destacado = servicios.find((s) => s.slug === SLUG_DESTACADO) ?? (servicios.length === 1 ? servicios[0] : undefined);
  const resto = servicios.filter((s) => s !== destacado);
  const extra = destacado ? EXTRA_SERVICIO[destacado.slug] : undefined;
  const autorCita = extra?.resena && resenas.some((r) => r.autor === extra.resena) ? extra.resena : undefined;

  return (
    <section aria-labelledby="t-escaparate" className="px-[clamp(10px,3vw,40px)] pb-12">
      <div className="contenedor border-3 border-t-0 border-texto bg-marco px-2 pb-2">
        <BotonLlamada
          telefono={TELEFONO_TALLER}
          className="lamas-azul -mx-2 mb-2 block border-b-3 border-texto px-3 py-3.5 text-center font-titulo text-[clamp(2rem,1.4rem+3vw,3.4rem)] leading-none font-bold tracking-[.06em] text-fondo tabular-nums no-underline hover:text-fondo"
        >
          <span className="sr-only">Llamar al </span>
          {telefonoTres(TELEFONO_TALLER)}
        </BotonLlamada>
        <div className="border-3 border-texto bg-cristal px-[clamp(14px,3vw,40px)] pt-[clamp(20px,4vw,44px)] pb-[clamp(28px,4vw,48px)]">
          <header className="mb-[30px] flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <h2 id="t-escaparate" className="h2 text-primario">
              El escaparate
            </h2>
            <p className="m-0 max-w-[440px] text-lg leading-[1.4] font-bold">
              Un cartel por arreglo, como en la puerta del taller. Si está aquí, lo hacemos. Si no está, también.
            </p>
          </header>

          <div className="mb-[34px] flex flex-wrap items-stretch gap-[30px]">
            {/* Cartel central, como el principal del escaparate real */}
            <Cartel como="article" giro="-1deg" aria-label="Cartel de El Manitas" className="flex flex-[1_1_320px] flex-col gap-2.5 border-3 px-[18px] pt-[22px] pb-[18px] text-center">
              <p className="m-0 font-titulo text-[40px] leading-none font-bold">
                El Manitas{" "}
                <span className="inline-block border-2 border-texto bg-persiana px-2 align-middle text-[26px]">DE</span>
              </p>
              <Image
                src="/marca/monigote-pulgar.svg"
                alt=""
                width={220}
                height={163}
                unoptimized
                className="h-auto w-[220px] self-center border-[2.5px] border-texto bg-persiana"
              />
              <p className="m-0 bg-texto px-2.5 py-1.5 text-xl font-black tracking-[.06em] text-white uppercase">Carpintería</p>
              <p className="m-0 bg-texto px-2.5 py-1.5 text-[15px] font-black tracking-[.06em] text-white uppercase">
                Arreglos a domicilio · Persianas
              </p>
              <p className="mt-1 font-titulo text-[clamp(1.6rem,1.3rem+1.2vw,2.2rem)] leading-[1.05] font-bold">Todo lo que usted necesite</p>
              <div className="flex flex-col items-center gap-0.5">
                <BotonLlamada telefono={TELEFONO_TALLER} className="font-titulo text-[32px] font-bold text-texto tabular-nums no-underline hover:text-texto">
                  <span className="sr-only">Llamar al </span>
                  {telefonoTres(TELEFONO_TALLER)}
                </BotonLlamada>
                <BotonLlamada telefono={TELEFONO_CALLE} className="inline-flex min-h-11 items-center text-xl font-extrabold text-texto tabular-nums no-underline hover:text-texto">
                  Móvil: {telefonoTres(TELEFONO_CALLE)}
                </BotonLlamada>
              </div>
              <p className="m-0 bg-texto px-2.5 py-1.5 text-[17px] font-black tracking-[.06em] text-white uppercase">Trabajos garantizados</p>
            </Cartel>

            {destacado && (
              <Cartel
                como="article"
                id={destacado.slug}
                giro="1.2deg"
                giroCelo={["-6deg", "9deg"]}
                aria-labelledby={`t-${destacado.slug}`}
                className="flex flex-[1_1_320px] flex-col gap-3.5 border-3 pb-5"
              >
                <div className="lamas flex items-center gap-3.5 border-b-3 border-texto px-[18px] pt-[22px] pb-[18px]">
                  <IconoServicio slug={destacado.slug} tamano={78} className="rounded-xl border-[2.5px] border-texto bg-fondo p-1" />
                  <div>
                    {destacado.slug === SLUG_DESTACADO && (
                      <p className="m-0 mb-1.5 inline-block bg-texto px-2 py-[3px] text-xs font-black tracking-[.12em] text-white">LO QUE MÁS NOS PIDEN</p>
                    )}
                    <h3 id={`t-${destacado.slug}`} className="m-0 font-titulo text-[38px] leading-none font-bold">
                      {destacado.titulo}
                    </h3>
                  </div>
                </div>
                <ul className="lista-monigote m-0 flex list-none flex-col gap-[9px] px-[18px] text-lg leading-[1.3] font-extrabold">
                  {destacado.incluye.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                {autorCita && extra?.citaCorta && (
                  <p className="mx-[18px] my-0 border-2 border-dashed border-texto bg-fondo px-3.5 py-3 text-[15.5px] leading-[1.45]">
                    {extra.citaCorta} <b>{autorCita}</b>
                  </p>
                )}
                <div className="mt-auto px-[18px]">
                  <BotonesCartel servicio={destacado} whatsapp={contacto.whatsapp} />
                </div>
              </Cartel>
            )}
          </div>

          {resto.length > 0 && (
            <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,270px),1fr))] gap-x-[26px] gap-y-8 p-0">
              {resto.map((s, i) => (
                <Cartel
                  key={s.slug}
                  como="li"
                  id={s.slug}
                  giro={giro(i)}
                  giroCelo={["-9deg", "7deg"]}
                  className="flex flex-col gap-3.5 px-[18px] pt-6 pb-[18px]"
                >
                  <div className="flex items-center gap-3">
                    <IconoServicio slug={s.slug} tamano={58} />
                    <h3 className="m-0 font-titulo text-2xl leading-[1.05] font-bold">{s.titulo}</h3>
                  </div>
                  {s.incluye.length > 0 && (
                    <ul className="lista-monigote m-0 flex list-none flex-col gap-[7px] p-0 text-base leading-[1.3] font-bold">
                      {s.incluye.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-auto pt-1">
                    <BotonesCartel servicio={s} whatsapp={contacto.whatsapp} />
                  </div>
                </Cartel>
              ))}
            </ul>
          )}

          <p className="mx-auto mt-10 mb-0 max-w-[820px] text-center font-titulo text-[clamp(1.3rem,1.1rem+.8vw,1.75rem)] leading-[1.25] font-semibold">
            {FRASE_DUENO}
          </p>
        </div>
      </div>
    </section>
  );
}
