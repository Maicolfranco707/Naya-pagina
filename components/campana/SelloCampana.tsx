"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTema } from "@/components/campana/TemaProvider";

/** Sello flotante del tema activo en el inicio y en la tienda. */
export default function SelloCampana() {
  const ruta = usePathname();
  const { tema, config } = useTema();
  if (!tema || (ruta !== "/" && ruta !== "/productos")) return null;
  return (
    <Link href="/productos" className="sello-campana" aria-label={config.texto || tema.nombre}>
      <strong>{tema.emoji}</strong>
      <small>{tema.nombre}</small>
    </Link>
  );
}
