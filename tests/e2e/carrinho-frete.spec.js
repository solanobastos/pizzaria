import { expect, test } from "@playwright/test";

test("B4: com 2 pizzas de Quatro queijos no carrinho, mostra frete grátis e total R$ 104,00 (R5, R11)", async ({ page }) => {
  await page.goto("/");

  for (let i = 0; i < 2; i++) {
    await page.getByRole("checkbox", { name: /Quatro queijos/i }).check();
    await page.getByRole("button", { name: "Adicionar ao carrinho" }).click();
  }

  await page.getByRole("link", { name: "Carrinho (2)" }).click();

  await expect(page.getByLabel("Frete")).toHaveText(/Frete grátis/i);
  await expect(page.getByLabel("Total", { exact: true })).toHaveText(/104,00/);
});
