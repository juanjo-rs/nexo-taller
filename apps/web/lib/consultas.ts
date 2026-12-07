const API = "/api/nexo/v2/graphql";

async function graphql(
  query: string,
  variables: Record<string, unknown>,
  token?: string
): Promise<unknown> {
  const respuesta = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : undefined),
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!respuesta.ok) {
    let mensaje = String(respuesta.status);
    try {
      const cuerpo = (await respuesta.json()) as { mensaje?: string };
      if (cuerpo?.mensaje) mensaje = cuerpo.mensaje;
    } catch {
      /* sin JSON */
    }
    const error = new Error(mensaje) as Error & {
      status: number;
      mensaje: string;
    };
    error.status = respuesta.status;
    error.mensaje = mensaje;
    throw error;
  }

  const cuerpo = (await respuesta.json()) as {
    data?: Record<string, unknown>;
    errors?: { message: string }[];
  };

  if (cuerpo.errors?.length) {
    throw new Error(cuerpo.errors[0]?.message ?? "Error GraphQL");
  }

  return cuerpo.data;
}

export async function consultarMision(id: number) {
  const query = `
    query Mision($id: Int!) {
      mision(id: $id) {
        nombre
        lugar { nombre }
        heroes { id nombre rol }
      }
    }
  `;
  const data = (await graphql(query, { id })) as {
    mision: unknown;
  };
  return data.mision;
}

export async function asignarEquipo(
  token: string,
  input: { equipoId: number; misionId: number }
) {
  const query = `
    mutation Asignar($input: AsignarInput!) {
      asignarEquipo(input: $input) {
        id
        equipoId
        misionId
      }
    }
  `;
  const data = (await graphql(query, { input }, token)) as {
    asignarEquipo: unknown;
  };
  return data.asignarEquipo;
}
