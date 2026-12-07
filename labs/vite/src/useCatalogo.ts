import { useEffect, useState } from "react";
import { cargarJSON } from "../../../packages/dominio/cargar";
import { parsearCatalogo } from "../../../packages/dominio/catalogo";
import type { Heroe } from "../../../packages/dominio/tipos";

export function useCatalogo(url: string, fixture?: unknown) {
  const [heroes, setHeroes] = useState<Heroe[]>([]);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(true);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setError("");
    setHeroes([]);
    setCargando(true);

    const cargar =
      fixture !== undefined
        ? Promise.resolve(fixture)
        : cargarJSON<unknown>(url, controller.signal);

    cargar
      .then((datos) => {
        const lista = parsearCatalogo(datos);
        if (!controller.signal.aborted) {
          setHeroes(lista);
          setCargando(false);
        }
      })
      .catch((e) => {
        if (!controller.signal.aborted) {
          setError(e instanceof Error ? e.message : String(e));
          setCargando(false);
        }
      });

    return () => controller.abort();
  }, [url, fixture, intento]);

  return {
    heroes,
    error,
    cargando,
    reintentar: () => setIntento((n) => n + 1),
  };
}
