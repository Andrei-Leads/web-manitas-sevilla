import type { Pregunta } from "@andrei-leads/core";

/**
 * «Preguntas de los vecinos» (ServicioCarpinteria.dc.html): `<details name>` sobre el cristal,
 * una abierta a la vez y la primera abierta. Sin JavaScript. Sin preguntas, no existe.
 */
export function Preguntas({ preguntas }: { preguntas: readonly Pregunta[] }) {
  if (preguntas.length === 0) return null;
  return (
    <section aria-labelledby="t-faq" className="border-t-4 border-texto bg-cristal px-[clamp(16px,4vw,40px)] py-[52px]">
      <div className="mx-auto flex max-w-[820px] flex-col gap-3.5">
        <h2 id="t-faq" className="h2-ficha mb-2 text-primario">
          Preguntas de los vecinos
        </h2>
        {preguntas.map((p, i) => (
          <details key={p.pregunta} name="faq" open={i === 0} className="border-[2.5px] border-texto bg-superficie">
            <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-lg font-black">
              {p.pregunta}
              <span aria-hidden="true" className="mas flex-none font-titulo text-[30px] leading-none">
                +
              </span>
            </summary>
            <p className="m-0 px-4 pb-4 text-[17px] leading-normal">{p.respuesta}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
