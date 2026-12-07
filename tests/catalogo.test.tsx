import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useCatalogo } from "../labs/vite/src/useCatalogo";

function CatalogoPrueba({ url }: { url: string }) {
  const { heroes, error, cargando, reintentar } = useCatalogo(url);

  if (cargando) return <p role="status">Buscando héroes…</p>;
  if (error) {
    return (
      <div role="alert">
        <p>{error}</p>
        <button type="button" onClick={reintentar}>
          Reintentar
        </button>
      </div>
    );
  }

  return <p>{heroes.length} héroes disponibles</p>;
}

const catalogoOk = {
  heroes: [
    {
      id: 1,
      nombre: "Voltaria",
      rol: "Vanguardia",
      coste: 19,
      fuerza: 80,
      inteligencia: 40,
      velocidad: 50,
    },
  ],
};

describe("useCatalogo", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("muestra estado de carga y luego el catálogo", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => catalogoOk,
    } as Response);

    render(<CatalogoPrueba url="/api/catalogo" />);
    expect(screen.getByRole("status")).toHaveTextContent("Buscando héroes…");

    await waitFor(() => {
      expect(screen.getByText("1 héroes disponibles")).toBeInTheDocument();
    });
  });

  it("muestra error cuando la respuesta falla", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 404,
      json: async () => ({}),
    } as Response);

    render(<CatalogoPrueba url="/api/catalogo" />);

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent("HTTP 404");
    });
  });

  it("reintenta la carga al pulsar Reintentar", async () => {
    const user = userEvent.setup();
    vi.mocked(fetch)
      .mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: async () => ({}),
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => catalogoOk,
      } as Response);

    render(<CatalogoPrueba url="/api/catalogo" />);

    await waitFor(() => {
      expect(screen.getByRole("alert")).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: "Reintentar" }));

    await waitFor(() => {
      expect(screen.getByText("1 héroes disponibles")).toBeInTheDocument();
    });
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
