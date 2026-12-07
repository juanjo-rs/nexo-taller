import { parsearCatalogo } from "@dominio/catalogo";
import { FormularioEquipo } from "@/components/FormularioEquipo";
import Link from "next/link";

export const dynamic = "force-dynamic";

const api =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1";

export default async function EquipoPage() {
  const respuesta = await fetch(`${api}/catalogo`, { cache: "no-store" });
  if (!respuesta.ok) throw new Error("No se pudo cargar el catálogo");
  const heroes = parsearCatalogo(await respuesta.json());

  return (
    <section className="seccion equipo-registro">
      <div className="titulo">
        <div>
          <p className="kicker">03 / Escuadrón</p>
          <h1>Registro de equipo</h1>
        </div>
        <p>
          Validación en cliente (RHF + Zod) y otra vez en servidor. Necesitas
          sesión en <Link href="/login">login</Link>.
        </p>
      </div>

      <div className="equipo-layout">
        <FormularioEquipo heroes={heroes} />
        <aside className="equipo-aviso">
          <p className="kicker">Protocolo</p>
          <h2>Antes de guardar</h2>
          <ul>
            <li>Elige entre 2 y 4 agentes sin repetir.</li>
            <li>El nombre del escuadrón debe ser único en tu sesión.</li>
            <li>
              Si no has iniciado sesión, ve a <Link href="/login">/login</Link>.
            </li>
          </ul>
          <Link className="ver-briefing" href="/formacion">
            Ir a la sala de mando ↗
          </Link>
        </aside>
      </div>
    </section>
  );
}
