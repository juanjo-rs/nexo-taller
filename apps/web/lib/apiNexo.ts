import type { Rol } from "@/lib/usuarios";

export const API_NEXO = (
  process.env.NEXT_PUBLIC_NEXO_API ||
  "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2"
).replace(/\/+$/, "");

export type UsuarioApi = { id: number; usuario: string; rol: Rol };
export type SesionApi = { token: string; expiraEn: string; usuario: UsuarioApi };

export class ErrorApi extends Error {
  constructor(
    readonly status: number,
    mensaje: string,
  ) {
    super(mensaje);
  }
}

function mensajeDe(cuerpo: unknown, status: number): string {
  if (cuerpo && typeof cuerpo === "object" && "error" in cuerpo) {
    const error = (cuerpo as { error?: { mensaje?: unknown } }).error;
    if (typeof error?.mensaje === "string") return error.mensaje;
  }
  return `HTTP ${status}`;
}

export async function pedirApi<T>(
  ruta: string,
  opciones: { method?: string; body?: unknown; token?: string } = {},
): Promise<T> {
  const { method = "GET", body, token } = opciones;
  const respuesta = await fetch(`${API_NEXO}${ruta}`, {
    method,
    cache: "no-store",
    headers: {
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!respuesta.ok) {
    const cuerpo = await respuesta.json().catch(() => null);
    throw new ErrorApi(respuesta.status, mensajeDe(cuerpo, respuesta.status));
  }
  if (respuesta.status === 204) return undefined as T;
  return (await respuesta.json()) as T;
}

type Pagina<T> = { results: T[]; next: string | null };

/** Sigue `next` hasta null; con token incluye los recursos propios. */
export async function listarTodo<T>(ruta: string, token?: string): Promise<T[]> {
  const resultado: T[] = [];
  let pagina = 1;
  for (;;) {
    const separador = ruta.includes("?") ? "&" : "?";
    const datos = await pedirApi<Pagina<T>>(
      `${ruta}${separador}pagina=${pagina}`,
      { token },
    );
    resultado.push(...datos.results);
    if (!datos.next || datos.results.length === 0) return resultado;
    pagina += 1;
  }
}
