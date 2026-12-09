"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { z } from "zod";
import { ErrorApi } from "@/lib/apiNexo";
import { publicarMisionApi } from "@/lib/misiones";

const esquema = z.object({
  nombre: z.string().trim().min(3, "El nombre necesita 3 a 60 caracteres").max(60),
  lugarId: z.coerce.number().int().positive("Elige un lugar"),
  presupuesto: z.coerce
    .number()
    .int()
    .min(1, "Presupuesto entre 1 y 1000")
    .max(1000, "Presupuesto entre 1 y 1000"),
  objetivo: z.coerce
    .number()
    .int()
    .min(1, "Potencia mínima entre 1 y 400")
    .max(400, "Potencia mínima entre 1 y 400"),
  rolesRequeridos: z
    .array(z.enum(["Vanguardia", "Control", "Soporte"]))
    .min(1, "Elige al menos un rol requerido"),
});

export type ResultadoPublicar =
  | { ok: true; id: number; nombre: string }
  | { ok: false; mensaje: string };

export async function publicarMision(
  _prev: ResultadoPublicar | null,
  formData: FormData,
): Promise<ResultadoPublicar> {
  const session = await auth();
  if (!session?.token) {
    return { ok: false, mensaje: "Necesitas iniciar sesión." };
  }

  const parseado = esquema.safeParse({
    nombre: formData.get("nombre"),
    lugarId: formData.get("lugarId"),
    presupuesto: formData.get("presupuesto"),
    objetivo: formData.get("objetivo"),
    rolesRequeridos: formData.getAll("rolesRequeridos"),
  });
  if (!parseado.success) {
    return {
      ok: false,
      mensaje: parseado.error.issues[0]?.message ?? "Datos inválidos",
    };
  }

  try {
    const mision = await publicarMisionApi(session.token, parseado.data);
    revalidatePath("/");
    revalidatePath("/formacion");
    return { ok: true, id: mision.id, nombre: mision.nombre };
  } catch (error) {
    if (error instanceof ErrorApi) {
      if (error.status === 403) {
        return { ok: false, mensaje: "Acceso denegado: tu cuenta no es coordinadora." };
      }
      if (error.status === 401) {
        return { ok: false, mensaje: "Tu sesión expiró. Vuelve a iniciar sesión." };
      }
      return { ok: false, mensaje: error.message };
    }
    return { ok: false, mensaje: "No se pudo publicar la misión. Reintenta." };
  }
}
