import Link from "next/link";
import { iniciarSesion, registrarse } from "@/app/acciones/acceso";

const CIUDAD =
  "https://frontend-ucaldas-yanethm.fly.dev/imagenes/nexo/ciudad-misiones.png";

type Props = {
  searchParams: Promise<{ error?: string; usuario?: string }>;
};

export default async function LoginPage({ searchParams }: Props) {
  const { error, usuario } = await searchParams;

  return (
    <section className="seccion acceso-nexo">
      <div className="acceso-panel">
        <div
          className="acceso-visual"
          style={{ backgroundImage: `url(${CIUDAD})` }}
          aria-hidden
        >
          <p className="kicker">Central NEXO</p>
          <h1>Acceso operativo</h1>
          <p>
            Identifícate para guardar escuadrones y continuar en la sala de
            mando.
          </p>
        </div>

        <div className="acceso-formulario">
          <p className="kicker">03 / Autenticación</p>
          <h2>Entrar a la red</h2>
          <p className="acceso-ayuda">
            Usa tu cuenta de la API NEXO. Si no tienes una, escribe un alias y
            una clave y pulsa <strong>Crear cuenta</strong>: toda cuenta nueva
            es operadora; el rol coordinador lo habilita la docente.
          </p>

          <form className="formulario-nexo">
            <label>
              Alias
              <input
                name="usuario"
                defaultValue={usuario}
                autoComplete="username"
                pattern="[a-z0-9_\-]{3,40}"
                title="3 a 40 caracteres: minúsculas, números, guion y guion bajo"
                required
              />
            </label>
            <label>
              Clave
              <input
                name="clave"
                type="password"
                autoComplete="current-password"
                minLength={10}
                maxLength={128}
                required
              />
            </label>

            {error && (
              <p className="mensaje-error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="primario" formAction={iniciarSesion}>
              Entrar a la central <span>↗</span>
            </button>
            <button type="submit" className="secundario" formAction={registrarse}>
              Crear cuenta
            </button>
          </form>

          <p className="acceso-pie">
            ¿Sin sesión aún? Puedes explorar la{" "}
            <Link href="/">campaña</Link> o el{" "}
            <Link href="/catalogo">catálogo</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
