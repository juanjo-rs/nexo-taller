"use server";

import { cookies } from "next/headers";
import { CLAVE_MISION } from "@/lib/misionGuardada";

export async function recordarMisionId(id: number): Promise<void> {
  if (!Number.isInteger(id) || id <= 0) return;
  const jar = await cookies();
  jar.set(CLAVE_MISION, String(id), {
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
    sameSite: "lax",
  });
}
