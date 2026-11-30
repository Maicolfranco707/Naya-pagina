import type { Producto } from "@/utils/productos";

/**
 * Campaña de temporada (Black Friday + Navidad), hasta el 30 de noviembre de 2026.
 * Los precios con descuento viven en Supabase: products.price_cop es el precio que se cobra
 * y products.regular_price_cop el precio normal tachado. Un job de pg_cron
 * (supabase/migrations/20261127_black_friday.sql) devuelve los precios normales al terminar,
 * y el cupón BIENVENIDA10 vuelve a funcionar el 1 de diciembre (coupons.starts_at).
 * Los avisos de Black Friday se apagan solos con FIN_CAMPANA.
 */
export const FIN_CAMPANA = new Date("2026-12-01T00:00:00-05:00");

export const CAMPANA = {
  activa: Date.now() < FIN_CAMPANA.getTime(),
  nombre: "Black Friday",
  porcentaje: 15,
};

/** Decoración navideña (nieve, luces y gorros): hasta el 1 de enero de 2027 inclusive. */
export const NAVIDAD = {
  activa: Date.now() < new Date("2027-01-02T00:00:00-05:00").getTime(),
};

/** Porcentaje de descuento del producto, o 0 si no tiene precio anterior. */
export function descuentoDe(producto: Pick<Producto, "precio" | "precioAntes">) {
  if (!producto.precioAntes || producto.precioAntes <= producto.precio) return 0;
  return Math.round((1 - producto.precio / producto.precioAntes) * 100);
}
