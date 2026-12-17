import Link from "next/link";
import type { Servicio } from "@andrei-leads/core";

import { Cartel } from "@/components/Cartel";
import { IconoServicio } from "@/components/Pose";
import { SLUG_DESTACADO } from "@/lib/textos";

const GIROS = ["-1.2deg", "1deg", "-0.6deg", "1.3deg"];
const COMODIN = "manitas-para-todo";

/**
 * Cuatro carteles del escaparate (ServicioCarpinteria.dc.html): el destacado, los dos que
 * siguen a este en la lista y «Manitas para todo» al final, sin repetir ni incluir el actual.
 */
function elegir(servicios: readonly Servicio[], actual: string): Servicio[] {
  const todos = [...servicios];
  const i = Math.max(0, todos.findIndex((s) => s.slug === actual));
  const siguientes = [...todos.slice(i), ...todos.slice(0, i)];
  const orden = [
    ...todos.filter((s) => s.slug === SLUG_DESTACADO),
    ...siguientes.filter((s) => s.slug !== SLUG_DESTACADO && s.slug !== COMODIN).slice(0, 2),
    ...todos.filter((s) => s.slug === COMODIN),
    ...todos,
  ];
  return [...new Map(orden.filter((s) => s.slug !== actual).map((s) => [s.slug, s])).values()].slice(0, 4);
}

export function OtrosCarteles({ servicios, actual }: { servicios: readonly Servicio[]; actual: string }) {
  const lista = elegir(servicios, actual);
  if (lista.length === 0) return null;
  return (
    <section aria-labelledby="t-otros" className="border-t-4 border-texto px-[clamp(16px,4vw,40px)] py-[52px]">
      <div className="contenedor">
        <h2 id="t-otros" className="h2-ficha mb-[26px] text-primario">
          Otros carteles del escaparate
        </h2>
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-6 p-0">
          {lista.map((s, i) => (
            <Cartel key={s.slug} como="li" giro={GIROS[i % GIROS.length]} celo="izquierdo" giroCelo={["-7deg", "7deg"]} pega={false} className="bg-superficie">
              <Link href={`/servicios/${s.slug}`} className="flex min-h-11 items-center gap-3 px-3.5 py-4 text-texto no-underline">
                <IconoServicio slug={s.slug} tamano={44} />
                <span className="font-titulo text-xl leading-[1.05] font-bold">{s.titulo}</span>
              </Link>
            </Cartel>
          ))}
        </ul>
      </div>
    </section>
  );
}
