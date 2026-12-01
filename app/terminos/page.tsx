import type { Metadata } from "next";
import Link from "next/link";
import { WHATSAPP_NUMBER } from "@/utils/contacto";
import { SITIO } from "@/utils/sitio";

export const metadata: Metadata = {
  title: "Términos y condiciones | NAYA",
  description: "Condiciones de compra en la tienda en línea de NAYA: pedidos, precios, pagos, envíos, garantía y retracto.",
  alternates: { canonical: "/terminos" },
};

const WHATSAPP = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola NAYA, tengo una pregunta sobre los términos y condiciones.")}`;
const DOMINIO = SITIO.replace(/^https?:\/\//, "");

export default function TerminosPage() {
  return (
    <main className="storefront account-page">
      <section className="account-card legal-page">
        <Link href="/" className="account-logo" aria-label="NAYA, volver al inicio">NAYA</Link>
        <h1>Términos y condiciones</h1>
        <p>Última actualización: 1 de diciembre de 2026.</p>

        <h2>1. Quiénes somos</h2>
        <p>NAYA es una marca de cosmética botánica para el cuidado del cabello y la piel, con sede en Medellín, Colombia. Estos términos regulan las compras que haces en {DOMINIO} y por nuestro WhatsApp oficial (+57 304 205 1221).</p>
        <p>Al hacer un pedido aceptas estos términos y nuestra <Link href="/privacidad">Política de privacidad</Link>. Si no estás de acuerdo con ellos, por favor no realices la compra.</p>

        <h2>2. Productos</h2>
        <p>Las fotos y descripciones de cada producto son lo más fieles posible, pero el color o el empaque pueden variar un poco entre lotes. Nuestros productos son cosméticos de uso externo: no son medicamentos y no reemplazan un tratamiento médico.</p>
        <p>Antes del primer uso te recomendamos hacer una prueba en una zona pequeña de la piel y esperar 24 horas. Si sientes ardor, picazón o enrojecimiento, suspende el uso. Lee los ingredientes si tienes alergias conocidas.</p>
        <p>Todos los pedidos están sujetos a disponibilidad. Si un producto se agota después de que pagaste, te avisamos y te ofrecemos cambiarlo por otro o devolverte el dinero completo.</p>

        <h2>3. Precios, promociones y cupones</h2>
        <p>Los precios están en pesos colombianos (COP). Antes de pagar ves el total: productos, descuentos y costo del envío según tu municipio.</p>
        <p>Las promociones y los cupones aplican solo durante su vigencia y con las condiciones que se publiquen en cada caso. Salvo que se indique otra cosa, no se acumulan entre sí, no se cambian por dinero y se aplican una vez por pedido. Si hay un error evidente en un precio publicado, te contactaremos antes de despachar para que decidas si sigues con la compra o te devolvemos el dinero.</p>

        <h2>4. Pedidos y pagos</h2>
        <p>Puedes pagar en línea a través de Wompi (tarjeta, PSE, Nequi y los demás medios que muestre la pasarela) o por transferencia coordinada por WhatsApp. NAYA no recibe ni guarda los datos de tu tarjeta: el pago lo procesa directamente Wompi.</p>
        <p>Tu pedido queda confirmado cuando el pago es aprobado. Te avisamos por correo o por WhatsApp. Si el pago no se completa o no recibimos la transferencia, el pedido queda pendiente y podemos cancelarlo después de avisarte.</p>
        <p>Es tu responsabilidad dar datos correctos de contacto y de entrega. Si la dirección está incompleta o errada y el paquete se devuelve, el nuevo envío puede tener costo.</p>

        <h2>5. Envíos</h2>
        <p>Despachamos a toda Colombia desde Medellín. Los costos, los tiempos estimados y el envío gratis están en <Link href="/envios">Envíos, cambios y devoluciones</Link>. Los tiempos son estimados y pueden variar por causas de la transportadora, el clima, el orden público o temporadas de alta demanda.</p>

        <h2>6. Garantía, cambios y derecho de retracto</h2>
        <p>Respondemos por la calidad e idoneidad de nuestros productos según la Ley 1480 de 2011 (Estatuto del Consumidor). Si un producto llega dañado, vencido o no corresponde a lo que pediste, te lo cambiamos o te devolvemos el dinero.</p>
        <p>Como la compra es a distancia, tienes derecho de retracto dentro de los 5 días hábiles siguientes a la entrega, siempre que el producto esté sellado y sin usar. Los plazos y el paso a paso para garantía, cambios y retracto están en <Link href="/envios">Envíos, cambios y devoluciones</Link>.</p>

        <p><strong>Reversión del pago:</strong> si pagaste con tarjeta u otro medio electrónico y fuiste víctima de fraude, la operación no fue solicitada, el producto no te llegó o llegó defectuoso o distinto a lo que pediste, puedes pedir que se reverse el pago (artículo 51 de la Ley 1480 de 2011). Avísanos y avisa a tu banco o emisor dentro de los 5 días hábiles siguientes a la entrega o a que supiste del problema, y devuelve el producto si lo recibiste.</p>

        <h2>7. Tu cuenta</h2>
        <p>Puedes comprar sin crear una cuenta. Si la creas, eres responsable de mantener seguro el acceso a tu correo y tu contraseña. Podemos suspender cuentas que se usen para fraude o para afectar el funcionamiento de la tienda.</p>

        <h2>8. Reseñas y comentarios</h2>
        <p>Si publicas una reseña, debe basarse en tu experiencia real con el producto. Podemos no publicar o retirar reseñas ofensivas, falsas, con datos personales de terceros o publicidad. Al publicarla nos autorizas a mostrarla en la tienda con tu nombre abreviado.</p>

        <h2>9. Propiedad intelectual</h2>
        <p>La marca NAYA, el logo, las fotos, los textos y el diseño de este sitio son de NAYA o se usan con autorización. No puedes copiarlos ni usarlos con fines comerciales sin nuestro permiso por escrito.</p>

        <h2>10. Responsabilidad</h2>
        <p>Hacemos lo posible para que la tienda funcione sin interrupciones y con información correcta, pero puede haber fallas técnicas temporales. No somos responsables por el mal uso de los productos ni por usos distintos a los indicados en su etiqueta.</p>

        <h2>11. Cambios a estos términos</h2>
        <p>Podemos actualizar estos términos. La versión vigente es la publicada en esta página, y cada compra se rige por los términos vigentes en el momento en que la hiciste.</p>

        <h2>12. Ley aplicable y contacto</h2>
        <p>Estos términos se rigen por las leyes de Colombia. Si tienes una queja, escríbenos primero y la resolvemos contigo. También puedes acudir a la Superintendencia de Industria y Comercio (www.sic.gov.co).</p>
        <p>Escríbenos por <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a> para cualquier pregunta, petición, queja o reclamo.</p>
      </section>
    </main>
  );
}
