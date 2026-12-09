import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";

export type Mision = {
  id: number;
  nombre: string;
  descripcion: string;
  riesgo: string;
  presupuesto: number;
  objetivo: number;
  rolesRequeridos: string[];
  publicadaPor?: string;
};

export type EntradaMision = Omit<Mision, "id">;

const api =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1";

// Vercel solo permite escribir en /tmp, que se borra entre instancias.
const carpeta = process.env.VERCEL
  ? path.join(os.tmpdir(), "nexo")
  : path.join(process.cwd(), "data");
const archivo = path.join(carpeta, "misiones.json");

// Las misiones locales usan ids altos para no chocar con las de la API.
const ID_INICIAL = 1000;

export async function leerMisionesPublicadas(): Promise<Mision[]> {
  try {
    const bruto = await fs.readFile(archivo, "utf8");
    return JSON.parse(bruto) as Mision[];
  } catch {
    return [];
  }
}

export async function guardarMision(entrada: EntradaMision): Promise<Mision> {
  const actuales = await leerMisionesPublicadas();
  const id = Math.max(ID_INICIAL - 1, ...actuales.map((m) => m.id)) + 1;
  const nueva: Mision = { id, ...entrada };
  await fs.mkdir(carpeta, { recursive: true });
  await fs.writeFile(
    archivo,
    JSON.stringify([...actuales, nueva], null, 2),
    "utf8",
  );
  return nueva;
}

async function misionesDeApi(): Promise<Mision[]> {
  try {
    const res = await fetch(`${api}/misiones`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.results ?? data.misiones ?? []) as Mision[];
  } catch {
    return [];
  }
}

export async function cargarMisiones(): Promise<Mision[]> {
  const [remotas, locales] = await Promise.all([
    misionesDeApi(),
    leerMisionesPublicadas(),
  ]);
  return [...remotas, ...locales];
}
