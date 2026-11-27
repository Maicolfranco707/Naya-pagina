"use client";

import Image from "next/image";
import { Plus, Truck } from "lucide-react";
import { imagenDe } from "@/utils/catalogo";
import { ENVIO_GRATIS_DESDE } from "@/utils/envios";
import type { Producto } from "@/utils/productos";

function pesos(valor: number) {
  return `$${valor.toLocaleString("es-CO")}`;
}

/** Productos que mejor completan lo que falta: primero los que alcanzan justo, luego los más cercanos. */
function sugerir(productos: Producto[], idsEnCarrito: number[], falta: number) {
  const libres = productos.filter((p) => !idsEnCarrito.includes(p.id));
  const alcanzan = libres.filter((p) => p.precio >= falta).sort((a, b) => a.precio - b.precio);
  const acercan = libres.filter((p) => p.precio < falta).sort((a, b) => b.precio - a.precio);
  return [...alcanzan, ...acercan].slice(0, 2);
}

/** Barra de envío gratis con sugerencias para completar el pedido. */
export default function EnvioGratisMeta({
  total,
  productos,
  idsEnCarrito,
  onAgregar,
}: {
  total: number;
  productos: Producto[];
  idsEnCarrito: number[];
  onAgregar: (producto: Producto) => void;
}) {
  const falta = ENVIO_GRATIS_DESDE - total;
  const progreso = Math.min(100, Math.max(4, (total / ENVIO_GRATIS_DESDE) * 100));

  if (falta <= 0) {
    return (
      <div className="egm egm--listo" role="status">
        <p><Truck size={18} aria-hidden="true" /> ¡Listo! Tu pedido tiene <strong>envío GRATIS</strong> 🎉</p>
        <div className="egm__barra" aria-hidden="true"><span style={{ width: "100%" }} /></div>
      </div>
    );
  }

  const sugerencias = sugerir(productos, idsEnCarrito, falta);
  const alcanza = sugerencias[0] && sugerencias[0].precio >= falta;

  return (
    <div className="egm" role="status">
      <p>Te faltan <strong>{pesos(falta)}</strong> para el <strong>envío GRATIS</strong></p>
      <div className="egm__barra" aria-hidden="true">
        <span style={{ width: `${progreso}%` }}>
          <Truck size={16} className="egm__camion" />
        </span>
      </div>
      <p className="egm__meta" aria-hidden="true"><span>{pesos(total)}</span><span>{pesos(ENVIO_GRATIS_DESDE)}</span></p>

      {sugerencias.length > 0 && (
        <div className="egm__sugerencias">
          <p className="egm__titulo">{alcanza ? "Agrega uno de estos y tu envío sale gratis:" : "Esto te acerca al envío gratis:"}</p>
          <ul>
            {sugerencias.map((p) => (
              <li key={p.id}>
                <span className="egm__foto">
                  <Image src={imagenDe(p)} alt="" fill sizes="44px" className="object-cover" />
                </span>
                <span className="egm__info">
                  <span className="egm__nombre">{p.nombre.replace(/\s+/g, " ").trim()}</span>
                  <span className="egm__precio">
                    {pesos(p.precio)}
                    {p.precioAntes && p.precioAntes > p.precio && <del>{pesos(p.precioAntes)}</del>}
                  </span>
                </span>
                <button type="button" onClick={() => onAgregar(p)} aria-label={`Agregar ${p.nombre} al carrito`}>
                  <Plus size={14} aria-hidden="true" /> Agregar
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
