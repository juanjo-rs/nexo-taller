"use client";

import { useActionState } from "react";
import {
  publicarMision,
  type ResultadoPublicar,
} from "@/app/acciones/publicarMision";

export function FormularioPublicarMision() {
  const [resultado, action, pending] = useActionState<
    ResultadoPublicar | null,
    FormData
  >(publicarMision, null);

  return (
    <form className="formulario-nexo panel-equipo" action={action}>
      <label>
        Nombre de la misión
        <input
          name="nombre"
          placeholder="Ej. Vigilancia en el distrito orbital"
          required
        />
      </label>
      <label>
        Presupuesto (créditos)
        <input
          name="presupuesto"
          type="number"
          min={0}
          step={1}
          defaultValue={120}
          required
        />
      </label>
      <button type="submit" className="primario" disabled={pending}>
        {pending ? "Publicando…" : "Publicar misión"}
        <span>↗</span>
      </button>

      {resultado?.ok === false && (
        <p className="mensaje-error" role="alert">
          {resultado.mensaje}
        </p>
      )}
      {resultado?.ok === true && (
        <p className="mensaje-ok" role="status">
          Misión «{resultado.nombre}» publicada · presupuesto{" "}
          {resultado.presupuesto} cr. · por {resultado.publicadaPor}
        </p>
      )}
    </form>
  );
}
