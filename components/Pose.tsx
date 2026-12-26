import Image from "next/image";

import { cn } from "@/lib/utils";

export type NombrePose = "telefono" | "rascandose" | "bici" | "pulgar";

/** Medida real de cada SVG (su viewBox), para que el hueco no salte al cargar. La bici es 3:2. */
const MEDIDAS: Record<NombrePose, { width: number; height: number }> = {
  telefono: { width: 1520, height: 1035 },
  rascandose: { width: 1520, height: 1035 },
  pulgar: { width: 1520, height: 1035 },
  bici: { width: 1536, height: 1024 },
};

/**
 * Poses estáticas del monigote (public/marca/monigote-*.svg). Decorativas (`alt=""`): el texto de
 * al lado ya dice lo mismo. La bici va siempre sobre crema, porque su cuadro es naranja. SVG sin
 * optimizar (next/image no los toca).
 * `preload` en la que queda arriba del todo de su página (LCP), y ahí sin «asoma»: la animación
 * de entrada retrasa el LCP (/empresa: 3,1 s con ella, 1,8 s sin ella).
 */
export function Pose({ pose, className, sizes, preload }: { pose: NombrePose; className?: string; sizes?: string; preload?: boolean }) {
  return (
    <Image
      src={`/marca/monigote-${pose}.svg`}
      alt=""
      {...MEDIDAS[pose]}
      unoptimized
      preload={preload}
      sizes={sizes}
      className={cn("h-auto", className)}
    />
  );
}

/** Icono de servicio (public/iconos/<slug>.svg, 64 × 64). Sin icono propio, el de «manitas para todo». */
const CON_ICONO = new Set([
  "colgar-cuadros",
  "espejos",
  "lamparas",
  "estores",
  "rieles",
  "accesorios-de-bano",
  "instalar-y-montar",
  "carpinteria-y-arreglos",
  "manitas-para-todo",
  "persianas",
]);

export function IconoServicio({ slug, tamano, className }: { slug: string; tamano: number; className?: string }) {
  const archivo = CON_ICONO.has(slug) ? slug : "manitas-para-todo";
  return <Image src={`/iconos/${archivo}.svg`} alt="" width={tamano} height={tamano} unoptimized className={cn("flex-none", className)} />;
}
