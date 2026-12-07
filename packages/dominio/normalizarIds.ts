export function normalizarIds(valor: unknown): number[] {
  if (!Array.isArray(valor)) return [];

  const vistos = new Set<number>();
  const resultado: number[] = [];

  for (const item of valor) {
    if (typeof item !== "number") continue;
    if (!Number.isInteger(item) || item <= 0) continue;
    if (vistos.has(item)) continue;
    vistos.add(item);
    resultado.push(item);
  }

  return resultado;
}
