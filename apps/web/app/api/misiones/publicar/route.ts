import { NextResponse } from "next/server";
import { z } from "zod";
import { sesionDesdeRequest } from "@/lib/sesion";

const esquema = z.object({
  nombre: z.string().min(1),
  presupuesto: z.number().nonnegative(),
});

export async function POST(request: Request) {
  const sesion = await sesionDesdeRequest(request);
  if (!sesion) {
    return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  }

  // El rol sale de la sesión/servidor, nunca del body del cliente.
  if (sesion.rol !== "coordinador") {
    return NextResponse.json(
      { error: "Solo coordinador puede publicar misiones" },
      { status: 403 }
    );
  }

  let cuerpo: unknown;
  try {
    cuerpo = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const parseado = esquema.safeParse(cuerpo);
  if (!parseado.success) {
    return NextResponse.json({ error: "Validación fallida" }, { status: 400 });
  }

  return NextResponse.json(
    {
      ok: true,
      mision: parseado.data,
      publicadaPor: sesion.userId,
    },
    { status: 201 }
  );
}
