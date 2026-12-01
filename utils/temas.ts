/**
 * Temas de temporada de la tienda (Navidad, Amor y Amistad, Halloween…).
 * El administrador escoge el tema, las fechas y el texto en Admin → Temas; se guarda en
 * store_settings con la clave "tema_tienda" y la página lo lee al cargar.
 */
export type IdTema = "normal" | "navidad" | "black-friday" | "amor-amistad" | "madre" | "padre" | "halloween" | "mujer";

export interface DefTema {
  id: IdTema;
  nombre: string;
  emoji: string;
  /** "nieve" = copos blancos; una lista = esos símbolos caen por la página; null = nada. */
  particulas: "nieve" | string[] | null;
  /** "gorro" = gorro de Navidad; un emoji = ese adorno en la esquina de cada producto. */
  accesorio: "gorro" | string | null;
  guirnalda: boolean;
  colores: { fondo: string; texto: string; acento: string };
  textoSugerido: string;
}

export interface ConfigTema {
  tema: IdTema;
  /** Fechas ISO; null = sin límite. "fin" es el momento exacto en que se apaga. */
  inicio: string | null;
  fin: string | null;
  texto: string;
  cuentaRegresiva: boolean;
}

export const TEMAS: Record<IdTema, DefTema> = {
  normal: {
    id: "normal", nombre: "Normal", emoji: "🌿", particulas: null, accesorio: null, guirnalda: false,
    colores: { fondo: "#0b3a3c", texto: "#fbf7ef", acento: "#b86b2e" }, textoSugerido: "",
  },
  navidad: {
    id: "navidad", nombre: "Navidad", emoji: "🎄", particulas: "nieve", accesorio: "gorro", guirnalda: true,
    colores: { fondo: "#1f4d3a", texto: "#fbf7ef", acento: "#c62828" }, textoSugerido: "Feliz Navidad · Regala NAYA esta temporada",
  },
  "black-friday": {
    id: "black-friday", nombre: "Black Friday", emoji: "🖤", particulas: ["✦"], accesorio: null, guirnalda: false,
    colores: { fondo: "#111111", texto: "#f3d58a", acento: "#b82222" }, textoSugerido: "Black Friday: descuentos en toda la tienda",
  },
  "amor-amistad": {
    id: "amor-amistad", nombre: "Amor y Amistad", emoji: "💕", particulas: ["❤", "💕", "♡"], accesorio: "💝", guirnalda: false,
    colores: { fondo: "#9f1239", texto: "#fff1f2", acento: "#e11d48" }, textoSugerido: "Amor y Amistad: regala NAYA a quien quieres",
  },
  madre: {
    id: "madre", nombre: "Día de la Madre", emoji: "🌷", particulas: ["🌸", "🌷", "✿"], accesorio: "🌷", guirnalda: false,
    colores: { fondo: "#be185d", texto: "#fdf2f8", acento: "#db2777" }, textoSugerido: "Feliz Día de la Madre: consiéntela con NAYA",
  },
  padre: {
    id: "padre", nombre: "Día del Padre", emoji: "👔", particulas: null, accesorio: "👔", guirnalda: false,
    colores: { fondo: "#1e3a5f", texto: "#eff6ff", acento: "#2563eb" }, textoSugerido: "Feliz Día del Padre: un regalo para él",
  },
  halloween: {
    id: "halloween", nombre: "Halloween", emoji: "🎃", particulas: ["🦇", "🍂", "🕸"], accesorio: "🎃", guirnalda: false,
    colores: { fondo: "#1c1917", texto: "#fb923c", acento: "#ea580c" }, textoSugerido: "Halloween NAYA: dulces para tu cabello 🎃",
  },
  mujer: {
    id: "mujer", nombre: "Día de la Mujer", emoji: "💜", particulas: ["💜", "✿"], accesorio: "💜", guirnalda: false,
    colores: { fondo: "#5b21b6", texto: "#f5f3ff", acento: "#7c3aed" }, textoSugerido: "Feliz Día de la Mujer 💜",
  },
};

export const CONFIG_NORMAL: ConfigTema = { tema: "normal", inicio: null, fin: null, texto: "", cuentaRegresiva: false };

function fechaValida(valor: unknown) {
  return typeof valor === "string" && !Number.isNaN(Date.parse(valor)) ? valor : null;
}

/** Convierte lo guardado en la base de datos en una configuración válida. */
export function normalizarConfig(valor: unknown): ConfigTema {
  if (!valor || typeof valor !== "object") return CONFIG_NORMAL;
  const v = valor as Record<string, unknown>;
  const tema = typeof v.tema === "string" && v.tema in TEMAS ? (v.tema as IdTema) : "normal";
  return {
    tema,
    inicio: fechaValida(v.inicio),
    fin: fechaValida(v.fin),
    texto: typeof v.texto === "string" ? v.texto.slice(0, 140) : "",
    cuentaRegresiva: v.cuentaRegresiva === true,
  };
}

/** El tema que se ve ahora mismo, o null si no hay ninguno activo. */
export function temaVigente(config: ConfigTema, ahora = Date.now()): DefTema | null {
  if (config.tema === "normal") return null;
  if (config.inicio && ahora < Date.parse(config.inicio)) return null;
  if (config.fin && ahora >= Date.parse(config.fin)) return null;
  return TEMAS[config.tema];
}
