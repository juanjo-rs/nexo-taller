const API = "/api/nexo/v2";

export type EntradaEquipo = { nombre: string; integrantes: number[] };

function mensajeDeApi(cuerpo: unknown): string | undefined {
  if (!cuerpo || typeof cuerpo !== "object") return undefined;
  const o = cuerpo as Record<string, unknown>;
  if (typeof o.mensaje === "string") return o.mensaje;
  if (typeof o.message === "string") return o.message;
  if (typeof o.error === "string") return o.error;
  if (o.error && typeof o.error === "object") {
    const anidado = o.error as Record<string, unknown>;
    if (typeof anidado.mensaje === "string") return anidado.mensaje;
  }
  return undefined;
}

async function pedir(url: string, init?: RequestInit): Promise<unknown> {
  const respuesta = await fetch(url, init);
  if (!respuesta.ok) {
    let cuerpo: unknown = null;
    try {
      cuerpo = await respuesta.json();
    } catch {
      cuerpo = null;
    }
    const mensaje = mensajeDeApi(cuerpo) ?? String(respuesta.status);
    const error = new Error(mensaje) as Error & {
      status: number;
      mensaje: string;
    };
    error.status = respuesta.status;
    error.mensaje = mensajeDeApi(cuerpo) ?? mensaje;
    throw error;
  }
  return respuesta.json();
}

export async function obtenerHeroes(pagina: number) {
  return pedir(`${API}/heroes?pagina=${pagina}`);
}

export async function obtenerHeroe(id: number) {
  return pedir(`${API}/heroes/${id}`);
}

export async function crearEquipo(token: string, datos: EntradaEquipo) {
  return pedir(`${API}/equipos`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(datos),
  });
}
