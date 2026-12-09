import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import type { Rol } from "@/lib/usuarios";
import { iniciarSesion } from "@/lib/autenticacion";

declare module "next-auth" {
  interface User {
    rol?: Rol;
    token?: string;
  }
  interface Session {
    token: string;
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      rol: Rol;
    };
  }
}

declare module "@auth/core/jwt" {
  interface JWT {
    id?: string;
    rol?: Rol;
    tokenApi?: string;
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: "NEXO API",
      credentials: {
        usuario: { label: "Usuario", type: "text" },
        clave: { label: "Clave", type: "password" },
      },
      async authorize(credentials) {
        const usuario = String(credentials?.usuario ?? "").trim();
        const clave = String(credentials?.clave ?? "");
        try {
          const sesion = await iniciarSesion({ usuario, clave });
          return {
            id: String(sesion.usuario.id),
            name: sesion.usuario.usuario,
            rol: sesion.usuario.rol,
            token: sesion.token,
          };
        } catch {
          return null;
        }
      },
    }),
  ],
  // El token de la API dura 8 h; la sesión local no debe durar más.
  session: { strategy: "jwt", maxAge: 8 * 60 * 60 },
  pages: { signIn: "/login" },
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.rol = user.rol;
        token.tokenApi = user.token;
      }
      return token;
    },
    session({ session, token }) {
      session.token = token.tokenApi ?? "";
      if (session.user) {
        session.user.id = String(token.id ?? "");
        session.user.rol = token.rol ?? "operador";
      }
      return session;
    },
  },
  trustHost: true,
});
