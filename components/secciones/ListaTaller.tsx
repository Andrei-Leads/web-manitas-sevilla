import { Fila, Llamar, WhatsApp } from "@/components/Botones";
import { Cartel } from "@/components/Cartel";
import { Pose } from "@/components/Pose";
import { mensajeInicio } from "@/lib/mensajes";
import { LISTA_TALLER } from "@/lib/textos";
import config from "@/site.config";

/**
 * «La lista del Taller de arreglos a domicilio» (ListaTaller.dc.html): réplica del cartel del
 * escaparate, con el monigote rascándose la cabeza y «¿No está en la lista?».
 */
export function ListaTaller() {
  const { contacto } = config;
  return (
    <section aria-labelledby="t-lista" className="px-[clamp(14px,4vw,40px)] pt-5 pb-14">
      <Cartel giro=".6deg" giroCelo={["-7deg", "6deg"]} className="mx-auto max-w-[760px] border-3 px-[clamp(14px,3vw,30px)] pt-[22px] pb-[26px]">
        <div className="mb-[18px] flex flex-wrap items-center gap-3 border-b-3 border-texto pb-4">
          <Pose pose="rascandose" sizes="190px" className="asoma-y w-[190px] flex-none border-[2.5px] border-texto bg-persiana" />
          <div className="flex-[1_1_200px]">
            <p className="m-0 mb-1 text-[13px] font-black tracking-[.16em]">LA LISTA DEL</p>
            <h2 id="t-lista" className="m-0 font-titulo text-[clamp(2rem,1.6rem+2vw,3rem)] leading-none font-bold">
              Taller de arreglos a domicilio
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,150px),1fr))] gap-3">
          {LISTA_TALLER.map((columna) => (
            <ul key={columna[0]} className="m-0 flex list-none flex-col gap-1.5 border-2 border-texto bg-gris-lista px-4 py-3.5">
              {columna.map((x) => (
                <li key={x} className="text-[17px] leading-[1.2] font-extrabold">
                  {x}
                </li>
              ))}
            </ul>
          ))}
        </div>
        <p className="mt-[22px] mb-0 text-center font-titulo text-2xl leading-[1.15] font-bold">¿No está en la lista? Pregúntenos: seguro que también.</p>
        <Fila className="mt-4 justify-center">
          <Llamar telefono={contacto.telefono}>Preguntar por teléfono</Llamar>
          <WhatsApp numero={contacto.whatsapp} mensaje={mensajeInicio(contacto)}>
            Preguntar por WhatsApp
          </WhatsApp>
        </Fila>
      </Cartel>
    </section>
  );
}
