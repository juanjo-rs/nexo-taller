export type Rol = "operador" | "coordinador";

export type UsuarioNexo = {
  id: string;
  name: string;
  rol: Rol;
  clave: string;
};

/** Cuentas Bearer solo para probar con curl las rutas locales /api/*. El login usa la API NEXO. */
export const USUARIOS: UsuarioNexo[] = [
  { id: "operador-a", name: "Operador A", rol: "operador", clave: "nexo" },
  { id: "operador-b", name: "Operador B", rol: "operador", clave: "nexo" },
  {
    id: "coordinador",
    name: "Coordinador",
    rol: "coordinador",
    clave: "nexo",
  },];

export function buscarUsuario(id: string): UsuarioNexo | undefined {
  return USUARIOS.find((u) => u.id === id);
}
