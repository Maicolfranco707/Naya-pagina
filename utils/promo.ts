import type { Producto } from "@/utils/productos";

/**
 * Los precios con descuento viven en Supabase: products.price_cop es el precio que se cobra
 * y products.regular_price_cop el precio normal tachado. La decoración de temporada
 * (Navidad, Halloween…) se maneja aparte en Admin → Temas (utils/temas.ts).
 */

/** Porcentaje de descuento del producto, o 0 si no tiene precio anterior. */
export function descuentoDe(producto: Pick<Producto, "precio" | "precioAntes">) {
  if (!producto.precioAntes || producto.precioAntes <= producto.precio) return 0;
  return Math.round((1 - producto.precio / producto.precioAntes) * 100);
}
