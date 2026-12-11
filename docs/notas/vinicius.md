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

## A4

- **Regras R2 + R3:** Calabresa (R$ 42,00) + Portuguesa (R$ 48,00) vale o mais caro, R$ 48,00. A borda soma R$ 8,00, então a pizza custa R$ 56,00 (`5600`).
- **Por que E2E:** o teste faz o papel do usuário. Abre o navegador, marca os sabores e a borda e confere o que aparece no carrinho. Passa pela tela, pela API e pelas regras.
- **Técnica:** achar os elementos pelo que a pessoa vê (`getByRole`) e conferir o preço na linha da pizza (`listitem`), não no subtotal.
- **Windows:** o `npm run test:e2e` não sobe o servidor porque a config usa `PORT=3100 npm start`, que só funciona no Linux/Mac.

# Notas de estudo: Fluxo D (Status e cancelamento)

## D1

- **Regra R9:** o pedido segue recebido → preparando → saiu → entregue, uma etapa por vez, sem pular. Entregue ou cancelado não avança.
- **Por que unitário:** chama a função pura `proximoStatus` direto, sem servidor e sem navegador.
- **Técnica:** confere cada passo da sequência separado. Se um passo estiver errado, o teste mostra qual foi.

## D2

- **Regra R10:** o cliente só pode cancelar o pedido enquanto ele está "recebido". Cancelar um pedido recebido devolve `200` e o status vira "cancelado".
- **Por que integração:** o teste precisa de um pedido que já exista. Cria o pedido pela API e cancela pela API, juntando rota, regra e os dados guardados na memória.
- **Técnica: caminho feliz.** Confere a situação em que a regra permite cancelar. O D3 confere o outro lado, quando não pode.

## D3

- **Regra R10 + respostas de erro:** um pedido em "saiu" não pode mais ser cancelado. A API deve devolver `409` (conflito: o dado está certo, mas a situação não permite). `400` seria para dado errado.
- **Por que integração:** usa várias rotas em sequência (criar, avançar, avançar, cancelar), e o pedido fica guardado entre as chamadas.
- **Técnica: caminho de erro com pré-condição conferida.** Antes de cancelar, o teste confere que o status é mesmo "saiu". Assim, se der vermelho, o problema está no cancelamento, não no avanço.
- **Resultado: vermelho → DEF-02.** O teste foi conferido contra a R10 e está certo, então fica vermelho e o defeito é registrado. Nunca se "conserta" o teste para ficar verde.
