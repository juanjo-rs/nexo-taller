export type Rol = "operador" | "coordinador";

export type UsuarioNexo = {
  id: string;
  name: string;
  rol: Rol;
  clave: string;
};

/** Cuentas de laboratorio. En producción: proveedor OAuth/OIDC vía Auth.js. */
export const USUARIOS: UsuarioNexo[] = [
  { id: "operador-a", name: "Operador A", rol: "operador", clave: "nexo" },
  { id: "operador-b", name: "Operador B", rol: "operador", clave: "nexo" },
  {
    id: "coordinador",
    name: "Coordinador",
    rol: "coordinador",
    clave: "nexo",
  },
  { id: "juanjo-rs", name: "juanjo-rs", rol: "coordinador", clave: "nexo" },
];

export function buscarUsuario(id: string): UsuarioNexo | undefined {
  return USUARIOS.find((u) => u.id === id);
}
