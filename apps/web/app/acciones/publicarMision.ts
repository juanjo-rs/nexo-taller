"use server";

import { auth } from "@/auth";
import { z } from "zod";

const esquema = z.object({
  nombre: z.string().trim().min(1, "El nombre es obligatorio"),
  presupuesto: z.coerce.number().nonnegative("Presupuesto inválido"),
});

export type ResultadoPublicar =
  | { ok: true; nombre: string; presupuesto: number; publicadaPor: string }
  | { ok: false; mensaje: string };

export async function publicarMision(
  _prev: ResultadoPublicar | null,
  formData: FormData,
): Promise<ResultadoPublicar> {
  const session = await auth();
  if (!session?.user?.id) {
    return { ok: false, mensaje: "Necesitas iniciar sesión." };
  }
  if (session.user.rol !== "coordinador") {
    return { ok: false, mensaje: "Solo el coordinador puede publicar misiones." };
  }

  const parseado = esquema.safeParse({
    nombre: formData.get("nombre"),
    presupuesto: formData.get("presupuesto"),
  });
  if (!parseado.success) {
    return {
      ok: false,
      mensaje: parseado.error.issues[0]?.message ?? "Datos inválidos",
    };
  }

  // Misma regla que POST /api/misiones/publicar (lab: confirma en servidor).
  return {
    ok: true,
    nombre: parseado.data.nombre,
    presupuesto: parseado.data.presupuesto,
    publicadaPor: session.user.id,
  };
}
