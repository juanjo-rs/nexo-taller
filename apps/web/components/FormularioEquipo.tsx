"use client";

import { useActionState, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Heroe } from "@dominio/tipos";
import { equipoSchema, type EntradaEquipo } from "@/lib/formulario";
import {
  guardarEquipo,
  type ResultadoGuardar,
} from "@/app/acciones/guardarEquipo";
import { RetratoHeroe } from "@/components/RetratoHeroe";

export function FormularioEquipo({ heroes }: { heroes: Heroe[] }) {
  const [resultado, action, pending] = useActionState<
    ResultadoGuardar | null,
    FormData
  >(guardarEquipo, null);

  const {
    register,
    setValue,
    watch,
    trigger,
    formState: { errors },
  } = useForm<EntradaEquipo>({
    resolver: zodResolver(equipoSchema),
    defaultValues: {
      nombre: "",
      integrantes: [heroes[0]?.id ?? 1, heroes[1]?.id ?? 2],
    },
    mode: "onChange",
  });

  const integrantes = watch("integrantes");
  const [ids, setIds] = useState<number[]>(integrantes);

  function sincronizar(nuevos: number[]) {
    setIds(nuevos);
    setValue("integrantes", nuevos, { shouldValidate: true });
  }

  return (
    <form
      className="formulario-nexo panel-equipo"
      action={action}
      onSubmit={async (evento) => {
        const ok = await trigger();
        if (!ok) evento.preventDefault();
      }}
    >
      <label>
        Nombre del equipo
        <input
          placeholder="Ej. Guardia del puerto"
          aria-invalid={!!errors.nombre}
          aria-describedby={errors.nombre ? "error-nombre" : undefined}
          {...register("nombre")}
        />
      </label>
      {errors.nombre && (
        <p id="error-nombre" className="mensaje-error" role="alert">
          {errors.nombre.message}
        </p>
      )}

      <fieldset className="integrantes-campo">
        <legend>Integrantes ({ids.length}/4)</legend>
        {ids.map((id, indice) => {
          const elegido = heroes.find((h) => h.id === id) ?? heroes[0];
          return (
            <div key={indice} className="integrante-fila">
              {elegido && <RetratoHeroe heroe={elegido} tamano="mini" />}
              <label>
                Plaza {indice + 1}
                <select
                  name="integrantes"
                  aria-invalid={!!errors.integrantes}
                  aria-describedby={
                    errors.integrantes ? "error-integrantes" : undefined
                  }
                  value={id}
                  onChange={(e) => {
                    const copia = [...ids];
                    copia[indice] = Number(e.target.value);
                    sincronizar(copia);
                  }}
                >
                  {heroes.map((heroe) => (
                    <option key={heroe.id} value={heroe.id}>
                      {heroe.nombre} · {heroe.rol} · {heroe.coste} cr.
                    </option>
                  ))}
                </select>
              </label>
              {elegido && (
                <span className="integrante-meta">
                  {elegido.rol}
                  <b>{elegido.coste} cr.</b>
                </span>
              )}
              {ids.length > 2 && (
                <button
                  type="button"
                  className="boton-quitar"
                  onClick={() =>
                    sincronizar(ids.filter((_, i) => i !== indice))
                  }
                >
                  Quitar
                </button>
              )}
            </div>
          );
        })}
        {errors.integrantes && (
          <p id="error-integrantes" className="mensaje-error" role="alert">
            {errors.integrantes.message ?? errors.integrantes.root?.message}
          </p>
        )}
        {ids.length < 4 && (
          <button
            type="button"
            className="boton-secundario"
            onClick={() => sincronizar([...ids, heroes[0]?.id ?? 1])}
          >
            + Añadir integrante
          </button>
        )}
      </fieldset>

      <button type="submit" className="primario" disabled={pending}>
        {pending ? "Guardando…" : "Guardar equipo"}
        <span>↗</span>
      </button>

      {resultado?.ok === false && (
        <p className="mensaje-error" role="alert">
          Servidor: {resultado.mensaje}
        </p>
      )}
      {resultado?.ok === true && (
        <p className="mensaje-ok" role="status">
          Guardado {resultado.id.slice(0, 8)} · {resultado.coste} créditos ·{" "}
          {resultado.potencia} potencia · roles {resultado.roles.join(", ")}
        </p>
      )}
    </form>
  );
}
