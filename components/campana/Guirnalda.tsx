import { NAVIDAD } from "@/utils/promo";

const LUCES = 28;

/** Luces navideñas bajo el menú en temporada navideña. */
export default function Guirnalda() {
  if (!NAVIDAD.activa) return null;
  return (
    <div className="guirnalda" aria-hidden="true">
      {Array.from({ length: LUCES }, (_, i) => <span key={i} />)}
    </div>
  );
}
