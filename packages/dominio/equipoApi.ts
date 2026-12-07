import { z } from "zod";

export const esquemaEquipoEntrada = z.object({
  nombre: z.string().min(1),
  heroeIds: z.array(z.number().int().positive()).max(4),
});

export const esquemaEquipoParcial = esquemaEquipoEntrada.partial();

export type EquipoRegistro = {
  id: string;
  nombre: string;
  heroeIds: number[];
  ownerId: string;
  actualizadoEn: string;
};
