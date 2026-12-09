import { API_NEXO as API, type SesionApi, type UsuarioApi } from "@/lib/apiNexo";

export type Credenciales = { usuario: string; clave: string };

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
  path: string,
  init?: RequestInit & { token?: string }
): Promise<unknown> {
  const { token, ...rest } = init ?? {};
  const respuesta = await fetch(`${API}${path}`, {
    cache: "no-store",
    ...rest,
    headers: {
      ...(rest.body ? { "Content-Type": "application/json" } : undefined),
      ...(token ? { Authorization: `Bearer ${token}` } : undefined),
      ...rest.headers,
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

export async function registrarUsuario(datos: Credenciales) {
  return pedir("/auth/registro", {
    method: "POST",
    body: JSON.stringify(datos),
  }) as Promise<SesionApi>;
}

export async function iniciarSesion(datos: Credenciales) {
  return pedir("/auth/login", {
    method: "POST",
    body: JSON.stringify(datos),
  }) as Promise<SesionApi>;
}

export async function obtenerUsuarioActual(token: string) {
  return pedir("/auth/me", { token }) as Promise<UsuarioApi>;
}

export async function cerrarSesion(token: string) {
  return pedir("/auth/logout", {
    method: "POST",
    token,
  });
}
