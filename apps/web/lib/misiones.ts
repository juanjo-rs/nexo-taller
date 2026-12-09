import { listarTodo, pedirApi } from "@/lib/apiNexo";

export type Mision = {
  id: number;
  nombre: string;
  descripcion: string;
  riesgo: string;
  presupuesto: number;
  objetivo: number;
  rolesRequeridos: string[];
};

export type Lugar = { id: number; nombre: string };

export type EntradaMision = {
  nombre: string;
  lugarId: number;
  presupuesto: number;
  objetivo: number;
  rolesRequeridos: string[];
};

type MisionApi = Partial<Mision> &
  Pick<Mision, "id" | "nombre" | "presupuesto" | "objetivo" | "rolesRequeridos">;

// Las misiones publicadas por coordinación no traen riesgo ni descripción.
function normalizar(mision: MisionApi): Mision {
  return {
    ...mision,
    riesgo: mision.riesgo ?? "Nueva",
    descripcion: mision.descripcion ?? "Misión publicada por coordinación.",
  };
}

/** Sin token: misiones comunes. Con token: también las publicadas por esa cuenta. */
export async function cargarMisiones(token?: string): Promise<Mision[]> {
  try {
    const misiones = await listarTodo<MisionApi>("/misiones", token);
    return misiones.map(normalizar);
  } catch {
    return [];
  }
}

export async function cargarLugares(): Promise<Lugar[]> {
  try {
    return await listarTodo<Lugar>("/lugares");
  } catch {
    return [];
  }
}

export function publicarMisionApi(token: string, entrada: EntradaMision) {
  return pedirApi<MisionApi>("/misiones", {
    method: "POST",
    body: entrada,
    token,
  }).then(normalizar);
}
