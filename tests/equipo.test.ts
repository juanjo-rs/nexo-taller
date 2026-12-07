import { describe, it, expect } from "vitest";
import { equipoReducer } from "../packages/dominio/equipoReducer";
import { probarReducer } from "./equipo.contrato";

describe("equipoReducer vía contrato", () => {
  it("pasa el contrato de probarReducer", () => {
    expect(probarReducer(equipoReducer)).toBe(true);
  });

  it("falla si el reducer admite duplicados", () => {
    const malo = (estado: number[], accion: { tipo: string; id?: number }) => {
      if (accion.tipo === "añadir" && accion.id !== undefined) {
        return [...estado, accion.id];
      }
      if (accion.tipo === "retirar" && accion.id !== undefined) {
        return estado.filter((id) => id !== accion.id);
      }
      if (accion.tipo === "vaciar") return [];
      return estado;
    };
    expect(probarReducer(malo)).toBe(false);
  });
});
