export interface Producto {
  id: number;
  categoria: string;
  nombre: string;
  descripcion: string;
  detalles?: string;
  precio: number;
  /** Precio normal antes del descuento de temporada (se muestra tachado). */
  precioAntes?: number;
  imagen: string;
}
