import Image from "next/image";
import Link from "next/link";

import { Llamar, WhatsApp } from "@/components/Botones";
import { mensajeInicio } from "@/lib/mensajes";
import { MENU } from "@/lib/navegacion";
import { TELEFONO_TALLER } from "@/lib/telefono";
import config from "@/site.config";

/**
 * Cabecera = el rótulo de la fachada (Cabecera.dc.html): banda naranja, mini del monigote y
 * «EL Manitas de Sevilla» en letras azules gordas. En escritorio, el menú, el fijo del taller y
 * WhatsApp; en móvil, solo el rótulo (el menú va en la barra de abajo).
 */
export function Cabecera() {
  const { contacto, negocio } = config;
  return (
    <header className="border-b-4 border-texto bg-persiana">
      <div className="contenedor relleno-x flex flex-wrap items-center justify-between gap-5 pt-3.5 pb-3">
        <Link href="/" aria-label={`${negocio.nombre}, inicio`} className="flex items-center gap-3 text-primario no-underline">
          <Image
            src="/marca/monigote-mini.svg"
            alt=""
            width={52}
            height={46}
            unoptimized
            className="flex-none rounded-full border-3 border-texto bg-fondo p-1"
          />
          <span className="flex flex-col gap-1">
            <span className="flex flex-wrap items-baseline gap-x-2 font-titulo leading-[.9] font-bold text-primario">
              <span className="text-[clamp(2.1rem,1.6rem+2vw,3.2rem)] tracking-[-0.01em] whitespace-nowrap">EL Manitas</span>
              <span className="text-[clamp(1.5rem,1.2rem+1vw,1.9rem)] whitespace-nowrap">de Sevilla</span>
            </span>
            <span className="font-titulo text-[clamp(11px,.6rem+.4vw,13px)] font-semibold tracking-[.12em] whitespace-nowrap text-texto">
              CARPINTERO ~ PERSIANERO ~ MANITAS
            </span>
          </span>
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-[22px] text-base font-extrabold lg:flex">
          {MENU.map((e) => (
            <Link key={e.href} href={e.href} className="text-texto no-underline hover:text-texto hover:underline hover:underline-offset-4">
              {e.texto}
            </Link>
          ))}
          <Llamar telefono={TELEFONO_TALLER} compacto />
          <WhatsApp numero={contacto.whatsapp} mensaje={mensajeInicio(contacto)} compacto>
            WhatsApp
          </WhatsApp>
        </nav>
      </div>
    </header>
  );
}
