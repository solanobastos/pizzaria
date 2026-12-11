import request from "supertest";
import { beforeEach, describe, expect, test } from "vitest";
import { criarApp } from "../../src/app.js";

describe("Fluxo D: Status e cancelamento (integração)", () => {
  let app;
  beforeEach(() => {
    app = criarApp();
  });

  test("D2: cancelar um pedido recebido devolve 200 com status cancelado (R10)", async () => {
    await request(app)
      .post("/api/pedidos")
      .send({ telefone: "51999990000", pizzas: [{ sabores: [1] }] });

    const res = await request(app).post("/api/pedidos/1/cancelar");

    expect(res.status).toBe(200);
    expect(res.body.status).toBe("cancelado");
  });
  test("D3: cancelar um pedido que saiu para entrega devolve 409 (R10)", async () => {
    await request(app)
      .post("/api/pedidos")
      .send({ telefone: "51999990000", pizzas: [{ sabores: [1] }] });
    await request(app).post("/api/pedidos/1/avancar");
    const saiu = await request(app).post("/api/pedidos/1/avancar");
    expect(saiu.body.status).toBe("saiu");

    const res = await request(app).post("/api/pedidos/1/cancelar");

    expect(res.status).toBe(409);
  });
});
