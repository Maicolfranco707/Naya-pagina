import { Truck } from "lucide-react";
import { ENVIO_GRATIS_DESDE } from "@/utils/envios";

function pesos(valor: number) {
  return `$${valor.toLocaleString("es-CO")}`;
}

/** Barra animada de cuánto falta para el envío gratis (carrito y checkout). */
export default function EnvioGratisMeta({ total }: { total: number }) {
  const falta = ENVIO_GRATIS_DESDE - total;

  if (falta <= 0) {
    return (
      <div className="egm egm--listo" role="status">
        <p><Truck size={18} aria-hidden="true" /> ¡Listo! Tu pedido tiene <strong>envío GRATIS</strong> 🎉</p>
        <div className="egm__barra" aria-hidden="true"><span style={{ width: "100%" }} /></div>
      </div>
    );
  }

  const progreso = Math.max(4, (total / ENVIO_GRATIS_DESDE) * 100);
  return (
    <div className="egm" role="status">
      <p>Te faltan <strong>{pesos(falta)}</strong> para el <strong>envío GRATIS</strong></p>
      <div className="egm__barra" aria-hidden="true">
        <span style={{ width: `${progreso}%` }}>
          <Truck size={16} className="egm__camion" />
        </span>
      </div>
      <p className="egm__meta" aria-hidden="true"><span>{pesos(total)}</span><span>{pesos(ENVIO_GRATIS_DESDE)}</span></p>
    </div>
  );
}
