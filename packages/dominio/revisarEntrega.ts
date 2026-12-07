export type Evidencia = {
  paso: number;
  ruta: string;
  simbolo: string;
  prueba: string;
};

function esCompleta(e: Evidencia): boolean {
  return (
    e.ruta.trim() !== "" &&
    e.simbolo.trim() !== "" &&
    e.prueba.trim() !== ""
  );
}

export function revisarEntrega(
  evidencias: Evidencia[],
): { lista: boolean; faltantes: number[] } {
  const porPaso = new Map<number, Evidencia[]>();

  for (const e of evidencias) {
    if (e.paso < 1 || e.paso > 29) continue;
    const lista = porPaso.get(e.paso);
    if (lista) lista.push(e);
    else porPaso.set(e.paso, [e]);
  }

  const faltantes: number[] = [];
  for (let paso = 1; paso <= 29; paso++) {
    const items = porPaso.get(paso);
    if (!items || items.length !== 1 || !esCompleta(items[0])) {
      faltantes.push(paso);
    }
  }

  return { lista: faltantes.length === 0, faltantes };
}
