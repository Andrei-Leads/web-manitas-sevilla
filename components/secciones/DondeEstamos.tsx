import Image from "next/image";
import { formatearHorario, MapaGoogle, urlComoLlegar } from "@andrei-leads/core";

import { Cartel } from "@/components/Cartel";
import config from "@/site.config";

const DIAS_SEMANA = ["lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo"] as const;

/**
 * «Dónde estamos» (Main.dc.html y Contacto.dc.html): la foto real del taller como polaroid, la
 * dirección, el horario (los días sin franja salen como «Cerrado») y el mapa de Google de core,
 * que solo se carga con las cookies aceptadas en AvisoCookies (o tras pulsar «Ver mapa»).
 */
export function DondeEstamos() {
  const { contacto } = config;
  const { direccion } = contacto;
  const lineas = formatearHorario(contacto.horario);
  const abiertos = new Set(contacto.horario.flatMap((f) => f.dias));
  const cerrado = DIAS_SEMANA.filter((d) => !abiertos.has(d));
  const foto = config.empresa.imagenes.find((i) => i.src.includes("local-coche")) ?? config.empresa.imagenes[0];

  return (
    <section aria-labelledby="t-donde" className="border-t-4 border-texto px-[clamp(16px,4vw,40px)] py-14">
      <div className="contenedor flex flex-wrap items-start gap-x-12 gap-y-[34px]">
        <div className="flex flex-[1_1_320px] flex-col gap-5">
          <h2 id="t-donde" className="h2 text-primario">
            Dónde estamos
          </h2>
          {foto && (
            <Cartel como="figure" giro="-1.5deg" celo="ninguno" pega={false} className="m-0 w-[min(100%,380px)] self-start p-2.5 pb-3">
              <Image
                src={foto.src}
                alt={foto.alt}
                width={760}
                height={507}
                sizes="(min-width: 420px) 360px, 90vw"
                quality={90}
                className="block aspect-[3/2] h-auto w-full object-cover"
              />
              <figcaption className="mt-2 text-[15px] font-extrabold">El taller, con el coche en la puerta</figcaption>
            </Cartel>
          )}
          <address className="text-[19px] leading-[1.45] font-bold not-italic">
            {direccion.calle}
            <br />
            {direccion.cp} {direccion.ciudad}
          </address>
          <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[17px]">
            {lineas.map((l) => (
              <div key={l.dias} className="contents">
                <dt className="font-extrabold">{l.dias}</dt>
                <dd className="m-0 tabular-nums">{l.horas}</dd>
              </div>
            ))}
            {cerrado.length === 1 && cerrado[0] === "domingo" && (
              <div className="contents">
                <dt className="font-extrabold">Domingo</dt>
                <dd className="m-0">Cerrado</dd>
              </div>
            )}
          </dl>
          <a
            href={urlComoLlegar(contacto)}
            className="inline-flex min-h-11 items-center self-start text-lg font-extrabold text-primario underline underline-offset-4 hover:text-noche"
          >
            Cómo llegar
          </a>
        </div>
        <div className="flex-[1_1_340px]">
          <MapaGoogle
            config={config}
            className="aspect-[4/3] rounded-md border-3 border-texto bg-cristal"
            classNameBoton="btn btn-cartel bg-superficie"
          />
        </div>
      </div>
    </section>
  );
}
