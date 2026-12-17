import Link from "next/link";
import { Fragment } from "react";

export type Miga = { href?: string; texto: string };

/** Migas de pan de las páginas interiores (canvas: «Inicio › Arreglos › …»). La última es la actual. */
export function Migas({ migas }: { migas: readonly Miga[] }) {
  return (
    <nav aria-label="Migas" className="flex flex-wrap gap-1.5 text-[14.5px] font-bold">
      {migas.map((m, i) => (
        <Fragment key={m.texto}>
          {i > 0 && <span aria-hidden="true">›</span>}
          {m.href ? (
            <Link href={m.href} className="text-texto underline underline-offset-3">
              {m.texto}
            </Link>
          ) : (
            <span aria-current="page">{m.texto}</span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
