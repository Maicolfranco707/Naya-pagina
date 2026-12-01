"use client";

import { useTema } from "@/components/campana/TemaProvider";

/** Adorno del tema en la esquina de cada producto: gorro de Navidad, corazón, calabaza… */
export default function AccesorioTema({ className = "" }: { className?: string }) {
  const { tema } = useTema();
  if (!tema?.accesorio) return null;
  if (tema.accesorio !== "gorro") {
    return <span className={`accesorio-tema accesorio-tema--emoji ${className}`} aria-hidden="true">{tema.accesorio}</span>;
  }
  return (
    <svg className={`accesorio-tema ${className}`} viewBox="0 0 64 56" aria-hidden="true" focusable="false">
      <path d="M8 44 C10 26 22 10 40 8 C50 7 56 14 58 24 C54 18 48 16 44 20 C40 26 44 36 48 44 Z" fill="#c62828" />
      <path d="M40 8 C50 7 56 14 58 24 C55 20 51 19 48 21 C47 15 44 11 40 8 Z" fill="#a51f1f" />
      <rect x="4" y="40" width="48" height="12" rx="6" fill="#fbf7ef" />
      <circle cx="58" cy="26" r="6" fill="#fbf7ef" />
    </svg>
  );
}
