"use server";

import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { auth, signIn, signOut } from "@/auth";
import { cerrarSesion as cerrarSesionApi, registrarUsuario } from "@/lib/autenticacion";

function volverConError(mensaje: string, usuario: string): never {
  const params = new URLSearchParams({ error: mensaje, usuario });
  redirect(`/login?${params}`);
}

function estadoDe(error: unknown): number | undefined {
  return (error as { status?: number })?.status;
}

async function entrarCon(usuario: string, clave: string) {
  try {
    await signIn("credentials", { usuario, clave, redirectTo: "/formacion" });
  } catch (error) {
    if (error instanceof AuthError) {
      volverConError("Usuario o clave incorrectos.", usuario);
    }
    throw error;
  }
}

export async function iniciarSesion(formData: FormData) {
  const usuario = String(formData.get("usuario") ?? "").trim();
  const clave = String(formData.get("clave") ?? "");
  await entrarCon(usuario, clave);
}

export async function registrarse(formData: FormData) {
  const usuario = String(formData.get("usuario") ?? "").trim();
  const clave = String(formData.get("clave") ?? "");
  try {
    await registrarUsuario({ usuario, clave });
  } catch (error) {
    const estado = estadoDe(error);
    const mensaje =
      estado === 409
        ? "Ese alias ya existe. Inicia sesión o elige otro."
        : estado === 400
          ? "Alias: 3–40 caracteres (a-z, 0-9, - y _). Clave: 10–128 caracteres."
          : error instanceof Error
            ? error.message
            : "No se pudo crear la cuenta.";
    volverConError(mensaje, usuario);
  }
  await entrarCon(usuario, clave);
}

export async function cerrarSesion() {
  const session = await auth();
  if (session?.token) {
    await cerrarSesionApi(session.token).catch(() => undefined);
  }
  await signOut({ redirectTo: "/" });
}
