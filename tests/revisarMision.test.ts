import { describe, it, expect } from "vitest";
import { revisarMision } from "../packages/dominio/revisarMision";

const valida = {
  nombre: "Rescate del puerto",
  presupuesto: 100,
  objetivo: 180,
  rolesRequeridos: ["Vanguardia", "Control"],
};

describe("revisarMision", () => {
  it("devuelve [] si todo cumple", () => {
    expect(revisarMision(valida)).toEqual([]);
  });

  it("acepta una lista de roles vacía", () => {
    expect(revisarMision({ ...valida, rolesRequeridos: [] })).toEqual([]);
  });

  it("acepta los límites 1 y 1000 / 1 y 400", () => {
    expect(revisarMision({ ...valida, presupuesto: 1, objetivo: 400 })).toEqual([]);
    expect(revisarMision({ ...valida, presupuesto: 1000, objetivo: 1 })).toEqual([]);
  });

  it("rechaza un nombre de solo espacios", () => {
    expect(revisarMision({ ...valida, nombre: "   " })).toEqual(["NOMBRE"]);
  });

  it("rechaza presupuesto y objetivo fuera de rango o no enteros", () => {
    expect(revisarMision({ ...valida, presupuesto: 0 })).toEqual(["PRESUPUESTO"]);
    expect(revisarMision({ ...valida, presupuesto: 10.5 })).toEqual(["PRESUPUESTO"]);
    expect(revisarMision({ ...valida, objetivo: 401 })).toEqual(["OBJETIVO"]);
    expect(revisarMision({ ...valida, objetivo: NaN })).toEqual(["OBJETIVO"]);
  });

  it("rechaza roles desconocidos o duplicados", () => {
    expect(revisarMision({ ...valida, rolesRequeridos: ["Tanque"] })).toEqual(["ROLES"]);
    expect(
      revisarMision({ ...valida, rolesRequeridos: ["Control", "Control"] }),
    ).toEqual(["ROLES"]);
  });

  it("devuelve todos los errores en orden", () => {
    expect(
      revisarMision({
        nombre: "",
        presupuesto: 1001,
        objetivo: 0,
        rolesRequeridos: ["Soporte", "Soporte"],
      }),
    ).toEqual(["NOMBRE", "PRESUPUESTO", "OBJETIVO", "ROLES"]);
  });

  it("no modifica la misión", () => {
    const mision = { ...valida, rolesRequeridos: ["Control", "Control"] };
    const copia = structuredClone(mision);
    revisarMision(mision);
    expect(mision).toEqual(copia);
  });
});
