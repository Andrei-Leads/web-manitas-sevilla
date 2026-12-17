import { ComoTrabajamos } from "@/components/secciones/ComoTrabajamos";
import { DondeEstamos } from "@/components/secciones/DondeEstamos";
import { Escaparate } from "@/components/secciones/Escaparate";
import { EstoyEnLaCalle } from "@/components/secciones/EstoyEnLaCalle";
import { Hero } from "@/components/secciones/Hero";
import { ListaTaller } from "@/components/secciones/ListaTaller";
import { Resenas } from "@/components/secciones/Resenas";
import config from "@/site.config";

/**
 * Inicio «La persiana» (Main.dc.html): un paseo por delante del taller. Rótulo (layout) → persiana
 * bajada → escaparate → lista del taller → cómo trabajamos → reseñas → «Estoy en la calle» →
 * dónde estamos → acera (layout) → barra móvil (layout).
 */
export default function Page() {
  return (
    <main>
      <Hero />
      <Escaparate />
      <ListaTaller />
      <ComoTrabajamos />
      <Resenas resenas={config.resenas} />
      <EstoyEnLaCalle />
      <DondeEstamos />
    </main>
  );
}
