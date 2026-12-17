import type { ReactNode } from "react";

import { Migas } from "@/components/Migas";

/**
 * Columna de lectura de las legales (Legal.dc.html). El <h1> y el texto los pone core;
 * aquí solo van las migas y el ancho de 760 px.
 */
export function LecturaLegal({ texto, children }: { texto: string; children: ReactNode }) {
  return (
    <main className="lectura-legal px-[clamp(16px,4vw,40px)] pt-8 pb-16">
      <div className="mx-auto flex max-w-[760px] flex-col gap-4">
        <Migas migas={[{ href: "/", texto: "Inicio" }, { texto }]} />
        {children}
      </div>
    </main>
  );
}
