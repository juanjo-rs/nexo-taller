import { NextResponse } from "next/server";
import { esquemaEquipoEntrada } from "@dominio/equipoApi";
import type { EquipoRegistro } from "@dominio/equipoApi";
import { leerEquipos, escribirEquipos } from "@/lib/equiposDb";
import { sesionDesdeRequest } from "@/lib/sesion";

export async function GET(request: Request) {
  const sesion = await sesionDesdeRequest(request);
  if (!sesion) {
    return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  }

  const equipos = await leerEquipos();
  return NextResponse.json(equipos.filter((e) => e.ownerId === sesion.userId));
}

export async function POST(request: Request) {
  const sesion = await sesionDesdeRequest(request);
  if (!sesion) {
    return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  }

  let cuerpo: unknown;
  try {
    cuerpo = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const parseado = esquemaEquipoEntrada.safeParse(cuerpo);
  if (!parseado.success) {
    return NextResponse.json(
      { error: "Validación fallida", issues: parseado.error.issues },
      { status: 400 }
    );
  }

  const nuevo: EquipoRegistro = {
    id: crypto.randomUUID(),
    nombre: parseado.data.nombre,
    heroeIds: parseado.data.heroeIds,
    ownerId: sesion.userId,
    actualizadoEn: new Date().toISOString(),
  };

  const equipos = await leerEquipos();
  equipos.push(nuevo);
  await escribirEquipos(equipos);

  return NextResponse.json(nuevo, { status: 201 });
}
