import { CAMPANA } from "@/utils/promo";

const LUCES = 28;

/** Luces navideñas bajo el menú durante la campaña. */
export default function Guirnalda() {
  if (!CAMPANA.activa) return null;
  return (
    <div className="guirnalda" aria-hidden="true">
      {Array.from({ length: LUCES }, (_, i) => <span key={i} />)}
    </div>
  );
}
