import { z } from "zod";
import type { Heroe } from "./tipos";

export const esquemaHeroe = z.object({
  id: z.number(),
  nombre: z.string().min(1),
  rol: z.string().min(1),
  coste: z.number(),
  fuerza: z.number(),
  inteligencia: z.number(),
  velocidad: z.number(),
  poder: z.string().optional(),
  descripcion: z.string().optional(),
  arte: z
    .object({
      retrato: z.string(),
      cuerpoCompleto: z.string().optional(),
      columna: z.number(),
      fila: z.number(),
      columnas: z.number(),
      filas: z.number(),
    })
    .optional(),
});

export const esquemaCatalogo = z.object({
  heroes: z.array(esquemaHeroe),
});

export function parsearCatalogo(datos: unknown): Heroe[] {
  const resultado = esquemaCatalogo.safeParse(datos);
  if (!resultado.success) {
    const detalle = resultado.error.issues
      .map((issue) => issue.path.join(".") + ": " + issue.message)
      .join("; ");
    throw new Error("Catálogo inválido · " + detalle);
  }
  return resultado.data.heroes;
}
