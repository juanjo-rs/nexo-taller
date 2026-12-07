import Link from "next/link";
import { parsearCatalogo } from "@dominio/catalogo";
import { cargarCatalogoServidor } from "@/lib/catalogoServidor";
import { MisionesGrid, type MisionRef } from "@/components/MisionesGrid";

export const dynamic = "force-dynamic";

const api =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1";

const GUARDIANES =
  "https://frontend-ucaldas-yanethm.fly.dev/imagenes/nexo/guardianes.png";

async function cargarMisiones(): Promise<MisionRef[]> {
  try {
    const res = await fetch(`${api}/misiones`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.results ?? data.misiones ?? []) as MisionRef[];
  } catch {
    return [];
  }
}

export default async function Inicio() {
  const [datos, misiones] = await Promise.all([
    cargarCatalogoServidor(api).catch(() => null),
    cargarMisiones(),
  ]);
  const totalAgentes = datos ? parsearCatalogo(datos).length : 0;

  return (
    <>
      <section className="portada">
        <img
          src={GUARDIANES}
          alt="Tres guardianes de Ciudad Nexo en una azotea al anochecer"
        />
        <div className="portada-texto">
          <p className="kicker">Ciudad Nexo / Sector 07</p>
          <h1>
            El mañana necesita <em>un equipo.</em>
          </h1>
          <p>
            Elige a quienes harán la diferencia. Forma tu escuadrón. Protege la
            ciudad.
          </p>
          <Link className="primario" href="#misiones">
            Elegir una misión <span>↗</span>
          </Link>
        </div>
        <div className="pie-portada">
          <span>01 / Protocolo amanecer</span>
          <span>
            {totalAgentes || 18} agentes · {misiones.length || 6} misiones
          </span>
        </div>
      </section>

      <div className="cinta">
        <span>Un universo original</span>
        <p>Distintos poderes. Un mismo propósito.</p>
        <span>Reto 04 / Frontend</span>
      </div>

      <section className="seccion" id="misiones">
        <div className="titulo">
          <div>
            <p className="kicker">01 / El objetivo</p>
            <h2>La ciudad no espera.</h2>
          </div>
          <p>
            Conoce el objetivo y sus condiciones. Abre una misión antes de
            reunir a tu equipo.
          </p>
        </div>
        <MisionesGrid misiones={misiones} />
      </section>
    </>
  );
}
