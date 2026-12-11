import { expect, test } from "@playwright/test";

test.describe("Fluxo D: Status e cancelamento (E2E)", () => {
  test("D4: fazer um pedido pela tela e cancelar: status cancelado e o botão some (R10)", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("checkbox", { name: /Muçarela/ }).check();
    await page.getByRole("button", { name: "Adicionar ao carrinho" }).click();

    await page.getByRole("link", { name: "Carrinho (1)" }).click();
    await page.getByLabel("Telefone").fill("51999990008");
    await page.getByRole("button", { name: "Confirmar pedido" }).click();

    await expect(page.getByLabel("Status")).toHaveText("recebido");

    const cancelar = page.getByRole("button", { name: "Cancelar pedido" });

    await expect(cancelar).toBeVisible();
    await cancelar.click();

    await expect(page.getByLabel("Status")).toHaveText("cancelado");
    await expect(cancelar).toBeHidden();
  });
});