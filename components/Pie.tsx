import Image from "next/image";
import Link from "next/link";
import { enlacesLegales } from "@andrei-leads/core";

import { TELEFONO_TALLER, telefonoTres } from "@/lib/telefono";
import config from "@/site.config";

/** Pie = la acera azul (Pie.dc.html): monigote mini, los dos teléfonos, dirección y legales de core. */
export function Pie() {
  const { negocio, contacto } = config;
  const { direccion } = contacto;
  const telefonos = [TELEFONO_TALLER, contacto.telefono].filter((t, i, a) => a.indexOf(t) === i);
  return (
    <footer className="border-t-4 border-texto bg-primario text-white">
      <div className="contenedor relleno-x flex flex-wrap items-start justify-between gap-x-12 gap-y-7 pt-9 pb-7">
        <div className="flex items-center gap-3.5">
          <Image src="/marca/monigote-mini.svg" alt="" width={64} height={57} unoptimized className="rounded-full border-3 border-texto bg-fondo p-[5px]" />
          <div>
            <p className="font-titulo text-[26px] leading-none font-bold">{negocio.nombre}</p>
            <p className="mt-1.5 text-[15px] text-fondo">Carpintero, persianero y manitas a domicilio</p>
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          {telefonos.map((t) => (
            <a key={t} href={`tel:${t}`} className="font-titulo text-[30px] font-bold text-white tabular-nums no-underline hover:text-white hover:underline">
              {telefonoTres(t)}
            </a>
          ))}
          <span className="text-[15px] text-fondo">
            {direccion.calle.replace(/^Calle /, "C/ ")} · {direccion.cp} {direccion.ciudad}
          </span>
        </div>
        <nav aria-label="Legal" className="flex flex-col text-[15px]">
          {enlacesLegales.map((e) => (
            <Link key={e.href} href={e.href} className="inline-flex min-h-11 items-center text-fondo underline underline-offset-[3px] hover:text-white">
              {e.texto}
            </Link>
          ))}
        </nav>
      </div>
      <p className="border-t-2 border-noche px-[clamp(16px,4vw,40px)] py-3.5 text-center text-[13px] text-fondo">Arreglos a domicilio en {contacto.direccion.ciudad}</p>
    </footer>
  );
}
