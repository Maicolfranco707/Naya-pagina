"use client";

import { useEffect, useState } from "react";
import { createSupabaseBrowserClient } from "@/utils/supabase/browser";

interface PedidoCobro {
  customer_name: string;
  customer_phone: string;
  shipping_cop: number;
  discount_cop: number | null;
  coupon_code: string | null;
  total_cop: number;
  order_items: Array<{ product_name: string; quantity: number; line_total_cop: number }>;
}

const CLAVE = "transfer_details";

function pesos(valor: number) {
  return `$${valor.toLocaleString("es-CO")}`;
}

/** Mensaje de cobro con el detalle del pedido y los datos para transferir. */
function mensajeCobro(pedido: PedidoCobro, datos: string) {
  const nombre = pedido.customer_name.trim().split(/\s+/)[0] ?? "";
  const productos = pedido.order_items.map((item) =>
    `${item.product_name}${item.quantity > 1 ? ` x${item.quantity}` : ""}: ${pesos(item.line_total_cop)}`);
  return [
    `¡Hola${nombre ? ` ${nombre}` : ""}! Te escribimos de NAYA 🌿 Recibimos tu pedido:`,
    "",
    ...productos,
    ...(pedido.discount_cop ? [`Descuento${pedido.coupon_code ? ` (${pedido.coupon_code})` : ""}: -${pesos(pedido.discount_cop)}`] : []),
    `Envío: ${pedido.shipping_cop === 0 ? "Gratis" : pesos(pedido.shipping_cop)}`,
    `Total a pagar: ${pesos(pedido.total_cop)}`,
    "",
    "Puedes transferir a:",
    datos.trim() || "[tus datos de pago]",
    "",
    "Cuando hagas la transferencia, mándanos el comprobante por aquí y despachamos tu pedido.",
  ].join("\n");
}

/**
 * Link de WhatsApp al cliente con el mensaje de cobro listo, o null si el celular no sirve.
 * En Android abre directamente WhatsApp Business (com.whatsapp.w4b), aunque el celular tenga
 * también el WhatsApp personal; si Business no está instalado, cae al link normal.
 */
export function enlaceCobro(pedido: PedidoCobro, datos: string) {
  let celular = pedido.customer_phone.replace(/\D/g, "");
  if (celular.length === 10 && celular.startsWith("3")) celular = `57${celular}`;
  if (celular.length < 10) return null;
  const texto = encodeURIComponent(mensajeCobro(pedido, datos));
  const normal = `https://wa.me/${celular}?text=${texto}`;
  const esAndroid = typeof navigator !== "undefined" && /Android/i.test(navigator.userAgent);
  if (!esAndroid) return normal;
  return `intent://send/?phone=${celular}&text=${texto}#Intent;scheme=whatsapp;package=com.whatsapp.w4b;S.browser_fallback_url=${encodeURIComponent(normal)};end`;
}

/** Datos para transferencias guardados en la tienda (store_settings). */
export function useDatosTransferencia() {
  const [datos, setDatos] = useState("");
  useEffect(() => {
    void createSupabaseBrowserClient()
      .from("store_settings").select("value").eq("key", CLAVE).maybeSingle()
      .then(({ data }) => { if (typeof data?.value === "string") setDatos(data.value); });
  }, []);
  return [datos, setDatos] as const;
}

/** Editor de los datos que van en el mensaje de cobro (Nequi, cuenta, titular). */
export function EditorDatosTransferencia({ datos, onGuardado }: { datos: string; onGuardado: (datos: string) => void }) {
  const [texto, setTexto] = useState(datos);
  const [estado, setEstado] = useState("");
  useEffect(() => setTexto(datos), [datos]);

  const guardar = async () => {
    setEstado("Guardando...");
    const { error } = await createSupabaseBrowserClient()
      .from("store_settings")
      .update({ value: texto.trim(), updated_at: new Date().toISOString() })
      .eq("key", CLAVE);
    if (error) {
      setEstado("No se pudo guardar. Intenta de nuevo.");
      return;
    }
    onGuardado(texto.trim());
    setEstado("Guardado.");
  };

  return (
    <details className="mb-4 border border-stone-200 bg-white" open={!datos}>
      <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-stone-800">
        Datos para cobrar transferencias {datos ? "✓" : "(pendiente)"}
      </summary>
      <div className="space-y-2 px-4 pb-4">
        <p className="text-xs text-stone-500">Van en el mensaje del botón &quot;Cobrar por WhatsApp&quot;. Ej: Nequi 300 000 0000 · Bancolombia ahorros 000-000000-00 · Titular: Nombre Apellido</p>
        <textarea
          value={texto}
          onChange={(e) => { setTexto(e.target.value); setEstado(""); }}
          rows={3}
          className="w-full border border-stone-300 p-2 text-sm"
          placeholder="Nequi / cuenta y nombre del titular"
        />
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => void guardar()} className="bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white">Guardar</button>
          {estado && <span className="text-xs text-stone-500">{estado}</span>}
        </div>
      </div>
    </details>
  );
}
