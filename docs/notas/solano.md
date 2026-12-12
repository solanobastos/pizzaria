## C1

- A regra R7 determina que o cupom PIZZA10 concede 10% de desconto sobre o subtotal.
- O teste é unitário porque verifica a função calcularDesconto isoladamente, sem servidor ou navegador.
- O resultado esperado é calculado com base na especificação, e não no comportamento da aplicação.

## C2

- A regra R7 determina que cupons inválidos devem ser rejeitados.
- É um teste de integração porque verifica a comunicação entre a API e as regras de negócio.
- Utilizamos a técnica de teste negativo, esperando que a API retorne HTTP 400 ao receber um cupom inválido.

## C3

- A regra R8 permite utilizar cada cupom apenas uma vez por telefone, e sua reutilização deve retornar HTTP 409.
- O teste de integração utiliza a mesma instância da aplicação para preservar o histórico entre as requisições.
- O teste verifica tanto o caminho de sucesso quanto o caminho de erro.

## C4

- A R6 determina que o total deve considerar o subtotal, o desconto e o frete.
- O teste E2E simula a jornada do cliente pelo navegador, desde a montagem da pizza até a confirmação do pedido.
- Um teste correto deve permanecer vermelho quando o comportamento observado diverge da especificação.

## D4

- A regra R10 permite cancelar um pedido somente quando seu status é recebido.
- O teste E2E verifica a jornada do usuário pelo navegador, incluindo a atualização do status e o desaparecimento do botão de cancelar.
- A técnica utilizada é a transição de estados, verificando o comportamento antes e depois do cancelamento.

## B4

- A R5 determina que pedidos com subtotal igual ou superior a R$ 80,00 possuem frete grátis.
- A R11 garante que os valores apresentados na interface correspondam aos calculados pela API.
- O teste E2E simula a utilização do carrinho pelo cliente e verifica o frete e o total apresentados.