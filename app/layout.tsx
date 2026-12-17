import type { Metadata } from "next";
import { Fredoka, Nunito_Sans } from "next/font/google";
import { Analitica, AvisoCookies, crearMetadatos, DatosEstructurados, estiloMarca } from "@andrei-leads/core";

import "./globals.css";
import config from "@/site.config";

// next/font las descarga en el build y las sirve desde la propia web (sin peticiones a Google).
// Las dos son variables: sin lista de pesos.
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", display: "swap" });
const nunito = Nunito_Sans({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });

export const metadata: Metadata = crearMetadatos(config);

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" style={estiloMarca(config)} className={`${fredoka.variable} ${nunito.variable}`}>
      <body>
        <DatosEstructurados config={config} />
        <Analitica config={config} />
        <AvisoCookies config={config} />
        {children}
      </body>
    </html>
  );
}
