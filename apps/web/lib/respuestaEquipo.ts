export type Equipo = {
  id: number;
  usuarioId: number;
  nombre: string;
  integrantes: number[];
  coste: number;
  potencia: number;
  roles: string[];
};

function esEnteroPositivo(valor: unknown): valor is number {
  return typeof valor === "number" && Number.isInteger(valor) && valor > 0;
}

function esNumeroFinitoNoNegativo(valor: unknown): valor is number {
  return typeof valor === "number" && Number.isFinite(valor) && valor >= 0;
}

export function esEquipo(valor: unknown): valor is Equipo {
  if (!valor || typeof valor !== "object") return false;
  const o = valor as Record<string, unknown>;

  if (!esEnteroPositivo(o.id) || !esEnteroPositivo(o.usuarioId)) return false;
  if (typeof o.nombre !== "string") return false;
  if (!Array.isArray(o.integrantes) || !o.integrantes.every(esEnteroPositivo)) {
    return false;
  }
  if (!esNumeroFinitoNoNegativo(o.coste) || !esNumeroFinitoNoNegativo(o.potencia)) {
    return false;
  }
  if (!Array.isArray(o.roles) || !o.roles.every((r) => typeof r === "string")) {
    return false;
  }
  return true;
}

export function interpretarEquipo(
  valor: unknown
): { ok: true; equipo: Equipo } | { ok: false; error: string } {
  if (esEquipo(valor)) {
    return { ok: true, equipo: valor };
  }
  return { ok: false, error: "Respuesta inválida" };
}
