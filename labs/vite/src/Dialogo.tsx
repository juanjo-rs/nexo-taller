import { useRef } from "react";

type Props = {
  titulo: string;
  descripcion: string;
  presupuesto: number;
  potencia: number;
  plazas: number;
  roles: string[];
};

export function Dialogo({
  titulo,
  descripcion,
  presupuesto,
  potencia,
  plazas,
  roles,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button type="button" onClick={() => ref.current?.showModal()}>
        Ver misión
      </button>
      <dialog ref={ref} aria-labelledby="titulo-mision">
        <h2 id="titulo-mision">{titulo}</h2>
        <p>{descripcion}</p>
        <ul>
          <li>Presupuesto: {presupuesto}</li>
          <li>Potencia: {potencia}</li>
          <li>Plazas: {plazas}/4</li>
          <li>Roles: {roles.length > 0 ? roles.join(", ") : "sin roles"}</li>
        </ul>
        <form method="dialog">
          <button type="submit">Cerrar</button>
        </form>
      </dialog>
    </>
  );
}
