import { cargarPaginas } from "../packages/dominio/paginar.ts";

const url = "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1/heroes";
const heroes = await cargarPaginas(url);
const ids = heroes.map((h) => h.id);
const unicos = new Set(ids);

console.log(`total=${heroes.length} unicos=${unicos.size}`);
if (unicos.size !== 18) {
  console.error("Se esperaban 18 ids distintos");
  process.exit(1);
}
