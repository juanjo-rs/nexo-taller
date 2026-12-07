import { auth } from "@/auth";
import { buscarUsuario } from "@/lib/usuarios";
import type { Rol } from "@/lib/usuarios";

export type SesionActiva = {
  userId: string;
  rol: Rol;
};

/** Sesión Auth.js o Bearer de laboratorio (mismo id de usuario). El rol NUNCA se toma del body. */
export async function sesionDesdeRequest(
  request: Request
): Promise<SesionActiva | null> {
  const session = await auth();
  if (session?.user?.id) {
    return {
      userId: session.user.id,
      rol: session.user.rol,
    };
  }

  const authHeader = request.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    const id = authHeader.slice("Bearer ".length).trim();
    const usuario = buscarUsuario(id);
    if (usuario) {
      return { userId: usuario.id, rol: usuario.rol };
    }
  }

  return null;
}
