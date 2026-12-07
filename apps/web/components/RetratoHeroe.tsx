import type { Heroe } from "@dominio/tipos";
import { estiloRetrato } from "@/lib/retrato";

type Props = {
  heroe: Pick<Heroe, "arte" | "nombre">;
  className?: string;
  tamano?: "tarjeta" | "detalle" | "mini" | "cuerpo";
};

export function RetratoHeroe({ heroe, className, tamano = "tarjeta" }: Props) {
  const esCuerpo = tamano === "cuerpo";
  const clases = [
    esCuerpo ? "cuerpo-completo" : "retrato",
    tamano === "detalle" ? "retrato-detalle" : "",
    tamano === "mini" ? "retrato-mini" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={clases}
      style={estiloRetrato(heroe, esCuerpo ? "cuerpo" : "retrato")}
      role="img"
      aria-label={heroe.nombre}
    />
  );
}
