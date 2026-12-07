import { parsearCatalogo } from "@dominio/catalogo";
import { notFound } from "next/navigation";
import Link from "next/link";
import { RetratoHeroe } from "@/components/RetratoHeroe";

export const dynamic = "force-dynamic";

const api =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1";

type Props = { params: Promise<{ id: string }> };

export default async function HeroePage({ params }: Props) {
  const { id } = await params;
  const numero = Number(id);
  if (!Number.isInteger(numero) || numero <= 0) notFound();

  const respuesta = await fetch(`${api}/catalogo`, { cache: "no-store" });
  if (!respuesta.ok) throw new Error("No se pudo cargar el catálogo");
  const heroes = parsearCatalogo(await respuesta.json());
  const heroe = heroes.find((h) => h.id === numero);
  if (!heroe) notFound();

  return (
    <section className="seccion">
      <p>
        <Link href="/catalogo">← Catálogo</Link>
      </p>
      <div className="heroe-detalle">
        <RetratoHeroe heroe={heroe} tamano="cuerpo" />
        <div>
          <p className="kicker">
            {heroe.poder || `Agente ${String(heroe.id).padStart(2, "0")}`}
          </p>
          <h1>{heroe.nombre}</h1>
          <p>
            {heroe.rol} · {heroe.coste} créditos
          </p>
          <div className="estadisticas">
            <div>
              Fuerza
              <b>{heroe.fuerza}</b>
            </div>
            <div>
              Intelecto
              <b>{heroe.inteligencia}</b>
            </div>
            <div>
              Velocidad
              <b>{heroe.velocidad}</b>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
