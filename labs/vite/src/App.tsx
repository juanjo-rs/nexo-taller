import { useReducer, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { etiquetaMision } from "../../../packages/dominio/etiqueta";
import { equipoReducer } from "../../../packages/dominio/equipoReducer";
import { serializarFiltros } from "../../../packages/dominio/filtros";
import { TarjetaHeroe } from "./TarjetaHeroe";
import { Dialogo } from "./Dialogo";
import { useCatalogo } from "./useCatalogo";
import catalogoInvalido from "./fixtures/catalogo-invalido.json";

function filtrosDesdeUrl() {
  const params = new URLSearchParams(window.location.search);
  return {
    nombre: params.get("nombre") ?? "",
    rol: params.get("rol") ?? "",
  };
}

export function App() {
  const iniciales = filtrosDesdeUrl();
  const [ids, dispatch] = useReducer(equipoReducer, []);
  const [nombre, setNombre] = useState(iniciales.nombre);
  const [rol, setRol] = useState(iniciales.rol);
  const onReclutar = (heroe: Heroe) =>
    dispatch({ tipo: "añadir", id: heroe.id });

  const usarFixture =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("fixture") === "invalido";
  const url =
    (import.meta.env.VITE_API_URL ||
      "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1") + "/catalogo";

  const { heroes, error, cargando, reintentar } = useCatalogo(
    url,
    usarFixture ? catalogoInvalido : undefined,
  );

  const equipo = heroes.filter((heroe) => ids.includes(heroe.id));
  const porNombre = filtrarHeroes(heroes, nombre);
  const visibles = rol.trim()
    ? porNombre.filter((heroe) =>
        heroe.rol
          .toLocaleLowerCase("es")
          .includes(rol.trim().toLocaleLowerCase("es")),
      )
    : porNombre;
  const resumen = heroes.length > 0 ? resumirEquipo(heroes.slice(0, 3)) : null;
  const resumenEquipo = resumirEquipo(equipo);
  const etiqueta = etiquetaMision({
    nombre: "Apagón en el puerto",
    presupuesto: 0,
  });
  const consulta = serializarFiltros(nombre, rol);
  const enlace = `${window.location.pathname}?${consulta}`;

  return (
    <main>
      <header>
        <p>RETO 04 / MI LABORATORIO</p>
        <h1>NEXO · Central de reclutamiento</h1>
        <p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p>
        <p role="status">Equipo: {ids.length}/4</p>
        {equipo.length > 0 && (
          <ul className="equipo-minis">
            {equipo.map((heroe) => (
              <li key={heroe.id} className="equipo-mini">
                <div
                  className="retrato retrato-mini"
                  style={
                    heroe.arte
                      ? {
                          ["--col" as string]: heroe.arte.columna,
                          ["--fila" as string]: heroe.arte.fila,
                          backgroundImage: `url(${heroe.arte.retrato})`,
                        }
                      : undefined
                  }
                  aria-hidden
                />
                <span>{heroe.nombre}</span>
              </li>
            ))}
          </ul>
        )}
        <p>
          {etiqueta.nombre} · presupuesto {etiqueta.presupuesto}
        </p>
        <Dialogo
          titulo={etiqueta.nombre}
          descripcion="Ficha de la misión activa en la central."
          presupuesto={etiqueta.presupuesto}
          potencia={resumenEquipo.potencia}
          plazas={ids.length}
          roles={resumenEquipo.roles}
        />
      </header>
      {cargando ? (
        <p role="status">Buscando héroes…</p>
      ) : error ? (
        <div role="alert">
          <p>{error}</p>
          <button onClick={reintentar}>Reintentar</button>
        </div>
      ) : (
        <>
          {resumen && (
            <p>
              {resumen.coste} créditos · {resumen.potencia} de potencia
            </p>
          )}
          <label>
            Buscar héroe{" "}
            <input
              value={nombre}
              onChange={(evento) => setNombre(evento.target.value)}
              placeholder="Ej. BRUMA"
            />
          </label>
          <label>
            Rol{" "}
            <input
              value={rol}
              onChange={(evento) => setRol(evento.target.value)}
              placeholder="Ej. Soporte"
            />
          </label>
          <p>
            <a href={enlace}>Compartir filtros</a>
          </p>
          <h2>{visibles.length} héroes disponibles</h2>
          <div className="catalogo">
            {visibles.map((heroe) => (
              <TarjetaHeroe
                key={heroe.id}
                heroe={heroe}
                onReclutar={onReclutar}
              />
            ))}
          </div>
        </>
      )}
    </main>
  );
}
