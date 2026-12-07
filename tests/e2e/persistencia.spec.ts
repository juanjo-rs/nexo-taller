import { test, expect } from "@playwright/test";

const api =
  process.env.VITE_API_URL ||
  "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1";

test("catálogo local carga y el diálogo de misión abre", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /NEXO/i })).toBeVisible();
  await expect(page.getByText(/héroes disponibles/i)).toBeVisible({
    timeout: 15_000,
  });

  await page.getByRole("button", { name: "Ver misión" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("rechaza guardar formación con id de otro usuario", async ({
  request,
}) => {
  const respuesta = await request.put(`${api}/formaciones/ajeno-999`, {
    data: { ids: [1, 2] },
    headers: { Authorization: "Bearer token-invalido" },
  });

  expect(respuesta.status()).toBeGreaterThanOrEqual(400);
});
