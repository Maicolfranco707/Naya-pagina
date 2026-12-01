"use client";

import { useEffect, useState } from "react";
import { useTema } from "@/components/campana/TemaProvider";

function partes(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [
    { valor: Math.floor(s / 86400), etiqueta: "días" },
    { valor: Math.floor((s % 86400) / 3600), etiqueta: "horas" },
    { valor: Math.floor((s % 3600) / 60), etiqueta: "min" },
    { valor: s % 60, etiqueta: "seg" },
  ];
}

/** Último día del tema (el fin se guarda como el momento en que se apaga, a la medianoche). */
function ultimoDia(fin: number) {
  return new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "long", timeZone: "America/Bogota" }).format(new Date(fin - 1));
}

/** Cuenta regresiva hasta el fin del tema, si se activó en Admin → Temas. */
export default function CuentaRegresiva({ compacta = false, onComprar }: { compacta?: boolean; onComprar?: () => void }) {
  const { tema, config } = useTema();
  const [ahora, setAhora] = useState<number | null>(null);

  useEffect(() => {
    setAhora(Date.now());
    const id = window.setInterval(() => setAhora(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const fin = config.fin ? Date.parse(config.fin) : NaN;
  if (!tema || !config.cuentaRegresiva || Number.isNaN(fin) || ahora === null || ahora >= fin) return null;
  const tiempo = partes(fin - ahora);

  if (compacta) {
    return (
      <p className="bf-mini">
        <strong>{tema.emoji} {tema.nombre}</strong>
        <span>Termina en {tiempo[0].valor}d {tiempo[1].valor}h {tiempo[2].valor}m {tiempo[3].valor}s</span>
      </p>
    );
  }

  return (
    <section className="bf-franja" aria-label={`${tema.nombre}: cuenta regresiva`}>
      <div className="bf-franja__texto">
        <p className="bf-franja__eyebrow">Hasta el {ultimoDia(fin)}</p>
        <h2>{tema.nombre} <span>{tema.emoji}</span></h2>
        {config.texto && <p>{config.texto}</p>}
      </div>
      <div className="bf-franja__reloj" role="timer" aria-live="off">
        {tiempo.map((t) => (
          <div key={t.etiqueta}>
            <strong>{String(t.valor).padStart(2, "0")}</strong>
            <small>{t.etiqueta}</small>
          </div>
        ))}
      </div>
      {onComprar && (
        <button type="button" className="bf-franja__cta" onClick={onComprar}>Ver productos</button>
      )}
    </section>
  );
}
