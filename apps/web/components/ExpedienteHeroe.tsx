"use client";

import { useEffect, useRef } from "react";
import type { Heroe } from "@dominio/tipos";
import { RetratoHeroe } from "@/components/RetratoHeroe";

export function ExpedienteHeroe({
  heroe,
  seleccionada = false,
  onCerrar,
  onToggle,
}: {
  heroe: Heroe;
  seleccionada?: boolean;
  onCerrar: () => void;
  onToggle?: (heroe: Heroe) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  const bio =
    heroe.descripcion ||
    `${heroe.nombre} protege los corredores de Ciudad Nexo. Su especialidad es ${heroe.rol.toLowerCase()} y coordina operaciones de rescate con su equipo.`;

  return (
    <dialog
      ref={dialogRef}
      className="expediente-heroe"
      aria-labelledby={`expediente-${heroe.id}`}
      onCancel={(e) => {
        e.preventDefault();
        onCerrar();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onCerrar();
      }}
    >
      <div className="expediente-panel">
        <div className="expediente-cabecera">
          <p className="kicker">
            Expediente / {heroe.rol}
          </p>
          <button type="button" className="cerrar-expediente" onClick={onCerrar}>
            Cerrar ×
          </button>
        </div>

        <div className="contenido-expediente">
          <div className="escena-expediente">
            <RetratoHeroe heroe={heroe} tamano="cuerpo" />
            <span className="codigo-heroe">
              NEXO / {String(heroe.id).padStart(2, "0")}
            </span>
          </div>

          <div className="datos-expediente">
            <h2 id={`expediente-${heroe.id}`}>{heroe.nombre}</h2>
            <p>{bio}</p>

            <div className="poder-coste">
              <span>
                Poder <b>{heroe.poder || heroe.rol}</b>
              </span>
              <span>{heroe.coste} créditos</span>
            </div>

            <div className="barras-expediente">
              <label>
                <span>
                  Fuerza <em>{heroe.fuerza} / 100</em>
                </span>
                <progress value={heroe.fuerza} max={100} />
              </label>
              <label>
                <span>
                  Inteligencia <em>{heroe.inteligencia} / 100</em>
                </span>
                <progress value={heroe.inteligencia} max={100} />
              </label>
              <label>
                <span>
                  Velocidad <em>{heroe.velocidad} / 100</em>
                </span>
                <progress value={heroe.velocidad} max={100} />
              </label>
            </div>

            {onToggle && (
              <button
                type="button"
                className="primario"
                onClick={() => {
                  onToggle(heroe);
                  onCerrar();
                }}
              >
                {seleccionada ? "Retirar" : "Reclutar"}
                <span>↗</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
