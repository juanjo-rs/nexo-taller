export type EntradaMision = {
  nombre: string;
  presupuesto: number;
  objetivo: number;
  rolesRequeridos: string[];
};

export type ErrorMision = "NOMBRE" | "PRESUPUESTO" | "OBJETIVO" | "ROLES";

const ROLES_VALIDOS = new Set(["Vanguardia", "Control", "Soporte"]);

function enteroEntre(valor: number, min: number, max: number): boolean {
  return Number.isInteger(valor) && valor >= min && valor <= max;
}

export function revisarMision(mision: EntradaMision): ErrorMision[] {
  const errores: ErrorMision[] = [];
  const { nombre, presupuesto, objetivo, rolesRequeridos } = mision;

  if (nombre.trim() === "") errores.push("NOMBRE");
  if (!enteroEntre(presupuesto, 1, 1000)) errores.push("PRESUPUESTO");
  if (!enteroEntre(objetivo, 1, 400)) errores.push("OBJETIVO");

  const rolesValidos =
    rolesRequeridos.every((rol) => ROLES_VALIDOS.has(rol)) &&
    new Set(rolesRequeridos).size === rolesRequeridos.length;
  if (!rolesValidos) errores.push("ROLES");

  return errores;
}
