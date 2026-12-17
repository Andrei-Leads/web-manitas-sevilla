import type { CSSProperties, ElementType, ReactNode } from "react";

import { cn } from "@/lib/utils";

type Props = {
  /** Etiqueta del cartel (`article`, `figure`, `div`, `li`…). */
  como?: ElementType;
  /** Giro del papel (p. ej. "-1.5deg"). Se endereza al pasar el ratón. */
  giro?: string;
  /** Trozos de celo arriba: los dos, solo el izquierdo o solo el derecho. */
  celo?: "dos" | "izquierdo" | "derecho" | "ninguno";
  /** Giros de los dos trozos de celo (canvas: −8° / 8° por defecto). */
  giroCelo?: [string, string];
  /** Se «pega» al cristal al entrar en pantalla (animation-timeline: view()). */
  pega?: boolean;
  id?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
} & Record<`aria-${string}`, string | undefined>;

/**
 * Papel pegado al cristal con celo (pieza «cartel» del canvas): borde de tinta, un giro pequeño,
 * se endereza al pasar y se pega al entrar en pantalla. Sin JavaScript.
 */
export function Cartel({ como: Como = "div", giro = "0deg", celo = "dos", giroCelo = ["-8deg", "8deg"], pega = true, id, className, style, children, ...aria }: Props) {
  return (
    <Como id={id} className={cn("cartel", pega && "pega", className)} style={{ "--giro": giro, ...style } as CSSProperties} {...aria}>
      {(celo === "dos" || celo === "izquierdo") && <span aria-hidden="true" className="celo left-4" style={{ rotate: giroCelo[0] }} />}
      {(celo === "dos" || celo === "derecho") && <span aria-hidden="true" className="celo right-4" style={{ rotate: giroCelo[1] }} />}
      {children}
    </Como>
  );
}
