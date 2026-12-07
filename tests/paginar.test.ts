import { describe, it, expect, vi, afterEach } from "vitest";
import { cargarPaginas } from "../packages/dominio/paginar";

describe("cargarPaginas", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("recorre next hasta null y junta results", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            results: [{ id: 1 }, { id: 2 }],
            next: "https://api/p2",
          }),
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            results: [{ id: 3 }],
            next: null,
          }),
        })
    );

    const items = await cargarPaginas<{ id: number }>("https://api/p1");
    expect(items.map((i) => i.id)).toEqual([1, 2, 3]);
  });

  it("detecta next repetido", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          results: [{ id: 1 }],
          next: "https://api/loop",
        }),
      })
    );

    await expect(
      cargarPaginas("https://api/loop")
    ).rejects.toThrow(/next repetido/);
  });
});
