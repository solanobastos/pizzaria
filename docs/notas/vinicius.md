# Notas de estudo: Fluxo A (Montar pizza)

## A1

- **Regra R2:** a pizza custa o preço do sabor mais caro. Não soma nem faz média. Muçarela + Quatro queijos = `5200`; Muçarela + Calabresa + Margherita = `4400`.
- **Por que unitário:** chama a função pura `precoDaPizza` direto, sem servidor e sem navegador. É rápido e, se falhar, aponta exatamente onde está o erro.
- **Técnica:** o valor esperado sai da especificação (regra + cardápio), nunca do código. Os valores são em centavos: é só tirar a vírgula (R$ 52,00 → `5200`).
