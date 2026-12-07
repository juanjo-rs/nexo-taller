"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Heroe } from "@dominio/tipos";
import { resumirEquipo } from "@dominio/resumir";
import { RetratoHeroe } from "@/components/RetratoHeroe";
import type { MisionPlan } from "@/components/Planificador";

type Etapa = {
  nombre: string;
  objetivo: string;
  instruccion: string;
  esAcierto: (heroe: Heroe, equipo: Heroe[], mision: MisionPlan) => boolean;
};

function etapasDe(mision: MisionPlan): Etapa[] {
  const rolClave = mision.rolesRequeridos[0] ?? "Vanguardia";
  return [
    {
      nombre: "Aproximación",
      objetivo: "Localiza una ruta segura",
      instruccion: "Asigna al héroe con mayor inteligencia.",
      esAcierto: (h, equipo) =>
        h.id ===
        [...equipo].sort((a, b) => b.inteligencia - a.inteligencia)[0]?.id,
    },
    {
      nombre: "Intervención",
      objetivo: "Controla el incidente",
      instruccion: `Asigna un héroe de ${rolClave}.`,
      esAcierto: (h) => h.rol === rolClave,
    },
    {
      nombre: "Extracción",
      objetivo: "Lleva al equipo a una zona segura",
      instruccion: "Asigna al héroe con mayor velocidad.",
      esAcierto: (h, equipo) =>
        h.id === [...equipo].sort((a, b) => b.velocidad - a.velocidad)[0]?.id,
    },
  ];
}

export function SimulacionMision({
  mision,
  heroes,
  onCerrar,
}: {
  mision: MisionPlan;
  heroes: Heroe[];
  onCerrar: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const etapas = useMemo(() => etapasDe(mision), [mision]);
  const [paso, setPaso] = useState(0);
  const [asignando, setAsignando] = useState<Heroe | null>(null);
  const [bitacora, setBitacora] = useState<
    { etapa: string; heroe: string; acierto: boolean }[]
  >([]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  useEffect(() => {
    if (!asignando || paso >= 3) return;
    const etapa = etapas[paso];
    const acierto = etapa.esAcierto(asignando, heroes, mision);
    const timer = window.setTimeout(() => {
      setBitacora((prev) => [
        ...prev,
        { etapa: etapa.nombre, heroe: asignando.nombre, acierto },
      ]);
      setAsignando(null);
      setPaso((p) => p + 1);
    }, 900);
    return () => window.clearTimeout(timer);
  }, [asignando, paso, etapas, heroes, mision]);

  const aciertos = bitacora.filter((b) => b.acierto).length;
  const resumen = resumirEquipo(heroes);
  const terminada = paso >= 3;

  return (
    <dialog
      ref={dialogRef}
      className="simulacion-mision"
      aria-labelledby="simulacion-titulo"
      onCancel={(e) => {
        e.preventDefault();
        onCerrar();
      }}
    >
      <div className="simulacion-cabecera">
        <span>Simulación táctica · Sin operaciones reales</span>
        <button type="button" autoFocus onClick={onCerrar}>
          {terminada ? "Cerrar ×" : "Salir de la simulación ×"}
        </button>
        <h2 id="simulacion-titulo">{mision.nombre}</h2>
        <div className="ruta-operacion">
          {etapas.map((etapa, indice) => (
            <div
              key={etapa.nombre}
              className={
                indice < paso
                  ? "paso-resuelto"
                  : indice === paso
                    ? "paso-actual"
                    : ""
              }
            >
              <b>{indice < paso ? "✓" : indice + 1}</b>
              <span>{etapa.nombre}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="simulacion-cuerpo">
        {!terminada ? (
          <section>
            <p className="etiqueta-tactica">
              Etapa {paso + 1} de 3
            </p>
            <h3>{etapas[paso].objetivo}</h3>
            <p>
              {etapas[paso].instruccion} Puedes reutilizar un héroe en varias
              etapas.
            </p>
            <div className="unidades-tacticas">
              {heroes.map((heroe) => (
                <button
                  key={heroe.id}
                  type="button"
                  disabled={!!asignando}
                  className={
                    asignando?.id === heroe.id ? "unidad-asignada" : ""
                  }
                  onClick={() => setAsignando(heroe)}
                >
                  <RetratoHeroe heroe={heroe} tamano="cuerpo" />
                  <strong>{heroe.nombre}</strong>
                  <small>{heroe.rol}</small>
                  <span>
                    INT {heroe.inteligencia} · VEL {heroe.velocidad}
                  </span>
                  <b>
                    {asignando?.id === heroe.id
                      ? "Ejecutando maniobra…"
                      : "Asignar a esta etapa"}
                  </b>
                </button>
              ))}
            </div>
            {asignando && (
              <div role="status" className="maniobra">
                <p>{asignando.nombre} ejecuta la maniobra.</p>
              </div>
            )}
          </section>
        ) : (
          <section className="cierre-operacion">
            <span className="sello-operacion">
              {aciertos === 3
                ? "Estrategia óptima"
                : aciertos === 2
                  ? "Objetivo alcanzado"
                  : "Entrenamiento completado"}
            </span>
            <h3>
              {aciertos >= 2
                ? "Escuadrón de regreso."
                : "Puedes mejorar tu estrategia."}
            </h3>
            <p>
              {aciertos} de 3 asignaciones óptimas. El resultado depende de tus
              decisiones, no del azar.
            </p>
            <div className="resumen-operacion">
              <span>
                <b>{heroes.length}</b>
                héroes
              </span>
              <span>
                <b>{resumen.coste}</b>
                créditos empleados
              </span>
              <span>
                <b>{resumen.potencia}</b>
                potencia
              </span>
            </div>
            <button
              type="button"
              className="primario"
              onClick={() => {
                setPaso(0);
                setBitacora([]);
                setAsignando(null);
              }}
            >
              Repetir simulación <span>↗</span>
            </button>
            <button
              type="button"
              className="volver-formacion"
              onClick={onCerrar}
            >
              Volver a la formación
            </button>
          </section>
        )}

        {bitacora.length > 0 && (
          <div className="bitacora-operacion" aria-live="polite">
            <h4>Bitácora</h4>
            <ul>
              {bitacora.map((entrada) => (
                <li key={entrada.etapa}>
                  {entrada.acierto ? "✓" : "○"} {entrada.etapa}:{" "}
                  {entrada.heroe}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </dialog>
  );
}
