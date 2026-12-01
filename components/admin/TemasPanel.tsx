"use client";

import { useEffect, useState } from "react";
import { Palette } from "lucide-react";
import { createSupabaseBrowserClient } from "@/utils/supabase/browser";
import { CONFIG_NORMAL, TEMAS, normalizarConfig, temaVigente, type ConfigTema, type IdTema } from "@/utils/temas";

const ZONA = "America/Bogota";

/** "2026-12-24" del instante dado, en hora de Colombia. */
function diaColombia(ms: number) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: ZONA, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ms));
}

/** Medianoche de Colombia (UTC-5, sin horario de verano) del día dado. */
function medianoche(dia: string, sumarDias = 0) {
  const fecha = new Date(`${dia}T00:00:00-05:00`);
  fecha.setUTCDate(fecha.getUTCDate() + sumarDias);
  return fecha.toISOString();
}

const fechaLarga = (ms: number) =>
  new Intl.DateTimeFormat("es-CO", { timeZone: ZONA, day: "numeric", month: "long", year: "numeric" }).format(new Date(ms));

export default function TemasPanel() {
  const [config, setConfig] = useState<ConfigTema | null>(null);
  const [tema, setTema] = useState<IdTema>("normal");
  const [desde, setDesde] = useState("");
  const [hasta, setHasta] = useState("");
  const [texto, setTexto] = useState("");
  const [cuenta, setCuenta] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");

  const cargarFormulario = (c: ConfigTema) => {
    setConfig(c);
    setTema(c.tema);
    setDesde(c.inicio ? diaColombia(Date.parse(c.inicio)) : "");
    // "fin" es la medianoche en que se apaga: el último día es el anterior.
    setHasta(c.fin ? diaColombia(Date.parse(c.fin) - 1) : "");
    setTexto(c.texto);
    setCuenta(c.cuentaRegresiva);
  };

  useEffect(() => {
    (async () => {
      const { data, error: errorLeer } = await createSupabaseBrowserClient()
        .from("store_settings").select("value").eq("key", "tema_tienda").maybeSingle();
      if (errorLeer) setError("No se pudo leer el tema actual.");
      cargarFormulario(normalizarConfig(data?.value));
    })();
  }, []);

  const escoger = (id: IdTema) => {
    // Si el texto era el sugerido del tema anterior (o estaba vacío), pone el del nuevo.
    if (!texto.trim() || texto === TEMAS[tema].textoSugerido) setTexto(TEMAS[id].textoSugerido);
    setTema(id);
  };

  const guardar = async (nuevo: ConfigTema, mensaje: string) => {
    if (nuevo.inicio && nuevo.fin && Date.parse(nuevo.fin) <= Date.parse(nuevo.inicio)) {
      setError("La fecha final debe ser igual o posterior a la inicial.");
      return;
    }
    setGuardando(true);
    setError("");
    setAviso("");
    const { data, error: errorGuardar } = await createSupabaseBrowserClient()
      .from("store_settings")
      .update({ value: nuevo, updated_at: new Date().toISOString() })
      .eq("key", "tema_tienda")
      .select("key");
    if (errorGuardar || !data?.length) setError("No se pudo guardar el tema. Intenta de nuevo.");
    else {
      cargarFormulario(nuevo);
      setAviso(mensaje);
    }
    setGuardando(false);
  };

  const guardarFormulario = () => guardar({
    tema,
    inicio: tema !== "normal" && desde ? medianoche(desde) : null,
    fin: tema !== "normal" && hasta ? medianoche(hasta, 1) : null,
    texto: tema !== "normal" ? texto.trim().slice(0, 140) : "",
    cuentaRegresiva: tema !== "normal" && cuenta && !!hasta,
  }, "Tema guardado. La tienda se actualiza en máximo 1 minuto.");

  if (!config) return <p className="py-16 text-center text-sm text-stone-500">Cargando tema...</p>;

  const def = TEMAS[tema];
  const vigente = temaVigente(config);
  const ahora = Date.now();
  let estado = "La tienda está con el estilo normal.";
  if (vigente) estado = `Activo ahora: ${vigente.emoji} ${vigente.nombre}${config.fin ? `, hasta el ${fechaLarga(Date.parse(config.fin) - 1)}` : ""}.`;
  else if (config.tema !== "normal" && config.inicio && ahora < Date.parse(config.inicio)) estado = `Programado: ${TEMAS[config.tema].emoji} ${TEMAS[config.tema].nombre} empieza el ${fechaLarga(Date.parse(config.inicio))}.`;
  else if (config.tema !== "normal") estado = `${TEMAS[config.tema].nombre} ya terminó: la tienda está con el estilo normal.`;

  return (
    <section className="mt-5 space-y-5">
      <div className="flex items-start gap-3 border border-stone-300 bg-white p-5">
        <Palette size={22} className="mt-0.5 shrink-0 text-emerald-900" />
        <div>
          <h3 className="font-semibold text-stone-900">Tema de la tienda</h3>
          <p className="mt-1 text-sm text-stone-600">{estado}</p>
          <p className="mt-1 text-xs text-stone-500">Escoge un tema y las fechas: se prende y se apaga solo. Los precios con descuento se manejan aparte.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {Object.values(TEMAS).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => escoger(t.id)}
            aria-pressed={tema === t.id}
            className={`flex items-center gap-3 border bg-white p-3 text-left text-sm ${tema === t.id ? "border-emerald-900 ring-2 ring-emerald-900" : "border-stone-300 hover:border-stone-500"}`}
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center text-xl" style={{ background: t.colores.fondo }} aria-hidden="true">{t.emoji}</span>
            <span className="font-medium text-stone-900">{t.nombre}</span>
          </button>
        ))}
      </div>

      {tema !== "normal" && (
        <div className="space-y-4 border border-stone-300 bg-white p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-medium text-stone-600">Desde (vacío = desde ya)
              <input type="date" value={desde} onChange={(e) => setDesde(e.target.value)} className="mt-1 block w-full border border-stone-300 px-3 py-2 text-sm text-stone-900" />
            </label>
            <label className="text-xs font-medium text-stone-600">Hasta, inclusive (vacío = hasta que lo apagues)
              <input type="date" value={hasta} min={desde || undefined} onChange={(e) => setHasta(e.target.value)} className="mt-1 block w-full border border-stone-300 px-3 py-2 text-sm text-stone-900" />
            </label>
          </div>
          <label className="block text-xs font-medium text-stone-600">Texto de la franja de arriba
            <input value={texto} maxLength={140} onChange={(e) => setTexto(e.target.value)} placeholder={def.textoSugerido} className="mt-1 block w-full border border-stone-300 px-3 py-2 text-sm text-stone-900" />
          </label>
          <label className={`flex items-center gap-2 text-sm ${hasta ? "text-stone-700" : "text-stone-400"}`}>
            <input type="checkbox" checked={cuenta && !!hasta} disabled={!hasta} onChange={(e) => setCuenta(e.target.checked)} />
            Mostrar cuenta regresiva hasta la fecha final {hasta ? "" : "(pon una fecha final)"}
          </label>
          <div>
            <p className="mb-1 text-xs font-medium text-stone-500">Vista previa</p>
            <div className="px-4 py-2 text-center text-xs font-semibold" style={{ background: def.colores.fondo, color: def.colores.texto }}>
              {texto.trim() || def.textoSugerido}
            </div>
            <p className="mt-1 text-xs text-stone-500">
              {def.particulas === "nieve" ? "Cae nieve" : def.particulas ? `Caen ${def.particulas.join(" ")}` : "Sin nada cayendo"}
              {" · "}
              {def.accesorio === "gorro" ? "gorro de Navidad en los productos" : def.accesorio ? `${def.accesorio} en los productos` : "sin adorno en los productos"}
              {def.guirnalda ? " · luces bajo el menú" : ""}
            </p>
          </div>
        </div>
      )}

      {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
      {aviso && <p className="text-sm text-emerald-800" role="status">{aviso}</p>}

      <div className="flex flex-wrap justify-end gap-2">
        {config.tema !== "normal" && (
          <button type="button" disabled={guardando} onClick={() => void guardar(CONFIG_NORMAL, "Tema apagado. La tienda vuelve al estilo normal en máximo 1 minuto.")} className="border border-stone-300 bg-white px-4 py-2 text-sm hover:bg-stone-50 disabled:opacity-50">
            Apagar tema
          </button>
        )}
        <button type="button" disabled={guardando} onClick={() => void guardarFormulario()} className="bg-emerald-950 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-900 disabled:opacity-50">
          {guardando ? "Guardando..." : "Guardar tema"}
        </button>
      </div>
    </section>
  );
}
