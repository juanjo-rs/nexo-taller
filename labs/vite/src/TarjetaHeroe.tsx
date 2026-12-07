import type { CSSProperties } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";

function estiloCuerpo(heroe: Heroe): CSSProperties {
  const col = heroe.arte?.columna ?? 0;
  const fila = heroe.arte?.fila ?? 0;
  const cuerpo =
    heroe.arte?.cuerpoCompleto ||
    "https://frontend-ucaldas-yanethm.fly.dev/imagenes/nexo/cuerpos-completos.png";
  return {
    ["--col" as string]: col,
    ["--fila" as string]: fila,
    backgroundImage: `url(${cuerpo})`,
  };
}

export function TarjetaHeroe({
  heroe,
  onReclutar,
}: {
  heroe: Heroe;
  onReclutar: (heroe: Heroe) => void;
}) {
  return (
    <article className="heroe">
      <div className="visual-heroe">
        <span className="rol-badge">{heroe.rol}</span>
        <div
          className="cuerpo-completo"
          style={estiloCuerpo(heroe)}
          aria-hidden
        />
        <span className="estado-agente">Disponible</span>
      </div>
      <div className="ficha heroe-info">
        <small>{heroe.poder || heroe.rol}</small>
        <h2 className="nombre">{heroe.nombre}</h2>
        <p>
          {heroe.rol} • {heroe.coste} créditos
        </p>
        <button type="button" onClick={() => onReclutar(heroe)}>
          Reclutar
        </button>
      </div>
    </article>
  );
}
