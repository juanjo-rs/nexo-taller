import type { Metadata } from "next";
import Link from "next/link";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import { auth, signOut } from "@/auth";
import { EnlaceSalaMando } from "@/components/EnlaceSalaMando";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--fuente-dm-sans",
  weight: ["400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--fuente-space-grotesk",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "NEXO · Central de héroes",
  description: "App Next.js del taller NEXO",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();
  const usuario = session?.user;

  return (
    <html lang="es" className={`${dmSans.variable} ${spaceGrotesk.variable}`}>
      <body suppressHydrationWarning>
        <header>
          <Link href="/" className="marca">
            NEXO
            <span>Operations Network</span>
          </Link>
          <nav aria-label="Principal">
            <Link href="/">Campaña</Link>
            <EnlaceSalaMando />
            <Link href="/catalogo">Agentes</Link>
            <Link href="/equipo">Equipo</Link>
            {usuario?.rol === "coordinador" && (
              <Link href="/misiones/publicar">Publicar misión</Link>
            )}
            {usuario ? (
              <form
                className="nav-sesion"
                action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/" });
                }}
              >
                <span className="nav-usuario" title={usuario.rol}>
                  {usuario.name || usuario.id}
                </span>
                <button type="submit">Cerrar sesión</button>
              </form>
            ) : (
              <Link href="/login">Login</Link>
            )}
          </nav>
          <p className="estado">
            {usuario ? `En línea · ${usuario.rol}` : "Central en línea"}
          </p>
        </header>
        {children}
        <footer className="pie-nexo">
          <strong>NEXO</strong>
          <span>Referencia visual del Reto 4 · Personajes originales</span>
          <a
            href="https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1/"
            target="_blank"
            rel="noreferrer"
          >
            Explorar API ↗
          </a>
        </footer>
      </body>
    </html>
  );
}
