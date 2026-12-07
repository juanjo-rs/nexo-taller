"use client";

import { useState } from "react";
import type { Heroe } from "@dominio/tipos";
import { EnlaceHeroe } from "@/components/EnlaceHeroe";
import { RetratoHeroe } from "@/components/RetratoHeroe";
import { ExpedienteHeroe } from "@/components/ExpedienteHeroe";

export function TarjetaServidor({
  heroe,
  seleccionada = false,
  onReclutar,
  variante = "retrato",
}: {
  heroe: Heroe;
  seleccionada?: boolean;
  onReclutar?: (heroe: Heroe) => void;
  variante?: "retrato" | "cuerpo";
}) {
  const [abierto, setAbierto] = useState(false);
  const cuerpo = variante === "cuerpo";

  return (
    <>
      <article className={seleccionada ? "heroe seleccionado" : "heroe"}>
        <button
          type="button"
          className="visual-heroe"
          aria-label={`Ver expediente de ${heroe.nombre}`}
          onClick={() => setAbierto(true)}
        >
          <RetratoHeroe heroe={heroe} tamano={cuerpo ? "cuerpo" : "tarjeta"} />
          <span className="rol-badge">{heroe.rol}</span>
          <span className="estado-agente">
            {seleccionada
              ? "En tu equipo"
              : cuerpo
                ? "Ver expediente ↗"
                : "Disponible"}
          </span>
        </button>
        <div className="heroe-info">
          <div className="identidad">
            <div>
              <small>
                {heroe.poder || `Agente ${String(heroe.id).padStart(2, "0")}`}
              </small>
              <h2 className="nombre">
                <button
                  type="button"
                  className="nombre-boton"
                  onClick={() => setAbierto(true)}
                >
                  {heroe.nombre}
                </button>
              </h2>
            </div>
            <span className="precio">
              <b>{heroe.coste}</b>
              créditos
            </span>
          </div>
          <div className="estadisticas">
            <div>
              <span>
                Fuerza
                <b>{heroe.fuerza}</b>
              </span>
              {cuerpo && (
                <meter
                  min={0}
                  max={100}
                  value={heroe.fuerza}
                  aria-label={`Fuerza de ${heroe.nombre}`}
                />
              )}
            </div>
            <div>
              <span>
                {cuerpo ? "Intelecto" : "Intel"}
                <b>{heroe.inteligencia}</b>
              </span>
              {cuerpo && (
                <meter
                  min={0}
                  max={100}
                  value={heroe.inteligencia}
                  aria-label={`Intelecto de ${heroe.nombre}`}
                />
              )}
            </div>
            <div>
              <span>
                Velocidad
                <b>{heroe.velocidad}</b>
              </span>
              {cuerpo && (
                <meter
                  min={0}
                  max={100}
                  value={heroe.velocidad}
                  aria-label={`Velocidad de ${heroe.nombre}`}
                />
              )}
            </div>
          </div>
          {onReclutar && (
            <button
              type="button"
              className="agregar"
              aria-pressed={seleccionada}
              onClick={() => onReclutar(heroe)}
            >
              {seleccionada ? "✓ En equipo · retirar" : "+ Reclutar agente"}
            </button>
          )}
          {!onReclutar && (
            <p className="bloque-pie" style={{ marginTop: 12 }}>
              <EnlaceHeroe heroe={heroe} />
            </p>
          )}
        </div>
      </article>

      {abierto && (
        <ExpedienteHeroe
          heroe={heroe}
          seleccionada={seleccionada}
          onCerrar={() => setAbierto(false)}
          onToggle={onReclutar}
        />
      )}
    </>
  );
}
