import type { Metadata } from "next";
import { Fredoka, Nunito_Sans } from "next/font/google";
import { Analitica, AvisoCookies, crearMetadatos, DatosEstructurados, estiloMarca } from "@andrei-leads/core";

import "./globals.css";
import { BarraMovil } from "@/components/BarraMovil";
import { Cabecera } from "@/components/Cabecera";
import { Pie } from "@/components/Pie";
import config from "@/site.config";

// next/font las descarga en el build y las sirve desde la propia web (sin peticiones a Google).
// Las dos son variables: sin lista de pesos.
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", display: "swap" });
const nunito = Nunito_Sans({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });

export const metadata: Metadata = crearMetadatos(config);

/**
 * Cabecera (el rótulo), pie (la acera) y barra móvil en todas las páginas. Por debajo de 1024 px,
 * el <body> reserva la altura de la barra (64 px + 4 px de borde + área segura).
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" style={estiloMarca(config)} className={`${fredoka.variable} ${nunito.variable}`}>
      <body className="pb-[calc(68px+env(safe-area-inset-bottom))] lg:pb-0">
        <DatosEstructurados config={config} />
        <Analitica config={config} />
        <AvisoCookies config={config} />
        <Cabecera />
        {children}
        <Pie />
        <BarraMovil />
      </body>
    </html>
  );
}
