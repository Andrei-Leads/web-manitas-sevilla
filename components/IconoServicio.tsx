import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * El Manitas: cada servicio con su herramienta dibujada (trazo de 24 px, estilo lucide), en lugar
 * de foto, en las miniaturas del configurador y en las tarjetas de servicios. Hace de «caja de
 * herramientas»: todas iguales, aunque unos servicios tengan foto y otros no. Decorativo.
 */
const TRAZOS: Record<string, ReactNode> = {
  persianas: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="1.5" />
      <path d="M3 7.5h18M3 11h18M3 14.5h18M12 14.5V21" />
      <path d="M18.5 3v9" />
      <circle cx="18.5" cy="13" r="1" />
    </>
  ),
  armarios: (
    <>
      <rect x="4" y="2.5" width="16" height="17" rx="1.5" />
      <path d="M12 2.5v17M9.5 10v2M14.5 10v2M6 19.5V22M18 19.5V22" />
    </>
  ),
  "puertas-y-cerraduras": (
    <>
      <path d="M5 21V4a1.5 1.5 0 0 1 1.5-1.5h9A1.5 1.5 0 0 1 17 4v17M3 21h18" />
      <circle cx="14" cy="12" r="1.2" />
      <path d="M14 13.2v2" />
    </>
  ),
  "muebles-y-montajes": (
    <>
      <path d="M7 3v9h10V3M5 12h14M7 12v9M17 12v9M7 17h10" />
    </>
  ),
  cocinas: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="1.5" />
      <path d="M3 9h18M12 9v12M7 6h.01M11 6h.01M8.5 14v2M15.5 14v2" />
    </>
  ),
  "estanterias-y-cortinas": (
    <>
      <path d="M3 6h18M3 13h18M3 20h18M5 6v14M19 6v14" />
      <path d="M8 6V3.5M11 6V4M15 13v-3M8 13v-2" />
    </>
  ),
  "grifos-y-cisternas": (
    <>
      <path d="M3 8v4M3 10h9a3 3 0 0 1 3 3v1.5M8.5 10V6.5M6 6.5h5" />
      <path d="M15 17.5s-1.6 1.8-1.6 2.8a1.6 1.6 0 0 0 3.2 0c0-1-1.6-2.8-1.6-2.8Z" />
    </>
  ),
  "enchufes-y-campanas": (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <circle cx="12" cy="12" r="4.5" />
      <path d="M10.3 12h.01M13.7 12h.01" />
    </>
  ),
  "ventanas-mamparas-y-cristales": (
    <>
      <rect x="4" y="3" width="16" height="18" rx="1" />
      <path d="M12 3v18M4 12h16M7 6.5l2-2M15 15l2-2" />
    </>
  ),
};

/** Llave inglesa (trazo de lucide, ISC): «Otro arreglo» y cualquier servicio nuevo. */
const POR_DEFECTO = (
  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
);

export function IconoServicio({ slug, className }: { slug: string; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("flex aspect-square items-center justify-center bg-alterna text-primario", className)}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-[46%]"
      >
        {TRAZOS[slug] ?? POR_DEFECTO}
      </svg>
    </span>
  );
}
