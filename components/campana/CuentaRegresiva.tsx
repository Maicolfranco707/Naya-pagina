"use client";

import { useEffect, useState } from "react";
import { CAMPANA, FIN_CAMPANA } from "@/utils/promo";

function partes(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [
    { valor: Math.floor(s / 86400), etiqueta: "días" },
    { valor: Math.floor((s % 86400) / 3600), etiqueta: "horas" },
    { valor: Math.floor((s % 3600) / 60), etiqueta: "min" },
    { valor: s % 60, etiqueta: "seg" },
  ];
}

/** Cuenta regresiva hasta el fin de la campaña. */
export default function CuentaRegresiva({ compacta = false, onComprar }: { compacta?: boolean; onComprar?: () => void }) {
  const [ahora, setAhora] = useState<number | null>(null);

  useEffect(() => {
    setAhora(Date.now());
    const id = window.setInterval(() => setAhora(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!CAMPANA.activa || ahora === null || ahora >= FIN_CAMPANA.getTime()) return null;
  const tiempo = partes(FIN_CAMPANA.getTime() - ahora);

  if (compacta) {
    return (
      <p className="bf-mini">
        <strong>{CAMPANA.nombre} -{CAMPANA.porcentaje}%</strong>
        <span>Termina en {tiempo[0].valor}d {tiempo[1].valor}h {tiempo[2].valor}m {tiempo[3].valor}s</span>
      </p>
    );
  }

  return (
    <section className="bf-franja" aria-label={`${CAMPANA.nombre}: cuenta regresiva`}>
      <div className="bf-franja__texto">
        <p className="bf-franja__eyebrow">Solo hasta el 30 de noviembre</p>
        <h2>{CAMPANA.nombre} <span>-{CAMPANA.porcentaje}%</span></h2>
        <p>En toda la tienda, sin código. El regalo perfecto para esta Navidad.</p>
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
        <button type="button" className="bf-franja__cta" onClick={onComprar}>Comprar con descuento</button>
      )}
    </section>
  );
}
