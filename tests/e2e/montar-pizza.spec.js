import { expect, test } from "@playwright/test";

test.describe("Fluxo A: Montar pizza (E2E)", () => {
  test("A4: Calabresa + Portuguesa com borda aparece no carrinho a R$ 56,00 (R2, R3)", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("checkbox", { name: /Calabresa/ }).check();
    await page.getByRole("checkbox", { name: /Portuguesa/ }).check();
    await page.getByRole("checkbox", { name: /Borda recheada/ }).check();
    await page.getByRole("button", { name: "Adicionar ao carrinho" }).click();

    await page.getByRole("link", { name: "Carrinho (1)" }).click();

    await expect(page.getByRole("listitem")).toContainText("R$ 56,00");
  });
});
