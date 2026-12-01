"use client";

import { usePathname } from "next/navigation";
import { useTema } from "@/components/campana/TemaProvider";

/** Lo que cae sobre la página según el tema: nieve, corazones, flores… (no en el admin ni al pagar). */
export default function Particulas() {
  const ruta = usePathname();
  const { tema } = useTema();
  if (!tema?.particulas || ruta.startsWith("/admin") || ruta.startsWith("/checkout")) return null;
  if (tema.particulas === "nieve") {
    return (
      <div className="particulas" aria-hidden="true">
        {Array.from({ length: 36 }, (_, i) => <span key={i} />)}
      </div>
    );
  }
  const simbolos = tema.particulas;
  return (
    <div className="particulas particulas--simbolos" aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => <span key={i}>{simbolos[i % simbolos.length]}</span>)}
    </div>
  );
}
