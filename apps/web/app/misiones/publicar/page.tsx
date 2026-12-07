import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { FormularioPublicarMision } from "@/components/FormularioPublicarMision";

export default async function PublicarMisionPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }
  if (session.user.rol !== "coordinador") {
    return (
      <section className="seccion">
        <div className="titulo">
          <div>
            <p className="kicker">Acceso restringido</p>
            <h1>Solo coordinador</h1>
          </div>
          <p>
            Tu rol actual es <strong>{session.user.rol}</strong>. Entra con la
            cuenta <code>coordinador</code> para publicar misiones.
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

  return (
    <section className="seccion equipo-registro">
      <div className="titulo">
        <div>
          <p className="kicker">04 / Coordinación</p>
          <h1>Publicar misión</h1>
        </div>
        <p>
          Disponible solo para el rol coordinador. El servidor vuelve a
          comprobar el rol; no se confía en el cliente.
        </p>
      </div>

      <div className="equipo-layout">
        <FormularioPublicarMision />
        <aside className="equipo-aviso">
          <p className="kicker">Permisos</p>
          <h2>Sesión activa</h2>
          <ul>
            <li>
              Usuario: <strong>{session.user.name || session.user.id}</strong>
            </li>
            <li>
              Rol: <strong>{session.user.rol}</strong>
            </li>
            <li>Los operadores reciben 403 si intentan esta acción.</li>
          </ul>
          <Link className="ver-briefing" href="/">
            Ver campaña ↗
          </Link>
        </aside>
      </div>
    </section>
  );
}
