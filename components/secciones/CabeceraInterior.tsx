import type { ReactNode } from "react";

import { type Miga, Migas } from "@/components/Migas";

/**
 * Cabecera de las páginas interiores (Servicios, ServicioCarpinteria, Contacto…): la persiana
 * dentro del marco azul de la puerta, con las migas encima. El contenido lo pone cada página.
 */
export function CabeceraInterior({ migas, children }: { migas: readonly Miga[]; children: ReactNode }) {
  return (
    <section className="lamas border-b-4 border-texto">
      <div className="contenedor marco-puerta flex flex-col gap-[18px] px-[clamp(14px,4vw,40px)] pt-[22px] pb-[34px]">
        <Migas migas={migas} />
        {children}
      </div>
    </section>
  );
}
