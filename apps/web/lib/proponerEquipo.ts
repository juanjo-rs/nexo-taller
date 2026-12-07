import type { Heroe } from "@dominio/tipos";
import { resumirEquipo } from "@dominio/resumir";
import type { MisionPlan } from "@/components/Planificador";

function cumple(equipo: Heroe[], mision: MisionPlan): boolean {
  if (equipo.length < 2 || equipo.length > 4) return false;
  const resumen = resumirEquipo(equipo);
  if (resumen.coste > mision.presupuesto) return false;
  if (resumen.potencia < mision.objetivo) return false;
  return mision.rolesRequeridos.every((rol) => resumen.roles.includes(rol));
}

function combinaciones(heroes: Heroe[], tamano: number): Heroe[][] {
  const out: Heroe[][] = [];
  function rec(inicio: number, actual: Heroe[]) {
    if (actual.length === tamano) {
      out.push([...actual]);
      return;
    }
    for (let i = inicio; i < heroes.length; i++) {
      actual.push(heroes[i]);
      rec(i + 1, actual);
      actual.pop();
    }
  }
  rec(0, []);
  return out;
}

/** Busca un equipo válido priorizando conservar integrantes actuales. */
export function proponerEquipo(
  heroes: Heroe[],
  mision: MisionPlan,
  actualesIds: number[],
): Heroe[] | null {
  const actuales = new Set(actualesIds);
  let mejor: Heroe[] | null = null;
  let mejorScore = -1;

  for (const tamano of [2, 3, 4]) {
    for (const equipo of combinaciones(heroes, tamano)) {
      if (!cumple(equipo, mision)) continue;
      const conservados = equipo.filter((h) => actuales.has(h.id)).length;
      const resumen = resumirEquipo(equipo);
      const score =
        conservados * 1000 +
        resumen.potencia -
        resumen.coste -
        equipo.length * 5;
      if (score > mejorScore) {
        mejorScore = score;
        mejor = equipo;
      }
    }
  }

  return mejor;
}
