import type { CSSProperties } from "react";
import type { Heroe } from "@dominio/tipos";

const SPRITE_RETRATO =
  "https://frontend-ucaldas-yanethm.fly.dev/imagenes/nexo/agentes.png";
const SPRITE_CUERPO =
  "https://frontend-ucaldas-yanethm.fly.dev/imagenes/nexo/cuerpos-completos.png";

type Modo = "retrato" | "cuerpo";

/** Misma fórmula visual que la referencia: --col / --fila + sprite. */
export function estiloRetrato(
  heroe: Pick<Heroe, "arte">,
  modo: Modo = "retrato",
): CSSProperties {
  const col = heroe.arte?.columna ?? 0;
  const fila = heroe.arte?.fila ?? 0;
  const retrato =
    modo === "cuerpo"
      ? heroe.arte?.cuerpoCompleto || SPRITE_CUERPO
      : heroe.arte?.retrato || SPRITE_RETRATO;

  return {
    ["--col" as string]: col,
    ["--fila" as string]: fila,
    backgroundImage: `url(${retrato})`,
  };
}
