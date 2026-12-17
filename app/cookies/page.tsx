import type { Metadata } from "next";
import { PoliticaCookies, metadatosPagina } from "@andrei-leads/core";

import { LecturaLegal } from "@/components/secciones/LecturaLegal";
import config from "@/site.config";

export const metadata: Metadata = metadatosPagina(config, { ruta: "/cookies", titulo: "Política de cookies", indexable: false });

// El <h1> y el texto los pone core: aquí solo van las migas y la columna de lectura.
export default function Page() {
  return (
    <LecturaLegal texto="Política de cookies">
      <PoliticaCookies config={config} />
    </LecturaLegal>
  );
}
