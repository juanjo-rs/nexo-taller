import { NextResponse } from "next/server";
import { z } from "zod";
import { sesionDesdeRequest } from "@/lib/sesion";
import { guardarMision } from "@/lib/misiones";

const esquema = z.object({
  nombre: z.string().min(1),
  presupuesto: z.number().nonnegative(),
  descripcion: z.string().default("Misión publicada por coordinación."),
  riesgo: z.string().default("Moderado"),
  objetivo: z.number().positive().default(200),
  rolesRequeridos: z.array(z.string()).default([]),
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

  const mision = await guardarMision({
    ...parseado.data,
    publicadaPor: sesion.userId,
  });

  return NextResponse.json(
    {
      ok: true,
      mision,
      publicadaPor: sesion.userId,
    },
    { status: 201 }
  );
}
