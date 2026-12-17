import type { Metadata } from "next";
import Link from "next/link";

import { Llamar, WhatsApp } from "@/components/Botones";
import { Pose } from "@/components/Pose";
import { MENSAJE_NO_ENCONTRADA } from "@/lib/mensajes";
import config from "@/site.config";

// Next ya pone noindex en todo 404; así no hereda el robots ni el canonical «/» del layout.
export const metadata: Metadata = { title: "Página no encontrada", robots: null, alternates: { canonical: null } };

const ENLACES = [
  { href: "/", texto: "Ir al inicio" },
  { href: "/servicios", texto: "Ver los arreglos" },
  { href: "/contacto", texto: "Contacto" },
];

/** 404 (NoEncontrada.dc.html): el monigote rascándose la cabeza. */
export default function NotFound() {
  const { contacto } = config;
  return (
    <main>
      <section className="lamas px-[clamp(16px,4vw,40px)] pt-9 pb-14">
        <div className="mx-auto flex max-w-[1100px] flex-wrap items-center gap-x-12 gap-y-6">
          <Pose
            pose="rascandose"
            preload
            sizes="(min-width: 640px) 480px, 90vw"
            className="w-full max-w-[480px] flex-[1_1_280px] rounded-[20px] border-3 border-texto bg-fondo"
          />
          <div className="flex flex-[1_1_360px] flex-col gap-4">
            <h1 className="m-0 font-titulo text-h1-interior leading-none font-bold">Uy, esto no lo encontramos… y mire que buscamos</h1>
            <p className="m-0 text-[19px] leading-[1.45] font-bold">
              Esta página no existe o se ha movido. Pero el Manitas sí está: llámelo y se lo arregla.
            </p>
            <ul className="m-0 flex list-none flex-wrap gap-x-[22px] gap-y-2.5 p-0 text-lg font-black">
              {ENLACES.map((e) => (
                <li key={e.href}>
                  <Link href={e.href} className="inline-flex min-h-11 items-center text-texto underline decoration-2 underline-offset-4">
                    {e.texto}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Llamar telefono={contacto.telefono} />
              <WhatsApp numero={contacto.whatsapp} mensaje={MENSAJE_NO_ENCONTRADA}>
                Escribir por WhatsApp
              </WhatsApp>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
