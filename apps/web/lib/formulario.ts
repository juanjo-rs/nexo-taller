import { z } from "zod";

export const equipoSchema = z.object({
  nombre: z.string().trim().min(3).max(60),
  integrantes: z
    .array(z.number().int().positive())
    .min(2)
    .max(4)
    .refine((ids) => new Set(ids).size === ids.length, {
      message: "Integrantes duplicados",
    }),
});

export type EntradaEquipo = z.infer<typeof equipoSchema>;

export function leerFormulario(form: FormData) {
  const nombre = String(form.get("nombre") ?? "");
  const integrantes = form
    .getAll("integrantes")
    .map((valor) => Number(valor))
    .filter((id) => Number.isFinite(id));
  return equipoSchema.safeParse({ nombre, integrantes });
}
