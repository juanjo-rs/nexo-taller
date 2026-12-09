"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { z } from "zod";
import { guardarMision } from "@/lib/misiones";

const ROLES = ["Vanguardia", "Control", "Soporte"] as const;

const esquema = z.object({
  nombre: z.string().trim().min(1, "El nombre es obligatorio"),
  descripcion: z.string().trim().min(1, "La descripción es obligatoria"),
  riesgo: z.enum(["Moderado", "Alto", "Crítico"], {
    message: "Riesgo inválido",
  }),
  presupuesto: z.coerce.number().int().positive("Presupuesto inválido"),
  objetivo: z.coerce.number().int().positive("Potencia mínima inválida"),
  rolesRequeridos: z
    .array(z.enum(ROLES))
    .min(1, "Elige al menos un rol requerido"),
});

export type ResultadoPublicar =
  | { ok: true; id: number; nombre: string; publicadaPor: string }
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
    descripcion: formData.get("descripcion"),
    riesgo: formData.get("riesgo"),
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
    const mision = await guardarMision({
      ...parseado.data,
      publicadaPor: session.user.id,
    });
    revalidatePath("/");
    revalidatePath("/formacion");
    return {
      ok: true,
      id: mision.id,
      nombre: mision.nombre,
      publicadaPor: session.user.id,
    };
  } catch {
    return { ok: false, mensaje: "No se pudo guardar la misión." };
  }
}
