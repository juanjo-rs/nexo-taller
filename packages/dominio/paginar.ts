import { cargarJSON } from "./cargar";

export type Pagina<T> = { results: T[]; next: string | null };

export async function cargarPaginas<T>(
  url: string,
  signal?: AbortSignal
): Promise<T[]> {
  const resultado: T[] = [];
  const vistas = new Set<string>();
  let siguiente: string | null = url;

  while (siguiente) {
    if (vistas.has(siguiente)) {
      throw new Error(`next repetido en paginación: ${siguiente}`);
    }
    vistas.add(siguiente);

    const pagina: Pagina<T> = await cargarJSON<Pagina<T>>(siguiente, signal);
    if (!pagina || !Array.isArray(pagina.results)) {
      throw new Error("Página inválida: falta results[]");
    }

    resultado.push(...pagina.results);
    siguiente = pagina.next ?? null;
  }

  return resultado;
}
