"use client";

import { createContext, useContext } from "react";
import { CONFIG_NORMAL, temaVigente, type ConfigTema, type DefTema } from "@/utils/temas";

const ContextoTema = createContext<{ tema: DefTema | null; config: ConfigTema }>({ tema: null, config: CONFIG_NORMAL });

export function TemaProvider({ config, children }: { config: ConfigTema; children: React.ReactNode }) {
  return <ContextoTema.Provider value={{ tema: temaVigente(config), config }}>{children}</ContextoTema.Provider>;
}

/** Tema de temporada activo (null si la tienda está en estilo normal). */
export function useTema() {
  return useContext(ContextoTema);
}
