import type { Resena } from "@andrei-leads/core";

import { Cartel } from "@/components/Cartel";
import { giro } from "@/lib/textos";

const FUENTE: Record<NonNullable<Resena["fuente"]>, string> = { google: "Reseña de Google", web: "Reseña de la web", otra: "Reseña" };

/** Una reseña como nota pegada (papel crema, celo, letra de cartel). La nota crece, nunca se corta. */
export function NotaResena({ resena, giro: g, compacta }: { resena: Resena; giro: string; compacta?: boolean }) {
  return (
    <Cartel
      como="figure"
      giro={g}
      celo={compacta ? "derecho" : "izquierdo"}
      giroCelo={["-6deg", "6deg"]}
      pega={!compacta}
      className="m-0 flex flex-col gap-3 bg-papel px-5 pt-[26px] pb-[18px]"
    >
      <blockquote className="m-0 text-[17px] leading-normal font-semibold">«{resena.texto}»</blockquote>
      <figcaption className="mt-auto flex items-center justify-between gap-2 text-base font-black">
        <span>{resena.autor}</span>
        {resena.fuente && <span className="text-[13px] font-bold text-texto-suave">{FUENTE[resena.fuente]}</span>}
      </figcaption>
    </Cartel>
  );
}

/** «Lo que dicen los vecinos» (Main.dc.html): notas sobre azul. Sin reseñas, la sección no existe. */
export function Resenas({ resenas }: { resenas: readonly Resena[] }) {
  if (resenas.length === 0) return null;
  return (
    <section aria-labelledby="t-res" className="border-t-4 border-texto bg-primario px-[clamp(16px,4vw,40px)] pt-14 pb-16">
      <div className="contenedor">
        <h2 id="t-res" className="h2 mb-[34px] text-white">
          Lo que dicen los vecinos
        </h2>
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] items-start gap-x-7 gap-y-[34px] p-0">
          {resenas.map((r, i) => (
            <li key={r.autor + i}>
              <NotaResena resena={r} giro={["-1.4deg", "1.1deg", "-0.6deg"][i % 3] ?? giro(i)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
