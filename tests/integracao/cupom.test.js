import request from "supertest";
import { beforeEach, describe, expect, test } from "vitest";
import { criarApp } from "../../src/app.js";

describe("Fluxo C: Cupom (integração)", () => {
  let app;
  beforeEach(() => {
    app = criarApp();
  });

  test("C2: POST /api/pedidos com o cupom PIZZA50 devolve 400 (R7)", async () => {
    const res = await request(app)
      .post("/api/pedidos")
      .send({
        telefone: "51999990000",
        pizzas: [{ sabores: [1], borda: false }],
        cupom: "PIZZA50",
      });

    expect(res.status).toBe(400);
  });

  test("C3: o mesmo telefone não usa PIZZA10 duas vezes; outro telefone usa (R8)", async () => {
    const pedido = {
      telefone: "51999990000",
      pizzas: [{ sabores: [1], borda: false }],
      cupom: "PIZZA10",
    };

    const res1 = await request(app)
      .post("/api/pedidos")
      .send(pedido);

    expect(res1.status).toBe(201);

    const res2 = await request(app)
      .post("/api/pedidos") 
      .send(pedido);

    expect(res2.status).toBe(409);

    const res3 = await request(app)
      .post("/api/pedidos")
      .send({ ...pedido, telefone: "51999991111" });

    expect(res3.status).toBe(201);
  });
});