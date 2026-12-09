import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { FormularioPublicarMision } from "@/components/FormularioPublicarMision";
import type { UsuarioApi } from "@/lib/apiNexo";
import { obtenerUsuarioActual } from "@/lib/autenticacion";
import { cargarLugares } from "@/lib/misiones";

export const dynamic = "force-dynamic";

export default async function PublicarMisionPage() {
  const session = await auth();
  if (!session?.token) {
    redirect("/login");
  }

  // El rol se consulta en la API: es la docente quien habilita al coordinador.
  let usuario: UsuarioApi;
  try {
    usuario = await obtenerUsuarioActual(session.token);
  } catch (error) {
    if ((error as { status?: number }).status === 401) {
      redirect(
        `/login?${new URLSearchParams({ error: "Tu sesión expiró. Vuelve a iniciar sesión." })}`,
      );
    }
    throw error;
  }

  if (usuario.rol !== "coordinador") {
    return (
      <section className="seccion">
        <div className="titulo">
          <div>
            <p className="kicker">Acceso denegado</p>
            <h1>Solo coordinación</h1>
          </div>
          <p>
            La API dice que <strong>{usuario.usuario}</strong> es{" "}
            <strong>{usuario.rol}</strong>. El rol coordinador lo habilita la
            docente; cuando lo haga, cierra sesión y vuelve a entrar.
          </p>
        </div>
        <p>
          <Link className="ver-briefing" href="/">
            Volver a la campaña ↗
          </Link>
        </p>
      </section>
    );
  }

  const lugares = await cargarLugares();

  return (
    <section className="seccion equipo-registro">
      <div className="titulo">
        <div>
          <p className="kicker">04 / Coordinación</p>
          <h1>Publicar misión</h1>
        </div>
        <p>
          La misión se publica en la API NEXO y queda asociada a tu cuenta: solo
          tú la ves y le asignas equipos.
        </p>
      </div>

      <div className="equipo-layout">
        <FormularioPublicarMision lugares={lugares} />
        <aside className="equipo-aviso">
          <p className="kicker">Permisos</p>
          <h2>Sesión activa</h2>
          <ul>
            <li>
              Usuario: <strong>{usuario.usuario}</strong>
            </li>
            <li>
              Rol en la API: <strong>{usuario.rol}</strong>
            </li>
            <li>Un operador recibe 403 si intenta esta acción.</li>
          </ul>
          <Link className="ver-briefing" href="/">
            Ver campaña ↗
          </Link>
        </aside>
      </div>
    </section>
  );
}
