import type { Producto } from "@/utils/productos";

/**
 * Campaña de temporada (Black Friday + Navidad).
 * Los precios con descuento viven en Supabase: products.price_cop es el precio que se cobra
 * y products.regular_price_cop el precio normal tachado. Para terminar la campaña:
 * 1) en Supabase: update products set price_cop = regular_price_cop, regular_price_cop = null
 *    where regular_price_cop is not null;
 * 2) aquí: activa = false.
 */
export const CAMPANA = {
  activa: true,
  nombre: "Black Friday",
  porcentaje: 15,
};

/** Porcentaje de descuento del producto, o 0 si no tiene precio anterior. */
export function descuentoDe(producto: Pick<Producto, "precio" | "precioAntes">) {
  if (!producto.precioAntes || producto.precioAntes <= producto.precio) return 0;
  return Math.round((1 - producto.precio / producto.precioAntes) * 100);
}
