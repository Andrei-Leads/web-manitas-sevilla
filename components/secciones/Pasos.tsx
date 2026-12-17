import { cn } from "@/lib/utils";

/** Pasos numerados en papel blanco con su círculo naranja («Cómo trabajamos», «Cómo va»). */
export function Pasos({ pasos, girados }: { pasos: readonly string[]; girados?: boolean }) {
  const GIROS = ["-.6deg", ".5deg", "-.4deg"];
  return (
    <ol className="m-0 flex list-none flex-col gap-3.5 p-0">
      {pasos.map((p, i) => (
        <li
          key={p}
          className={cn("flex items-center gap-3.5 border-[2.5px] border-texto bg-superficie px-4 py-3.5")}
          style={girados ? { rotate: GIROS[i % GIROS.length] } : undefined}
        >
          <span className="grid size-[46px] flex-none place-items-center rounded-full border-[2.5px] border-texto bg-persiana font-titulo text-2xl font-bold">
            {i + 1}
          </span>
          <span className="text-[19px] leading-[1.25] font-extrabold">{p}</span>
        </li>
      ))}
    </ol>
  );
}
