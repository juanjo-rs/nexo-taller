function unirUrl(base: string, ruta: string): string {
  return `${base.replace(/\/+$/, "")}/${ruta.replace(/^\/+/, "")}`;
}

async function estadoGet(url: string): Promise<number | null> {
  try {
    const respuesta = await fetch(url);
    return respuesta.status;
  } catch {
    return null;
  }
}

export async function comprobarPublicacion(
  frontend: string,
  api: string,
): Promise<{ lista: boolean; frontend: number | null; api: number | null }> {
  const [frontendStatus, apiStatus] = await Promise.all([
    estadoGet(unirUrl(frontend, "/catalogo")),
    estadoGet(unirUrl(api, "/salud")),
  ]);

  return {
    lista: frontendStatus === 200 && apiStatus === 200,
    frontend: frontendStatus,
    api: apiStatus,
  };
}
