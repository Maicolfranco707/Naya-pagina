"use client";

import { useTema } from "@/components/campana/TemaProvider";

const LUCES = 28;

/** Luces de colores bajo el menú (tema de Navidad). */
export default function Guirnalda() {
  const { tema } = useTema();
  if (!tema?.guirnalda) return null;
  return (
    <div className="guirnalda" aria-hidden="true">
      {Array.from({ length: LUCES }, (_, i) => <span key={i} />)}
    </div>
  );
}
