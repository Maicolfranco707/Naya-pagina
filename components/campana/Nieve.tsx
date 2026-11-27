"use client";

import { usePathname } from "next/navigation";
import { CAMPANA } from "@/utils/promo";

const COPOS = 36;

/** Nieve que cae sobre toda la página durante la campaña (no en el admin ni al pagar). */
export default function Nieve() {
  const ruta = usePathname();
  if (!CAMPANA.activa || ruta.startsWith("/admin") || ruta.startsWith("/checkout")) return null;
  return (
    <div className="nieve" aria-hidden="true">
      {Array.from({ length: COPOS }, (_, i) => <span key={i} />)}
    </div>
  );
}
