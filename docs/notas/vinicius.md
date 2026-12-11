# Notas de estudo: Fluxo A (Montar pizza)

## A1

- **Regra R2:** a pizza custa o preço do sabor mais caro. Não soma nem faz média. Muçarela + Quatro queijos = `5200`; Muçarela + Calabresa + Margherita = `4400`.
- **Por que unitário:** chama a função pura `precoDaPizza` direto, sem servidor e sem navegador. É rápido e, se falhar, aponta exatamente onde está o erro.
- **Técnica:** o valor esperado sai da especificação (regra + cardápio), nunca do código. Os valores são em centavos: é só tirar a vírgula (R$ 52,00 → `5200`).

## A2

- **Regra R1:** uma pizza tem de 1 a 3 sabores, todos do cardápio. 0 → `false`; 1 → `true`; 3 → `true`; 4 → `false`.
- **Por que unitário:** chama a função pura `pizzaValida` direto, sem servidor e sem navegador.
- **Técnica: valor-limite.** Testa as bordas da faixa: o último inválido (0), o primeiro válido (1), o último válido (3) e o primeiro inválido de novo (4). É nas bordas que costumam aparecer erros como `<` no lugar de `<=`.

## A3

- **Regra R1 + respostas de erro:** uma pizza com 4 sabores está fora da R1, então a API devolve `400` (dado inválido).
- **Por que integração:** testa as peças juntas. O pedido entra pela rota, passa pela regra de validação e volta como resposta HTTP. Confere se a API realmente usa a regra.
- **Técnica: caminho de erro.** O pedido fica certo em tudo (telefone, 1 pizza), menos no que está sendo testado. Assim o `400` só pode vir da R1.
