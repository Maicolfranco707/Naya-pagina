import type { Metadata } from "next";
import Link from "next/link";
import { WHATSAPP_NUMBER } from "@/utils/contacto";
import { SITIO } from "@/utils/sitio";

export const metadata: Metadata = {
  title: "Política de privacidad | NAYA",
  description: "Cómo NAYA recoge, usa y protege tus datos personales, y cómo ejercer tus derechos de habeas data (Ley 1581 de 2012).",
  alternates: { canonical: "/privacidad" },
};

const WHATSAPP = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola NAYA, quiero hacer una solicitud sobre mis datos personales.")}`;
const DOMINIO = SITIO.replace(/^https?:\/\//, "");

export default function PrivacidadPage() {
  return (
    <main className="storefront account-page">
      <section className="account-card legal-page">
        <Link href="/" className="account-logo" aria-label="NAYA, volver al inicio">NAYA</Link>
        <h1>Política de privacidad</h1>
        <p>Última actualización: 1 de diciembre de 2026.</p>
        <p>Esta es la política de tratamiento de datos personales de NAYA, según la Ley 1581 de 2012 y el Decreto 1074 de 2015. Explica qué datos recogemos, para qué los usamos y cómo puedes conocerlos, corregirlos o pedir que los borremos.</p>

        <h2>1. Responsable del tratamiento</h2>
        <p>NAYA, marca de cosmética botánica con sede en Medellín, Colombia. Sitio web: {DOMINIO}. Canal de atención: WhatsApp +57 304 205 1221.</p>

        <h2>2. Qué datos recogemos</h2>
        <p><strong>Cuando compras:</strong> nombre, número de documento, celular, correo, dirección, departamento y municipio, los productos que pediste y el estado de tu pedido. El documento lo pedimos para la factura y para la guía de la transportadora.</p>
        <p><strong>Cuando pagas:</strong> los datos de tu tarjeta o de tu cuenta bancaria los recibe directamente la pasarela Wompi. NAYA no los ve ni los guarda: solo recibimos la confirmación de si el pago fue aprobado.</p>
        <p><strong>Si creas una cuenta, te suscribes o dejas una reseña:</strong> tu correo, la información de tu perfil y el texto de la reseña.</p>
        <p><strong>Si nos escribes por WhatsApp:</strong> tu número, tu nombre de perfil y los mensajes de la conversación. Parte de la atención la hace un asistente automático que usa inteligencia artificial. Si se lo preguntas, te dirá que lo es, y puedes pedir que te atienda una persona en cualquier momento.</p>
        <p><strong>Cuando navegas:</strong> tu navegador guarda el carrito en tu propio dispositivo. Si están activas, usamos herramientas de medición (Google Analytics y el Píxel de Meta) que registran datos como las páginas que visitas, el tipo de dispositivo y si llegaste desde un anuncio.</p>
        <p>No pedimos datos sensibles (de salud, origen, creencias u otros). Si nos cuentas algo así por WhatsApp, por ejemplo una alergia, lo usamos solo para orientarte. La tienda está dirigida a mayores de edad; un menor solo debe comprar con la autorización de su representante legal.</p>

        <h2>3. Para qué los usamos</h2>
        <p>Usamos tus datos para procesar y enviar tu pedido, confirmar tu pago, darte el número de guía, atender tus preguntas, garantías y reclamos, administrar tu cuenta y cumplir obligaciones legales y contables.</p>
        <p>Si nos autorizas (por ejemplo, al suscribirte), también los usamos para enviarte novedades, promociones y lanzamientos. Puedes dejar de recibirlos cuando quieras.</p>
        <p>También usamos datos de navegación, sin identificarte por tu nombre, para entender cómo se usa la tienda y medir nuestros anuncios.</p>

        <h2>4. Con quién los compartimos</h2>
        <p>No vendemos ni alquilamos tus datos. Solo los compartimos con proveedores que nos ayudan a operar la tienda y que los tratan por cuenta nuestra:</p>
        <p>la transportadora y la plataforma de guías, para entregarte el pedido; Wompi, para procesar pagos; Supabase y Vercel, para la base de datos y el alojamiento del sitio; nuestro proveedor de correo, para enviarte la confirmación y la guía; Meta (WhatsApp) y Anthropic, para la atención por WhatsApp; y Google y Meta, para la medición del sitio.</p>
        <p>Algunos de estos proveedores guardan la información en servidores fuera de Colombia, por ejemplo en Estados Unidos. Al aceptar esta política autorizas esa transferencia, y solo trabajamos con proveedores que tienen medidas de seguridad adecuadas. También entregamos datos a autoridades cuando la ley lo exige.</p>

        <h2>5. Tus derechos</h2>
        <p>Como titular de tus datos puedes:</p>
        <p>conocer, actualizar y corregir tus datos; pedir prueba de la autorización que nos diste; saber cómo los hemos usado; revocar tu autorización o pedir que los borremos, cuando no exista una obligación legal o contractual de conservarlos; consultar tus datos gratis; y presentar quejas ante la Superintendencia de Industria y Comercio (www.sic.gov.co) después de haber hecho tu solicitud ante nosotros.</p>

        <h2>6. Cómo hacer una consulta o un reclamo</h2>
        <p>Escríbenos por <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a> con tu nombre, tu número de documento, el celular o correo con el que compraste y lo que necesitas. Si tienes una cuenta, también puedes actualizar tus datos en <Link href="/cuenta">Mi cuenta</Link>.</p>
        <p><strong>Consultas:</strong> te respondemos en máximo 10 días hábiles. Si necesitamos más tiempo te avisamos, y no pasaremos de 5 días hábiles adicionales.</p>
        <p><strong>Reclamos</strong> (corrección, actualización, borrado o revocatoria): te respondemos en máximo 15 días hábiles, prorrogables hasta 8 días hábiles más con aviso. Si al reclamo le falta información, te la pedimos dentro de los 5 días siguientes. Si no la recibimos en 2 meses, entendemos que desististe.</p>

        <h2>7. Cuánto tiempo los guardamos y cómo los protegemos</h2>
        <p>Guardamos los datos de tus pedidos mientras sean necesarios para las finalidades de esta política y por el tiempo que exigen las normas contables y tributarias. Las conversaciones y los datos de navegación los guardamos solo el tiempo necesario para atenderte y medir la tienda.</p>
        <p>Protegemos tu información con conexiones cifradas, acceso restringido a la administración de la tienda y proveedores con estándares de seguridad reconocidos.</p>

        <h2>8. Cambios a esta política</h2>
        <p>Si hacemos cambios importantes, los publicaremos en esta página con la nueva fecha de actualización. Esta política está vigente desde el 1 de diciembre de 2026.</p>
      </section>
    </main>
  );
}
