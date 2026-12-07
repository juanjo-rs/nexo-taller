import { describe, it, expect } from "vitest";
import { resumirEquipo } from "../packages/dominio/resumir";
import type { Heroe } from "../packages/dominio/tipos";

function heroe(parcial: Partial<Heroe> & Pick<Heroe, "id" | "nombre">): Heroe {
  return {
    rol: "Vanguardia",
    coste: 10,
    fuerza: 10,
    inteligencia: 10,
    velocidad: 10,
    ...parcial,
  };
}

describe("resumirEquipo", () => {
  it("admite un equipo vacío", () => {
    expect(resumirEquipo([])).toEqual({ coste: 0, potencia: 0, roles: [] });
  });

  it("suma el presupuesto (coste) del equipo", () => {
    const equipo = [
      heroe({ id: 1, nombre: "A", coste: 20 }),
      heroe({ id: 2, nombre: "B", coste: 30 }),
      heroe({ id: 3, nombre: "C", coste: 40 }),
    ];
    expect(resumirEquipo(equipo).coste).toBe(90);
  });

  it("elimina roles duplicados", () => {
    const equipo = [
      heroe({ id: 1, nombre: "A", rol: "Soporte" }),
      heroe({ id: 2, nombre: "B", rol: "Control" }),
      heroe({ id: 3, nombre: "C", rol: "Soporte" }),
    ];
    expect(resumirEquipo(equipo).roles).toEqual(["Soporte", "Control"]);
  });

  it("redondea la potencia al promedio de stats", () => {
    // suma = 100+50+61 = 211 → Math.round(211/3) = 70
    const equipo = [
      heroe({
        id: 1,
        nombre: "A",
        fuerza: 100,
        inteligencia: 50,
        velocidad: 61,
      }),
    ];
    expect(resumirEquipo(equipo).potencia).toBe(70);
  });
});
