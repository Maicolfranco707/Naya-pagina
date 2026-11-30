import { NextResponse } from "next/server";
import { createSupabaseAdminClient, createSupabaseServerClient } from "@/utils/supabase/server";
import { sendPaymentApprovedEmails } from "@/utils/email/order-emails";

// Marca como pagado un pedido por transferencia (WhatsApp) y le confirma al cliente por correo.
// Solo lo puede llamar un administrador.
export async function POST(request: Request) {
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return NextResponse.json({ error: "No autorizado." }, { status: 401 });

  const { data: esAdmin, error: adminError } = await createSupabaseServerClient(token).rpc("is_admin");
  if (adminError || esAdmin !== true) return NextResponse.json({ error: "No autorizado." }, { status: 403 });

  const body = await request.json().catch(() => null) as { orderId?: unknown } | null;
  const orderId = typeof body?.orderId === "string" ? body.orderId : "";
  if (!/^[0-9a-f-]{36}$/i.test(orderId)) return NextResponse.json({ error: "Pedido no válido." }, { status: 400 });

  const { data: pedido, error } = await createSupabaseAdminClient()
    .from("orders")
    .update({ payment_status: "approved", order_status: "processing", updated_at: new Date().toISOString() })
    .eq("id", orderId)
    .eq("payment_provider", "whatsapp")
    .eq("payment_status", "pending")
    .select("id")
    .maybeSingle();
  if (error) return NextResponse.json({ error: "No se pudo actualizar el pedido." }, { status: 500 });
  if (!pedido) return NextResponse.json({ error: "Ese pedido ya estaba pagado o no es por transferencia." }, { status: 409 });

  try {
    await sendPaymentApprovedEmails(orderId);
    return NextResponse.json({ ok: true, correo: true });
  } catch (reason) {
    console.error("Pago confirmado, pero falló el correo:", reason instanceof Error ? reason.message : reason);
    return NextResponse.json({ ok: true, correo: false });
  }
}
