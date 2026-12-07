import { promises as fs } from "node:fs";
import path from "node:path";
import type { EquipoRegistro } from "@dominio/equipoApi";

const archivo = path.join(process.cwd(), "data", "equipos.json");

async function asegurarArchivo() {
  await fs.mkdir(path.dirname(archivo), { recursive: true });
  try {
    await fs.access(archivo);
  } catch {
    await fs.writeFile(archivo, "[]", "utf8");
  }
}

export async function leerEquipos(): Promise<EquipoRegistro[]> {
  await asegurarArchivo();
  const bruto = await fs.readFile(archivo, "utf8");
  return JSON.parse(bruto) as EquipoRegistro[];
}

export async function escribirEquipos(equipos: EquipoRegistro[]) {
  await asegurarArchivo();
  await fs.writeFile(archivo, JSON.stringify(equipos, null, 2), "utf8");
}
