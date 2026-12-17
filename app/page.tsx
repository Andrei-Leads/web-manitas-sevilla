import { Cartel } from "@/components/Cartel";
import { Monigote } from "@/components/Monigote";

export default function Page() {
  return (
    <main className="lamas p-10">
      <Monigote className="mx-auto max-w-[560px]" />
      <Cartel giro="-1.5deg" className="mx-auto mt-10 max-w-80 p-6">
        <p className="font-titulo text-2xl font-bold">Colgar cuadros</p>
      </Cartel>
    </main>
  );
}
