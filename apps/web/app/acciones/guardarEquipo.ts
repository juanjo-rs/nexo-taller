"use server";

import { parsearCatalogo } from "@dominio/catalogo";
import { resumirEquipo } from "@dominio/resumir";
import { auth } from "@/auth";
import { escribirEquipos, leerEquipos } from "@/lib/equiposDb";
import { leerFormulario } from "@/lib/formulario";

const api =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1";

export type ResultadoGuardar =
  | { ok: true; id: string; coste: number; potencia: number; roles: string[] }
  | { ok: false; mensaje: string };

export async function guardarEquipo(
  _prev: ResultadoGuardar | null,
  formData: FormData
): Promise<ResultadoGuardar> {
  const session = await auth();
  if (!session?.user?.id) {
    return { ok: false, mensaje: "No autenticado (401). Entra en /login." };
  }

  const parseado = leerFormulario(formData);
  if (!parseado.success) {
    const mensaje =
      parseado.error.issues.map((i) => i.message).join("; ") ||
      "Formulario inválido";
    return { ok: false, mensaje };
  }

  const respuesta = await fetch(`${api}/catalogo`, { cache: "no-store" });
  if (!respuesta.ok) {
    return { ok: false, mensaje: "No se pudo consultar el catálogo real" };
  }
  const catalogo = parsearCatalogo(await respuesta.json());
  const porId = new Map(catalogo.map((h) => [h.id, h]));
  const equipo = parseado.data.integrantes.map((id) => {
    const heroe = porId.get(id);
    if (!heroe) throw new Error(`Héroe ${id} no existe`);
    return heroe;
  });
  const resumen = resumirEquipo(equipo);

  const nuevo = {
    id: crypto.randomUUID(),
    nombre: parseado.data.nombre,
    heroeIds: parseado.data.integrantes,
    ownerId: session.user.id,
    actualizadoEn: new Date().toISOString(),
  };
  const equipos = await leerEquipos();
  equipos.push(nuevo);
  await escribirEquipos(equipos);

  return {
    ok: true,
    id: nuevo.id,
    coste: resumen.coste,
    potencia: resumen.potencia,
    roles: resumen.roles,
  };
}
