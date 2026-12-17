import type { ReactNode } from "react";

import { TelefonoPintado } from "@/components/Botones";

/**
 * Cierre de las páginas interiores (canvas: «¿Tiene un mueble que arreglar?»): persiana, título,
 * el teléfono pintado en grande y la fila de botones.
 */
export function Cierre({ titulo, telefono, children }: { titulo: string; telefono: string; children: ReactNode }) {
  return (
    <section aria-labelledby="t-cierre" className="lamas border-t-4 border-texto px-[clamp(16px,4vw,40px)] py-[52px]">
      <div className="mx-auto flex max-w-[900px] flex-col items-center gap-[18px] text-center">
        <h2 id="t-cierre" className="h2-ficha">
          {titulo}
        </h2>
        <TelefonoPintado telefono={telefono} />
        <div className="flex flex-wrap justify-center gap-3">{children}</div>
      </div>
    </section>
  );
}
