import { NextResponse } from "next/server";
import { esquemaEquipoParcial } from "@dominio/equipoApi";
import { leerEquipos, escribirEquipos } from "@/lib/equiposDb";
import { sesionDesdeRequest } from "@/lib/sesion";

type Params = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Params) {
  const sesion = await sesionDesdeRequest(request);
  if (!sesion) {
    return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  }

  const { id } = await params;
  const equipos = await leerEquipos();
  const equipo = equipos.find((e) => e.id === id);
  if (!equipo) {
    return NextResponse.json({ error: "No encontrado" }, { status: 404 });
  }
  if (equipo.ownerId !== sesion.userId) {
    return NextResponse.json({ error: "Prohibido" }, { status: 403 });
  }

  return NextResponse.json(equipo);
}

export async function PATCH(request: Request, { params }: Params) {
  const sesion = await sesionDesdeRequest(request);
  if (!sesion) {
    return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  }

  const { id } = await params;
  let cuerpo: unknown;
  try {
    cuerpo = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const parseado = esquemaEquipoParcial.safeParse(cuerpo);
  if (!parseado.success) {
    return NextResponse.json(
      { error: "Validación fallida", issues: parseado.error.issues },
      { status: 400 }
    );
  }

  const equipos = await leerEquipos();
  const indice = equipos.findIndex((e) => e.id === id);
  if (indice < 0) {
    return NextResponse.json({ error: "No encontrado" }, { status: 404 });
  }
  if (equipos[indice].ownerId !== sesion.userId) {
    return NextResponse.json({ error: "Prohibido" }, { status: 403 });
  }

  equipos[indice] = {
    ...equipos[indice],
    ...parseado.data,
    ownerId: equipos[indice].ownerId,
    actualizadoEn: new Date().toISOString(),
  };
  await escribirEquipos(equipos);
  return NextResponse.json(equipos[indice]);
}

export async function DELETE(request: Request, { params }: Params) {
  const sesion = await sesionDesdeRequest(request);
  if (!sesion) {
    return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  }

  const { id } = await params;
  const equipos = await leerEquipos();
  const equipo = equipos.find((e) => e.id === id);
  if (!equipo) {
    return NextResponse.json({ error: "No encontrado" }, { status: 404 });
  }
  if (equipo.ownerId !== sesion.userId) {
    return NextResponse.json({ error: "Prohibido" }, { status: 403 });
  }

  await escribirEquipos(equipos.filter((e) => e.id !== id));
  return new NextResponse(null, { status: 204 });
}
