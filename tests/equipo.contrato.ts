type Accion = { tipo: string; id?: number };
type Reducer = (estado: number[], accion: Accion) => number[];

export function probarReducer(reducer: Reducer): boolean {
  try {
    const vacio = reducer([1, 2], { tipo: "vaciar" });
    if (!Array.isArray(vacio) || vacio.length !== 0) return false;

    const base: number[] = [];
    const conUno = reducer(base, { tipo: "añadir", id: 10 });
    if (base.length !== 0) return false;
    if (!Array.isArray(conUno) || conUno.length !== 1 || conUno[0] !== 10) {
      return false;
    }

    const dup = reducer([10], { tipo: "añadir", id: 10 });
    if (dup.length !== 1 || dup[0] !== 10) return false;

    const cuatro = [1, 2, 3, 4];
    const quinto = reducer(cuatro, { tipo: "añadir", id: 5 });
    if (quinto.length !== 4) return false;
    if (cuatro.length !== 4) return false;

    const original = [1, 2, 3];
    const copiaAntes = [...original];
    const sinDos = reducer(original, { tipo: "retirar", id: 2 });
    if (original.join(",") !== copiaAntes.join(",")) return false;
    if (sinDos.length !== 2 || sinDos.includes(2)) return false;
    if (!sinDos.includes(1) || !sinDos.includes(3)) return false;

    const otra = reducer([], { tipo: "añadir", id: 7 });
    if (otra.length !== 1 || otra[0] !== 7) return false;

    return true;
  } catch {
    return false;
  }
}
