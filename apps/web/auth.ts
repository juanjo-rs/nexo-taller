import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { USUARIOS } from "@/lib/usuarios";
import type { Rol } from "@/lib/usuarios";

declare module "next-auth" {
  interface User {
    rol?: Rol;
  }
  interface Session {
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
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: "NEXO lab",
      credentials: {
        usuario: { label: "Usuario", type: "text" },
        clave: { label: "Clave", type: "password" },
      },
      authorize(credentials) {
        const usuario = String(credentials?.usuario ?? "");
        const clave = String(credentials?.clave ?? "");
        const hallado = USUARIOS.find(
          (u) => u.id === usuario && u.clave === clave
        );
        if (!hallado) return null;
        return {
          id: hallado.id,
          name: hallado.name,
          rol: hallado.rol,
        };
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.rol = user.rol;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = String(token.id ?? "");
        session.user.rol = (token.rol as Rol) ?? "operador";
      }
      return session;
    },
  },
  trustHost: true,
});
