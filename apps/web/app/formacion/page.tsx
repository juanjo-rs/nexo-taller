import { parsearCatalogo } from "@dominio/catalogo";
import { Planificador, type MisionPlan } from "@/components/Planificador";
import { RecordarMision } from "@/components/RecordarMision";
import { CLAVE_MISION } from "@/lib/misionGuardada";
import Link from "next/link";
import { cookies } from "next/headers";

export const dynamic = "force-dynamic";

const api =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1";

const FALLBACK: MisionPlan = {
  id: 1,
  nombre: "Apagón en el puerto",
  descripcion: "Restablece la energía sin interrumpir la evacuación.",
  riesgo: "Moderado",
  presupuesto: 100,
  objetivo: 180,
  rolesRequeridos: ["Vanguardia", "Control"],
};

async function cargarMisiones(): Promise<MisionPlan[]> {
  try {
    const res = await fetch(`${api}/misiones`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.results ?? data.misiones ?? []) as MisionPlan[];
  } catch {
    return [];
  }
}

type Props = {
  searchParams: Promise<{ id?: string }>;
};

export default async function FormacionPage({ searchParams }: Props) {
  const { id } = await searchParams;
  const idQuery = Number(id);
  const idEnUrl = Number.isInteger(idQuery) && idQuery > 0;

  const jar = await cookies();
  const idCookie = Number(jar.get(CLAVE_MISION)?.value);

  const idElegido = idEnUrl
    ? idQuery
    : Number.isInteger(idCookie) && idCookie > 0
      ? idCookie
      : NaN;

  const [respuesta, misiones] = await Promise.all([
    fetch(`${api}/catalogo`, { cache: "no-store" }),
    cargarMisiones(),
  ]);
  if (!respuesta.ok) throw new Error("No se pudo cargar el catálogo");
  const heroes = parsearCatalogo(await respuesta.json());

  const mision =
    misiones.find((m) => m.id === idElegido) ?? misiones[0] ?? FALLBACK;

  return (
    <div className="vista-formacion tema-formacion">
      <RecordarMision id={mision.id} idEnUrl={idEnUrl} />
      <section className="cabecera-formacion seccion">
        <p>
          <Link href="/#misiones">← Volver a la campaña</Link>
        </p>
        <p className="kicker">Preparación del escuadrón</p>
        <h1 className="titulo-mision">{mision.nombre}</h1>
        <p className="subtitulo-mision">
          Recluta tus unidades. Equilibra los roles. Prepara la operación.
        </p>
      </section>

      <Planificador heroes={heroes} mision={mision} />
    </div>
  );
}
