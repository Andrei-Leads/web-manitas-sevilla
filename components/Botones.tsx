import type { ReactNode } from "react";
import { BotonLlamada, BotonWhatsApp, LogoWhatsApp } from "@andrei-leads/core";

import { IconoTelefono } from "@/components/Iconos";
import { telefonoTres } from "@/lib/telefono";
import { cn } from "@/lib/utils";

/*
 * Variantes de botón del canvas (Sistema · Botones y estados). Todos son BotonLlamada o
 * BotonWhatsApp de core; aquí solo se decide el aspecto. Estados en globals.css y persiana.css.
 */

/** boton-llamar: azul relleno con sombra dura. Sin `children`, el número de tres en tres. */
export function Llamar({ telefono, children, compacto, className }: { telefono: string; children?: ReactNode; compacto?: boolean; className?: string }) {
  return (
    <BotonLlamada telefono={telefono} className={cn("btn btn-azul", compacto && "btn-compacto", className)}>
      <IconoTelefono />
      {children ?? telefonoTres(telefono)}
    </BotonLlamada>
  );
}

/** boton-whatsapp: crema con borde de tinta, el secundario en todas partes. */
export function WhatsApp({
  numero,
  mensaje,
  children = "Mándenos una foto por WhatsApp",
  compacto,
  className,
}: {
  numero?: string;
  mensaje: string;
  children?: ReactNode;
  compacto?: boolean;
  className?: string;
}) {
  if (!numero) return null;
  return (
    <BotonWhatsApp numero={numero} mensaje={mensaje} className={cn("btn btn-crema", compacto && "btn-compacto", className)}>
      <LogoWhatsApp size={22} />
      {children}
    </BotonWhatsApp>
  );
}

/** boton-telefono-pintado: el número gigante pintado en la persiana (es el BotonLlamada). */
export function TelefonoPintado({ telefono, className }: { telefono: string; className?: string }) {
  const visible = telefonoTres(telefono);
  return (
    <BotonLlamada telefono={telefono} className={cn("tel-pintado", className)}>
      <span className="sr-only">Llamar al </span>
      {visible}
    </BotonLlamada>
  );
}

/** Fila de botones (con hueco de 12 px y salto de línea). */
export function Fila({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex flex-wrap gap-3", className)}>{children}</div>;
}
