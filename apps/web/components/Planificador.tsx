"use client";

import { useMemo, useReducer, useState } from "react";
import type { Heroe } from "@dominio/tipos";
import { equipoReducer } from "@dominio/equipoReducer";
import { resumirEquipo } from "@dominio/resumir";
import { TarjetaServidor } from "@/components/TarjetaServidor";
import { RetratoHeroe } from "@/components/RetratoHeroe";
import { SimulacionMision } from "@/components/SimulacionMision";
import { proponerEquipo } from "@/lib/proponerEquipo";

export type MisionPlan = {
  id: number;
  nombre: string;
  descripcion: string;
  riesgo: string;
  presupuesto: number;
  objetivo: number;
  rolesRequeridos: string[];
};

const CIUDAD =
  "https://frontend-ucaldas-yanethm.fly.dev/imagenes/nexo/ciudad-misiones.png";

type Orden = "nombre" | "potencia" | "coste";

export function Planificador({
  heroes,
  mision,
}: {
  heroes: Heroe[];
  mision: MisionPlan;
}) {
  const [ids, dispatch] = useReducer(equipoReducer, []);
  const [texto, setTexto] = useState("");
  const [rol, setRol] = useState("Todos");
  const [orden, setOrden] = useState<Orden>("nombre");
  const [soloPresupuesto, setSoloPresupuesto] = useState(false);
  const [simulando, setSimulando] = useState(false);
  const [propuesta, setPropuesta] = useState<Heroe[] | null>(null);
  const [mostrarPropuesta, setMostrarPropuesta] = useState(false);

  const equipo = ids
    .map((id) => heroes.find((h) => h.id === id))
    .filter((h): h is Heroe => Boolean(h));
  const resumen = resumirEquipo(equipo);
  const plazas = [0, 1, 2, 3].map((i) => equipo[i] ?? null);

  const presupuestoMax = mision.presupuesto;
  const visibles = useMemo(() => {
    const costeActual = heroes
      .filter((h) => ids.includes(h.id))
      .reduce((total, h) => total + h.coste, 0);
    const q = texto.trim().toLocaleLowerCase("es");
    let lista = heroes.filter((h) => {
      const okTexto =
        !q ||
        h.nombre.toLocaleLowerCase("es").includes(q) ||
        (h.poder ?? "").toLocaleLowerCase("es").includes(q);
      const okRol = rol === "Todos" || h.rol === rol;
      const okPresupuesto =
        !soloPresupuesto || costeActual + h.coste <= presupuestoMax;
      return okTexto && okRol && (ids.includes(h.id) || okPresupuesto);
    });

    lista = [...lista].sort((a, b) => {
      if (orden === "coste") return a.coste - b.coste;
      if (orden === "potencia") {
        const pa = a.fuerza + a.inteligencia + a.velocidad;
        const pb = b.fuerza + b.inteligencia + b.velocidad;
        return pb - pa;
      }
      return a.nombre.localeCompare(b.nombre, "es");
    });
    return lista;
  }, [heroes, texto, rol, orden, soloPresupuesto, presupuestoMax, ids]);

  const rolesOk = mision.rolesRequeridos.every((r) =>
    resumen.roles.includes(r),
  );
  const plazasOk = ids.length >= 2 && ids.length <= 4;
  const presupuestoOk = resumen.coste <= mision.presupuesto;
  const potenciaOk = resumen.potencia >= mision.objetivo;
  const listo = plazasOk && presupuestoOk && potenciaOk && rolesOk;
  const excedido = resumen.coste > mision.presupuesto;

  function toggle(heroe: Heroe) {
    if (ids.includes(heroe.id)) {
      dispatch({ tipo: "retirar", id: heroe.id });
    } else {
      dispatch({ tipo: "añadir", id: heroe.id });
    }
  }

  function onPrimario() {
    if (listo) {
      setMostrarPropuesta(false);
      setSimulando(true);
      return;
    }
    const plan = proponerEquipo(heroes, mision, ids);
    setPropuesta(plan);
    setMostrarPropuesta(true);
  }

  return (
    <>
      <section className="escenario-equipo" aria-label="Formación del escuadrón">
        <div
          className="fondo-cuartel"
          aria-hidden
          style={{ ["--fondo-cuartel-img" as string]: `url(${CIUDAD})` }}
        />
        <div className="niebla-cuartel" aria-hidden />
        <div className="escenario-leyenda">
          <span>Cuartel de operaciones</span>
          <span>
            {ids.length}/4 unidades · {mision.riesgo}
          </span>
        </div>
        <div className="unidades">
          {plazas.map((heroe, indice) => (
            <div key={indice} className="puesto-unidad">
              <div className="plataforma-unidad" aria-hidden />
              {heroe ? (
                <button
                  type="button"
                  className="unidad"
                  onClick={() => dispatch({ tipo: "retirar", id: heroe.id })}
                  aria-label={`Retirar a ${heroe.nombre}`}
                >
                  <RetratoHeroe heroe={heroe} tamano="cuerpo" />
                  <span className="nombre-unidad">
                    {heroe.nombre}
                    <small>{heroe.rol}</small>
                  </span>
                </button>
              ) : (
                <a className="unidad-vacia" href="#heroes">
                  <span>+</span>
                  <strong>Reclutar unidad</strong>
                  <small>Plaza {indice + 1}</small>
                </a>
              )}
            </div>
          ))}
        </div>
        <p className="instruccion-cuartel">
          Tu escuadrón comienza aquí. Recluta héroes en el arsenal inferior.
        </p>
      </section>

      <section className="operaciones" id="heroes">
        <div>
          <div className="titulo">
            <div>
              <p className="kicker">02 / El escuadrón</p>
              <h2>Arsenal de héroes</h2>
            </div>
            <span className="conteo">
              {visibles.length} / {heroes.length} agentes
            </span>
          </div>

          <div className="filtros">
            <label>
              Buscar agente
              <input
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="Buscar por nombre o poder…"
              />
            </label>
            <label>
              Ordenar por
              <select
                value={orden}
                onChange={(e) => setOrden(e.target.value as Orden)}
              >
                <option value="nombre">Nombre A–Z</option>
                <option value="potencia">Mayor potencia</option>
                <option value="coste">Menor coste</option>
              </select>
            </label>
          </div>

          <div className="barra-catalogo">
            <div className="roles" role="group" aria-label="Filtrar especialidad">
              {["Todos", "Vanguardia", "Control", "Soporte"].map((r) => (
                <button
                  key={r}
                  type="button"
                  aria-pressed={rol === r}
                  onClick={() => setRol(r)}
                >
                  {r}
                </button>
              ))}
            </div>
            <label className="check-filtro">
              <input
                type="checkbox"
                checked={soloPresupuesto}
                onChange={(e) => setSoloPresupuesto(e.target.checked)}
              />
              Dentro del presupuesto
            </label>
          </div>

          <div className="heroes">
            {visibles.map((heroe) => (
              <TarjetaServidor
                key={heroe.id}
                heroe={heroe}
                variante="cuerpo"
                seleccionada={ids.includes(heroe.id)}
                onReclutar={toggle}
              />
            ))}
          </div>
        </div>

        <aside id="equipo">
          <div className="cabecera-equipo">
            <span>Planificador de misión</span>
            <span className={listo ? "estado-apto" : "estado-pendiente"}>
              {listo ? "Equipo apto" : "En preparación"}
            </span>
          </div>
          <h2>{mision.nombre}</h2>
          <p>{mision.descripcion}</p>
          <button type="button" className="ver-briefing">
            Ver requisitos de esta misión ↗
          </button>
          <div className="recordatorio-mision">
            <span>2–4 héroes</span>
            <span>Máx. {mision.presupuesto} cr.</span>
            <span>Mín. {mision.objetivo} pts</span>
            <p>
              Roles:{" "}
              <strong>{mision.rolesRequeridos.join(" + ")}</strong>
            </p>
          </div>
          <div className="nivel-mision">
            <span>
              Riesgo <b>{mision.riesgo}</b>
            </span>
            <span>
              Objetivo <b>{mision.objetivo} pts</b>
            </span>
          </div>

          <div className="subtitulo-equipo">
            <h3>Tu formación</h3>
            <span>
              {ids.length}/4
            </span>
            <button
              type="button"
              disabled={ids.length === 0}
              onClick={() => dispatch({ tipo: "vaciar" })}
            >
              Vaciar
            </button>
          </div>
          <div className="puestos">
            {plazas.map((heroe, indice) =>
              heroe ? (
                <div key={heroe.id}>
                  <RetratoHeroe heroe={heroe} tamano="mini" />
                  <span>
                    {heroe.nombre}
                    <small>
                      {" "}
                      · {heroe.rol} · {heroe.coste} cr.
                    </small>
                  </span>
                  <button
                    type="button"
                    aria-label={`Quitar a ${heroe.nombre}`}
                    onClick={() =>
                      dispatch({ tipo: "retirar", id: heroe.id })
                    }
                  >
                    ×
                  </button>
                </div>
              ) : (
                <div key={`vacio-${indice}`}>
                  <span className="plaza-vacia">+</span>
                  <span>Recluta un agente</span>
                </div>
              ),
            )}
          </div>

          <div className={excedido ? "indicador excedido" : "indicador"}>
            <div>
              <span>Presupuesto</span>
              <strong>
                {resumen.coste}
                <small> / {mision.presupuesto} cr.</small>
              </strong>
            </div>
            <progress
              value={Math.min(resumen.coste, mision.presupuesto)}
              max={mision.presupuesto}
              aria-label="Presupuesto utilizado"
            />
          </div>
          <div className="indicador">
            <div>
              <span>Potencia del equipo</span>
              <strong>
                {resumen.potencia}
                <small> / {mision.objetivo}</small>
              </strong>
            </div>
            <progress
              value={Math.min(resumen.potencia, mision.objetivo)}
              max={mision.objetivo}
              aria-label="Potencia requerida alcanzada"
            />
          </div>

          <ul className="comprobaciones" aria-label="Requisitos de la misión">
            <li className={plazasOk ? "cumplido" : "pendiente"}>
              <span aria-label={plazasOk ? "Cumplido" : "Pendiente"}>
                {plazasOk ? "✓" : "○"}
              </span>
              {ids.length} de 4 plazas · mínimo 2
            </li>
            <li className={presupuestoOk ? "cumplido" : "pendiente"}>
              <span aria-label={presupuestoOk ? "Cumplido" : "Pendiente"}>
                {presupuestoOk ? "✓" : "○"}
              </span>
              {presupuestoOk
                ? `${mision.presupuesto - resumen.coste} créditos disponibles`
                : `Excede el presupuesto en ${resumen.coste - mision.presupuesto}`}
            </li>
            <li className={potenciaOk ? "cumplido" : "pendiente"}>
              <span aria-label={potenciaOk ? "Cumplido" : "Pendiente"}>
                {potenciaOk ? "✓" : "○"}
              </span>
              {potenciaOk
                ? "Potencia mínima alcanzada"
                : `Faltan ${mision.objetivo - resumen.potencia} puntos de potencia`}
            </li>
            {mision.rolesRequeridos.map((r) => {
              const ok = resumen.roles.includes(r);
              return (
                <li key={r} className={ok ? "cumplido" : "pendiente"}>
                  <span aria-label={ok ? "Cumplido" : "Pendiente"}>
                    {ok ? "✓" : "○"}
                  </span>
                  {r}
                </li>
              );
            })}
          </ul>

          <div className="estado-despliegue">
            <span>
              {listo ? "Listo para la misión" : "Preparando el despliegue"}
            </span>
            <p>
              {listo
                ? "Tu formación cumple las condiciones. Ahora decide quién lidera cada etapa."
                : "Completa los requisitos o solicita una propuesta que conserve tantos héroes como sea posible."}
            </p>
          </div>
          <button type="button" className="primario" onClick={onPrimario}>
            {listo
              ? "Iniciar misión simulada"
              : "Buscar ajustes para mi equipo"}
            <span>↗</span>
          </button>
          {mostrarPropuesta && !listo && (
            <div className="propuesta-equipo" role="status">
              <h3>Plan de ajuste</h3>
              {propuesta ? (
                <>
                  <p>
                    Esta formación cumple presupuesto, potencia y roles, con el
                    menor número de cambios posible.
                  </p>
                  <div className="cambios-propuestos">
                    {equipo
                      .filter((h) => !propuesta.some((p) => p.id === h.id))
                      .map((h) => (
                        <p key={`ret-${h.id}`}>
                          <span>Retirar</span>
                          {h.nombre}
                          <small>−{h.coste} cr.</small>
                        </p>
                      ))}
                    {propuesta
                      .filter((h) => !ids.includes(h.id))
                      .map((h) => (
                        <p key={`add-${h.id}`}>
                          <span>Añadir</span>
                          {h.nombre}
                          <small>+{h.coste} cr.</small>
                        </p>
                      ))}
                  </div>
                  <p className="total-propuesto">
                    {resumirEquipo(propuesta).coste} / {mision.presupuesto}{" "}
                    créditos · {resumirEquipo(propuesta).potencia} de potencia
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      dispatch({
                        tipo: "reemplazar",
                        ids: propuesta.map((h) => h.id),
                      });
                      setMostrarPropuesta(false);
                    }}
                  >
                    Aplicar propuesta
                  </button>
                </>
              ) : (
                <p>
                  No encontramos una combinación válida con este catálogo.
                  Revisa los datos de la misión.
                </p>
              )}
            </div>
          )}
          <small className="nota">
            Laboratorio interactivo · La formación permanece en esta sesión. No
            envía operaciones al servidor.
          </small>
        </aside>
      </section>

      {simulando && (
        <SimulacionMision
          mision={mision}
          heroes={equipo}
          onCerrar={() => setSimulando(false)}
        />
      )}
    </>
  );
}
