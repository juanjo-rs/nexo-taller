import { signIn } from "@/auth";
import Link from "next/link";

const CIUDAD =
  "https://frontend-ucaldas-yanethm.fly.dev/imagenes/nexo/ciudad-misiones.png";

export default function LoginPage() {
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
            Cuentas lab: <code>operador-a</code>, <code>operador-b</code>,{" "}
            <code>coordinador</code>, <code>juanjo-rs</code> · clave{" "}
            <code>nexo</code>
          </p>

          <form
            className="formulario-nexo"
            action={async (formData) => {
              "use server";
              await signIn("credentials", {
                usuario: formData.get("usuario"),
                clave: formData.get("clave"),
                redirectTo: "/formacion",
              });
            }}
          >
            <label>
              Usuario
              <input
                name="usuario"
                defaultValue="operador-a"
                autoComplete="username"
                required
              />
            </label>
            <label>
              Clave
              <input
                name="clave"
                type="password"
                defaultValue="nexo"
                autoComplete="current-password"
                required
              />
            </label>
            <button type="submit" className="primario">
              Entrar a la central <span>↗</span>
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
