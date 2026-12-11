## B1

- A regra R5 determina a cobrança de R$ 8,00 para pedidos abaixo do limite de frete grátis.
- O teste é unitário porque verifica isoladamente a função calcularFrete.
- Utilizamos expect().toBe() para comparar o resultado exato em centavos.

## B2

- A regra R5 determina frete grátis para pedidos iguais ou superiores a R$ 80,00.
- O teste é unitário porque verifica isoladamente a função calcularFrete.
- Utilizamos um teste de valor-limite para verificar o comportamento exatamente no limite de R$ 80,00.
- Uma falha indica divergência entre o resultado esperado pela especificação e o resultado observado.

## B3

- A regra R4 limita os pedidos a no máximo 10 pizzas.
- O teste é de integração porque realiza uma requisição HTTP POST e verifica a resposta da API.
- Utilizamos Supertest para enviar dados à rota e verificar o status HTTP 400.