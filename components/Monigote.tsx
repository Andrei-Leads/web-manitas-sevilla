import { MonigoteAnimado } from "@/components/MonigoteAnimado";

/**
 * El monigote del hero: el dibujo definitivo de Ysst (26/12/2026) animado como dibujo 2D (tres
 * martillazos con todo el cuerpo y vuelve, con un movimiento natural, a la postura exacta del dibujo).
 *
 * Rápido por diseño:
 * - Lo primero que se ve es el dibujo quieto (`/monigote/reposo.webp`, 29 KB, fondo transparente).
 *   Es lo que ven siempre quienes tienen «reducir movimiento» o el ahorro de datos.
 * - La animación (`MonigoteAnimado`) no se descarga hasta que la página ha cargado del todo y el
 *   monigote está en pantalla. Vídeo con transparencia sobre las lamas de la persiana (detalles en
 *   MonigoteAnimado).
 * - El primer y el último fotograma son el dibujo quieto: empieza y acaba sin salto, y al acabar
 *   se quita el vídeo y queda la imagen.
 *
 * El h1, el teléfono y los botones no se mueven nunca.
 */
export function Monigote({ className }: { className?: string }) {
  return (
    <div className={["monigote relative", className].filter(Boolean).join(" ")}>
      {/* eslint-disable-next-line @next/next/no-img-element -- WebP ya optimizado (29 KB); sin pasar por /_next/image */}
      <img
        src="/monigote/reposo.webp"
        width={832}
        height={724}
        alt="Dibujo de El Manitas con un martillo y un formón"
        decoding="async"
        className="block h-auto w-full"
      />
      <MonigoteAnimado />
    </div>
  );
}
