"use client";

import { usePathname } from "next/navigation";
import { NAVIDAD } from "@/utils/promo";

const COPOS = 36;

/** Nieve que cae sobre toda la página en temporada navideña (no en el admin ni al pagar). */
export default function Nieve() {
  const ruta = usePathname();
  if (!NAVIDAD.activa || ruta.startsWith("/admin") || ruta.startsWith("/checkout")) return null;
  return (
    <div className="nieve" aria-hidden="true">
      {Array.from({ length: COPOS }, (_, i) => <span key={i} />)}
    </div>
  );
}
