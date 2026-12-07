const API = "/api/nexo/v2";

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

async function pedir(
  token: string,
  path: string,
  init?: RequestInit
): Promise<unknown> {
  const respuesta = await fetch(`${API}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(init?.body
        ? { "Content-Type": "application/json" }
        : undefined),
      ...init?.headers,
    },
  });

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

  if (respuesta.status === 204) {
    return undefined;
  }

  return respuesta.json();
}

// —— Equipos ——

export async function listarEquipos(token: string) {
  return pedir(token, "/equipos");
}

export async function obtenerEquipo(token: string, id: number) {
  return pedir(token, `/equipos/${id}`);
}

export async function crearEquipo(
  token: string,
  datos: Record<string, unknown>
) {
  return pedir(token, "/equipos", {
    method: "POST",
    body: JSON.stringify(datos),
  });
}

export async function reemplazarEquipo(
  token: string,
  id: number,
  datos: Record<string, unknown>
) {
  return pedir(token, `/equipos/${id}`, {
    method: "PUT",
    body: JSON.stringify(datos),
  });
}

export async function actualizarEquipo(
  token: string,
  id: number,
  datos: Record<string, unknown>
) {
  return pedir(token, `/equipos/${id}`, {
    method: "PATCH",
    body: JSON.stringify(datos),
  });
}

export async function eliminarEquipo(token: string, id: number) {
  return pedir(token, `/equipos/${id}`, { method: "DELETE" });
}

// —— Asignaciones ——

export async function listarAsignaciones(token: string) {
  return pedir(token, "/asignaciones");
}

export async function obtenerAsignacion(token: string, id: number) {
  return pedir(token, `/asignaciones/${id}`);
}

export async function crearAsignacion(
  token: string,
  datos: Record<string, unknown>
) {
  return pedir(token, "/asignaciones", {
    method: "POST",
    body: JSON.stringify(datos),
  });
}

export async function reemplazarAsignacion(
  token: string,
  id: number,
  datos: Record<string, unknown>
) {
  return pedir(token, `/asignaciones/${id}`, {
    method: "PUT",
    body: JSON.stringify(datos),
  });
}

export async function actualizarAsignacion(
  token: string,
  id: number,
  datos: Record<string, unknown>
) {
  return pedir(token, `/asignaciones/${id}`, {
    method: "PATCH",
    body: JSON.stringify(datos),
  });
}

export async function eliminarAsignacion(token: string, id: number) {
  return pedir(token, `/asignaciones/${id}`, { method: "DELETE" });
}
