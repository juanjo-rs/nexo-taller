import { parsearCatalogo } from "@dominio/catalogo";
import { cargarCatalogoServidor } from "@/lib/catalogoServidor";
import { CatalogoFiltrable } from "@/components/CatalogoFiltrable";

export const dynamic = "force-dynamic";

const api =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1";

export default async function CatalogoPage() {
  const datos = await cargarCatalogoServidor(api);
  const heroes = parsearCatalogo(datos);

  return (
    <section className="seccion">
      <div className="titulo">
        <div>
          <p className="kicker">02 / Agentes</p>
          <h1>Elige quién sale a la calle.</h1>
        </div>
        <p>
          {heroes.length} agentes disponibles. Filtra por nombre y abre la ficha
          de cualquiera.
        </p>
      </div>
      <CatalogoFiltrable heroes={heroes} />
    </section>
  );
}
