import Link from "next/link";

export type MisionRef = {
  id: number;
  nombre: string;
  riesgo: string;
  presupuesto: number;
  objetivo: number;
  rolesRequeridos: string[];
  descripcion: string;
};

export function MisionesGrid({ misiones }: { misiones: MisionRef[] }) {
  return (
    <div className="misiones">
      {misiones.map((mision, indice) => {
        const escenario = (indice % 3) + 1;
        return (
          <article
            key={mision.id}
            className={`mision dossier-tarjeta${indice === 0 ? " activa" : ""}`}
          >
            <div className={`mini-escenario escenario-${escenario}`}>
              <span className="riesgo-mision">Riesgo {mision.riesgo.toLowerCase()}</span>
              {indice === 0 && (
                <span className="mision-elegida">En planificación</span>
              )}
            </div>
            <div className="resumen-mision">
              <small>Operación {String(indice + 1).padStart(2, "0")}</small>
              <h3>{mision.nombre}</h3>
              <p>{mision.descripcion}</p>
              <div className="cifras-mision">
                <span>
                  <b>2–4</b>
                  héroes
                </span>
                <span>
                  <b>{mision.presupuesto}</b>
                  créditos máx.
                </span>
                <span>
                  <b>{mision.objetivo}</b>
                  potencia mín.
                </span>
              </div>
              <div className="roles-tarjeta">
                <span>Necesitas</span>
                {mision.rolesRequeridos.map((rol) => (
                  <strong key={rol}>{rol}</strong>
                ))}
              </div>
              <Link className="abrir-mision" href={`/formacion?id=${mision.id}`}>
                Ver briefing y requisitos <span>↗</span>
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
