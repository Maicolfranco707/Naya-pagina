import { CAPITALES_POR_DEPARTAMENTO } from "@/utils/cuenta-cliente";

/**
 * Tarifas de envío desde Medellín por zona, según cotizaciones reales en 99envíos
 * (paquete de 1 kg, 15×15×10 cm, sin recaudo, diciembre de 2026). Ciudades y municipios quedan cerca del costo de la
 * transportadora más barata (TCC/Coordinadora para ciudades, Interrapidísimo para Antioquia).
 * IMPORTANTE: la misma regla vive en Supabase (función shipping_quote), que es la que cobra.
 * Si cambias algo aquí, cámbialo también allá (supabase/migrations/20261201_envios_por_municipio.sql).
 */
export const ENVIO_GRATIS_DESDE = 150000;

export type ZonaEnvio = "metropolitana" | "regional" | "nacional" | "municipio" | "especial";

export const ZONAS_ENVIO: Record<ZonaEnvio, { nombre: string; costo: number; tiempo: string; gratisDesde150: boolean }> = {
  metropolitana: { nombre: "Medellín y área metropolitana", costo: 8000, tiempo: "1 a 2 días hábiles", gratisDesde150: true },
  regional: { nombre: "Resto de Antioquia, Cali, Eje Cafetero y Montería", costo: 10000, tiempo: "2 a 4 días hábiles", gratisDesde150: true },
  nacional: { nombre: "Ciudades principales", costo: 12900, tiempo: "2 a 5 días hábiles", gratisDesde150: true },
  municipio: { nombre: "Otros municipios de Colombia", costo: 14900, tiempo: "3 a 7 días hábiles", gratisDesde150: true },
  especial: { nombre: "Amazonas, Guainía, Vaupés y Vichada", costo: 38000, tiempo: "5 a 12 días hábiles", gratisDesde150: false },
};

// Valle de Aburrá
const AREA_METROPOLITANA = [
  "medellin", "envigado", "bello", "sabaneta", "itagui",
  "la estrella", "caldas", "copacabana", "girardota", "barbosa",
];

// Capitales con tarifa regional desde Medellín (además del resto de Antioquia), como "departamento|municipio"
const CAPITALES_REGIONALES = ["caldas|manizales", "risaralda|pereira", "quindio|armenia", "valle del cauca|cali", "cordoba|monteria"];

// Departamentos de difícil acceso (envío aéreo o fluvial)
const DEPARTAMENTOS_ESPECIALES = ["amazonas", "guainia", "vaupes", "vichada"];

// Capitales con tarifa de municipio aunque sean capitales
const CAPITALES_LEJANAS = ["choco|quibdo", "san andres y providencia|san andres", "guaviare|san jose del guaviare"];

// Capitales y municipios grandes de sus áreas metropolitanas: tarifa nacional
const OTRAS_CIUDADES_PRINCIPALES: Record<string, string[]> = {
  "Cundinamarca": ["Soacha", "Chía", "Cajicá", "Zipaquirá", "Mosquera", "Funza", "Madrid", "Facatativá", "Fusagasugá", "Girardot"],
  "Atlántico": ["Soledad", "Malambo", "Puerto Colombia"],
  "Santander": ["Floridablanca", "Girón", "Piedecuesta", "Barrancabermeja"],
  "Norte de Santander": ["Villa del Rosario", "Los Patios"],
  "Boyacá": ["Duitama", "Sogamoso"],
  "Bolívar": ["Turbaco"],
  "Magdalena": ["Ciénaga"],
  "La Guajira": ["Maicao"],
  "Cesar": ["Aguachica"],
  "Nariño": ["Ipiales", "Tumaco"],
  "Tolima": ["El Espinal"],
  "Meta": ["Acacías"],
  "Valle del Cauca": ["Palmira", "Tuluá", "Buga", "Cartago", "Jamundí", "Yumbo"],
  "Risaralda": ["Dosquebradas"],
  "Caldas": ["Villamaría"],
  "Quindío": ["Calarcá"],
  "Córdoba": ["Montelíbano", "Lorica", "Cereté", "Sahagún"],
};

function normalizar(texto: string) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
}

const clave = (departamento: string, municipio: string) => `${normalizar(departamento)}|${normalizar(municipio)}`;

const CIUDADES_PRINCIPALES = new Set([
  ...Object.entries(CAPITALES_POR_DEPARTAMENTO).map(([dep, capital]) => clave(dep, capital)),
  ...Object.entries(OTRAS_CIUDADES_PRINCIPALES).flatMap(([dep, ciudades]) => ciudades.map((c) => clave(dep, c))),
  clave("Bogotá D.C.", "Bogotá D.C."),
].filter((c) => !CAPITALES_LEJANAS.includes(c)));

export function zonaEnvio(departamento: string, municipio: string): ZonaEnvio {
  const dep = normalizar(departamento);
  const lugar = clave(departamento, municipio);
  if (dep === "antioquia" && AREA_METROPOLITANA.includes(normalizar(municipio))) return "metropolitana";
  if (DEPARTAMENTOS_ESPECIALES.includes(dep)) return "especial";
  if (dep === "antioquia" || CAPITALES_REGIONALES.includes(lugar)) return "regional";
  if (dep === "bogota d.c." || CIUDADES_PRINCIPALES.has(lugar)) return "nacional";
  return "municipio";
}

export interface CotizacionEnvio {
  costo: number;
  zona: string;
  tiempo: string;
  gratis: boolean;
}

/** subtotalNeto = subtotal menos el descuento del cupón. */
export function cotizarEnvio(departamento: string, municipio: string, subtotalNeto: number): CotizacionEnvio {
  const zona = ZONAS_ENVIO[zonaEnvio(departamento, municipio)];
  const gratis = zona.gratisDesde150 && subtotalNeto >= ENVIO_GRATIS_DESDE;
  return { costo: gratis ? 0 : zona.costo, zona: zona.nombre, tiempo: zona.tiempo, gratis };
}
