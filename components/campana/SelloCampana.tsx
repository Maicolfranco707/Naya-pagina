"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CAMPANA } from "@/utils/promo";

/** Sello flotante de la campaña en el inicio y en la tienda. */
export default function SelloCampana() {
  const ruta = usePathname();
  if (!CAMPANA.activa || (ruta !== "/" && ruta !== "/productos")) return null;
  return (
    <Link href="/productos" className="sello-campana" aria-label={`${CAMPANA.nombre}: ${CAMPANA.porcentaje}% de descuento en toda la tienda`}>
      <small>Black</small>
      <strong>-{CAMPANA.porcentaje}%</strong>
      <small>Friday</small>
    </Link>
  );
}
