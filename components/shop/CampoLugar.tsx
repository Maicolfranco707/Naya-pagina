"use client";

import { useId } from "react";

/**
 * Campo para escribir un departamento o municipio con sugerencias de la lista oficial.
 * Si la persona no lo encuentra, puede escribirlo igual; al salir del campo se corrige
 * a la forma oficial cuando coincide (tildes, mayúsculas).
 */
export default function CampoLugar({
  name,
  value,
  opciones,
  onChange,
  corregir,
  placeholder,
  className,
  autoComplete,
  requerido = true,
}: {
  name: string;
  value: string;
  opciones: string[];
  onChange: (valor: string) => void;
  corregir: (valor: string) => string;
  placeholder?: string;
  className?: string;
  autoComplete?: string;
  requerido?: boolean;
}) {
  const lista = useId();
  return (
    <>
      <input
        name={name}
        required={requerido}
        className={className}
        list={lista}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={(e) => {
          const oficial = corregir(e.target.value.trim());
          if (oficial !== e.target.value) onChange(oficial);
        }}
      />
      <datalist id={lista}>
        {opciones.map((o) => <option key={o} value={o} />)}
      </datalist>
    </>
  );
}
