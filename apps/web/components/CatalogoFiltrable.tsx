"use client";

import { useMemo, useState } from "react";
import type { Heroe } from "@dominio/tipos";
import { TarjetaServidor } from "@/components/TarjetaServidor";

export function CatalogoFiltrable({ heroes }: { heroes: Heroe[] }) {
  const [texto, setTexto] = useState("");
  const [rol, setRol] = useState("Todos");

  const roles = useMemo(() => {
    const set = new Set(heroes.map((h) => h.rol));
    return ["Todos", ...[...set].sort((a, b) => a.localeCompare(b, "es"))];
  }, [heroes]);

  const q = texto.trim().toLocaleLowerCase("es");
  const visibles = heroes.filter((h) => {
    const okNombre = !q || h.nombre.toLocaleLowerCase("es").includes(q);
    const okRol = rol === "Todos" || h.rol === rol;
    return okNombre && okRol;
  });

  return (
    <>
      <div className="barra-catalogo">
        <label className="filtros">
          Buscar
          <input
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Ej. BRUMA"
          />
        </label>
        <div className="roles" role="group" aria-label="Filtrar por rol">
          {roles.map((r) => (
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
      </div>
      <p className="filtro-conteo">{visibles.length} héroes disponibles</p>
      <div className="heroes">
        {visibles.map((heroe) => (
          <TarjetaServidor key={heroe.id} heroe={heroe} />
        ))}
      </div>
    </>
  );
}
