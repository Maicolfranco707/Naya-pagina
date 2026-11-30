/** Celular colombiano: 10 dígitos que empiezan por 3 (acepta +57, espacios o guiones). Devuelve los 10 dígitos o null. */
export function celularColombiano(texto: string): string | null {
  let digitos = texto.replace(/\D/g, "");
  if (digitos.length === 12 && digitos.startsWith("57")) digitos = digitos.slice(2);
  return /^3\d{9}$/.test(digitos) ? digitos : null;
}

/** Cédula o NIT: entre 6 y 10 dígitos (sin puntos ni guiones). Devuelve los dígitos o null. */
export function documentoValido(texto: string): string | null {
  const digitos = texto.replace(/\D/g, "");
  return /^\d{6,10}$/.test(digitos) ? digitos : null;
}

export const ERROR_CELULAR = "Revisa el celular: debe tener 10 dígitos y empezar por 3 (ej: 300 123 4567).";
export const ERROR_DOCUMENTO = "Revisa la cédula o NIT: debe tener entre 6 y 10 números, sin puntos ni guiones.";
