export function crearCacheCatalogo<T>(cargar: () => Promise<T>): {
  obtener: () => Promise<T>;
  invalidar: () => void;
} {
  let cache: T | undefined;
  let pendiente: Promise<T> | undefined;
  let generacion = 0;

  function invalidar() {
    cache = undefined;
    pendiente = undefined;
    generacion += 1;
  }

  function obtener(): Promise<T> {
    if (cache !== undefined) {
      return Promise.resolve(cache);
    }
    if (pendiente) {
      return pendiente;
    }

    const actual = generacion;
    pendiente = cargar()
      .then((datos) => {
        if (actual === generacion) {
          cache = datos;
          pendiente = undefined;
          return datos;
        }
        // invalidar() durante la carga: no pisar la caché nueva
        pendiente = undefined;
        return obtener();
      })
      .catch((error) => {
        if (actual === generacion) {
          pendiente = undefined;
        }
        throw error;
      });

    return pendiente;
  }

  return { obtener, invalidar };
}
