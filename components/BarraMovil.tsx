import Link from "next/link";
import { BotonLlamada, BotonWhatsApp, LogoWhatsApp } from "@andrei-leads/core";

import { CerrarMenu } from "@/components/base/CerrarMenu";
import { Llamar, WhatsApp } from "@/components/Botones";
import { IconoMenu, IconoTelefono } from "@/components/Iconos";
import { mensajeInicio } from "@/lib/mensajes";
import { MENU } from "@/lib/navegacion";
import { telefonoTres } from "@/lib/telefono";
import config from "@/site.config";

const ID_MENU = "menu";
const CELDA =
  "flex min-h-16 items-center justify-center gap-2 font-titulo text-[19px] font-bold text-fondo no-underline hover:text-fondo focus-visible:-outline-offset-[6px]";

/**
 * Barra móvil [Menú] [Llamar] [WhatsApp] (Barra.dc.html), pieza BarraMovil del registro en su
 * variante combinada: azul con iconos crema, entra desde abajo al cargar. Sin `whatsapp`, queda
 * [Menú] [Llamar]. El menú es el MenuPopover del registro: API `popover` nativa (abre y cierra
 * sin JavaScript, con Esc o tocando fuera); la isla CerrarMenu lo cierra al pulsar un enlace.
 */
export function BarraMovil() {
  const { contacto } = config;
  const mensaje = mensajeInicio(contacto);
  return (
    <>
      <nav
        aria-label="Acciones rápidas"
        className={`barra fixed inset-x-0 bottom-0 z-30 grid border-t-4 border-texto bg-primario pb-[env(safe-area-inset-bottom)] lg:hidden ${
          contacto.whatsapp ? "grid-cols-[1fr_1.25fr_1.25fr]" : "grid-cols-[1fr_2.5fr]"
        }`}
      >
        <button type="button" popoverTarget={ID_MENU} className={`${CELDA} flex-col gap-0.5 border-r-2 border-noche text-[15px] font-semibold`}>
          <IconoMenu />
          Menú
        </button>
        <BotonLlamada telefono={contacto.telefono} className={`${CELDA} ${contacto.whatsapp ? "border-r-2 border-noche" : ""}`}>
          <IconoTelefono />
          Llamar
          <span className="sr-only"> al {telefonoTres(contacto.telefono)}</span>
        </BotonLlamada>
        {contacto.whatsapp && (
          <BotonWhatsApp numero={contacto.whatsapp} mensaje={mensaje} className={CELDA}>
            <LogoWhatsApp size={22} />
            WhatsApp
          </BotonWhatsApp>
        )}
      </nav>

      <nav
        id={ID_MENU}
        popover="auto"
        aria-label="Menú"
        className="menu-panel flex-col gap-3 border-3 border-texto bg-fondo p-3 text-texto shadow-dura backdrop:bg-texto/40"
      >
        <ul className="flex flex-col">
          {[{ href: "/", texto: "Inicio" }, ...MENU].map((e) => (
            <li key={e.href} className="border-b-2 border-dashed border-texto last:border-b-0">
              <Link href={e.href} className="flex min-h-14 items-center justify-between px-3 font-titulo text-[22px] font-semibold text-texto no-underline hover:text-texto">
                {e.texto}
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-2.5">
          <Llamar telefono={contacto.telefono} />
          <WhatsApp numero={contacto.whatsapp} mensaje={mensaje} />
        </div>
        <button
          type="button"
          popoverTarget={ID_MENU}
          popoverTargetAction="hide"
          className="min-h-11 font-extrabold underline underline-offset-4"
        >
          Cerrar
        </button>
      </nav>
      <CerrarMenu idMenu={ID_MENU} />
    </>
  );
}
