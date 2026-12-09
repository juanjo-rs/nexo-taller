"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  publicarMision,
  type ResultadoPublicar,
} from "@/app/acciones/publicarMision";
import type { Lugar } from "@/lib/misiones";

const ROLES = ["Vanguardia", "Control", "Soporte"];

export function FormularioPublicarMision({ lugares }: { lugares: Lugar[] }) {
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
          minLength={3}
          maxLength={60}
          required
        />
      </label>
      <label>
        Lugar
        <select name="lugarId" defaultValue={lugares[0]?.id} required>
          {lugares.map((lugar) => (
            <option key={lugar.id} value={lugar.id}>
              {lugar.nombre}
            </option>
          ))}
        </select>
      </label>
      <label>
        Presupuesto (créditos)
        <input
          name="presupuesto"
          type="number"
          min={1}
          max={1000}
          step={1}
          defaultValue={120}
          required
        />
      </label>
      <label>
        Potencia mínima
        <input
          name="objetivo"
          type="number"
          min={1}
          max={400}
          step={1}
          defaultValue={200}
          required
        />
      </label>
      <fieldset className="roles-requeridos">
        <legend>Roles requeridos</legend>
        {ROLES.map((rol, indice) => (
          <label key={rol}>
            <input
              type="checkbox"
              name="rolesRequeridos"
              value={rol}
              defaultChecked={indice < 2}
            />
            {rol}
          </label>
        ))}
      </fieldset>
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
          Misión «{resultado.nombre}» publicada en la API.{" "}
          <Link href={`/formacion?id=${resultado.id}`}>Abrir en formación ↗</Link>
        </p>
      )}
    </form>
  );
}
