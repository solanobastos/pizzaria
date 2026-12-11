import { describe, expect, test } from "vitest";
import { pizzaValida, precoDaPizza } from "../../src/regras.js";

describe("Fluxo A: Montar pizza (unitário)", () => {
  test("A1: o preço da pizza é o do sabor mais caro (R2)", () => {
    expect(precoDaPizza({ sabores: [1, 6] })).toBe(5200);
    expect(precoDaPizza({ sabores: [1, 2, 3] })).toBe(4400);
  });
  test("A2: valor-limite de pizzaValida: 0, 1, 3 e 4 sabores (R1)", () => {
    expect(pizzaValida({ sabores: [] })).toBe(false);
    expect(pizzaValida({ sabores: [1] })).toBe(true);
    expect(pizzaValida({ sabores: [1, 2, 3] })).toBe(true);
    expect(pizzaValida({ sabores: [1, 2, 3, 4] })).toBe(false);
  });
});
