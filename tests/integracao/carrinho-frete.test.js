import request from "supertest";
import { beforeEach, describe, expect, test } from "vitest";
import { criarApp } from "../../src/app.js";

describe("Fluxo B: Carrinho e frete (integração)", () => {
  let app;
  beforeEach(() => {
    app = criarApp();
  });

  test("B3: POST /api/pedidos com 11 pizzas devolve 400 (R4)", async () => {
  const pizzas = Array.from({ length: 11 }, () => ({
    sabor: "Calabresa",
    quantidade: 1
  }));

  const response = await request(app)
    .post("/api/pedidos")
    .send({ pizzas });

  expect(response.status).toBe(400);
});
});
