import { CONFIG_NORMAL, normalizarConfig, type ConfigTema } from "@/utils/temas";

/** Lee el tema de la tienda desde Supabase (se refresca cada minuto). */
export async function leerConfigTema(): Promise<ConfigTema> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const llave = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !llave) return CONFIG_NORMAL;
  try {
    const respuesta = await fetch(`${url}/rest/v1/store_settings?key=eq.tema_tienda&select=value`, {
      headers: { apikey: llave, Authorization: `Bearer ${llave}` },
      next: { revalidate: 60 },
    });
    if (!respuesta.ok) return CONFIG_NORMAL;
    const filas = (await respuesta.json()) as { value: unknown }[];
    return normalizarConfig(filas[0]?.value);
  } catch {
    return CONFIG_NORMAL;
  }
}
