import { expect, test } from "@playwright/test";

test.describe("Fluxo C: Cupom (E2E)", () => {
  test("C4: pedido de 2 Quatro queijos com PIZZA10 mostra desconto R$ 10,40 e total R$ 93,60 (R6, R7, R11)", async ({ page }) => {
    await page.goto("/");

    for (let i = 0; i < 2; i++) {
      await page.getByRole("checkbox", { name: /Quatro queijos/i }).check();
      await page.getByRole("button", { name: "Adicionar ao carrinho" }).click();
    }

    await page.getByRole("link", { name: "Carrinho (2)" }).click();

    await page.getByLabel("Telefone").fill("51999990004");
    await page.getByLabel("Cupom").fill("PIZZA10");
    await page.getByRole("button", { name: "Confirmar pedido" }).click();

    await expect(page.getByLabel("Desconto")).toHaveText(/10,40/);
    await expect(page.getByLabel("Total", { exact: true })).toHaveText(/93,60/);
  });
});