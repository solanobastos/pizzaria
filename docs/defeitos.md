# Relatório de defeitos 🐞

Um bloco por defeito encontrado. Copiem o modelo (DEF-01) quantas vezes precisarem. Antes de
entregar, apaguem este parágrafo e o exemplo.

## Severidade

| Severidade | Quando usar | Exemplo (MatriculaJá) |
| --- | --- | --- |
| **crítica** | para o negócio ou perde dados | matrícula confirmada some do banco depois de um trancamento |
| **alta** | fluxo principal errado, com prejuízo | turma cheia aceita mais uma matrícula (o DEF-00 abaixo) |
| **média** | errado, mas tem contorno ou afeta poucos casos | relatório de ocupação soma as vagas por curso; o coordenador consegue ver turma a turma |
| **baixa** | incômodo, sem prejuízo | mensagem de erro com erro de digitação |

A severidade sempre vem com o **porquê**: quem é afetado, com que frequência e qual o prejuízo.

---

## Exemplo preenchido (de outro sistema: o MatriculaJá, das aulas)

> Só para mostrar o nível de detalhe esperado. Não é um defeito da Pizzaria.

### DEF-00: turma com vagas esgotadas aceita mais uma matrícula

| Campo | Preenchimento |
| --- | --- |
| Item da checklist | na Pizzaria, o código do item (ex.: A1) |
| Teste que expõe | `tests/integracao/matriculas.test.js`, "recusa matrícula em turma cheia" |
| Regra violada | RN-1 |
| Passos para reproduzir | 1. Criar uma turma com `vagas_totais = 2`. 2. Matricular dois alunos (`POST /matriculas`, os dois recebem `201`). 3. Matricular um terceiro aluno na mesma turma. |
| Resultado esperado | `409` com a mensagem `Turma sem vaga disponível`, e a turma continua com 2 vagas ocupadas (RN-1: só aceita se `vagas_ocupadas < vagas_totais`) |
| Resultado obtido | `201`: a matrícula foi criada e a turma ficou com 3 vagas ocupadas de 2 |
| Evidência | `expected 201 to be 409` no `npm test`; `GET /turmas/7` devolve `{ "vagas_totais": 2, "vagas_ocupadas": 3 }` |
| Severidade | **alta**: fluxo principal (matrícula) errado; a turma fica com mais alunos que lugares, e alguém vai ser desmatriculado depois |

---

## DEF-01: <título curto: o que está errado, onde>

| Campo | Preenchimento |
| --- | --- |
| Item da checklist | <ex.: A1> |
| Teste que expõe | <arquivo e nome do teste> |
| Regra violada | <ex.: R2> |
| Passos para reproduzir | 1. … 2. … 3. … |
| Resultado esperado | <o que a regra manda> |
| Resultado obtido | <o que o app fez> |
| Evidência | <saída do teste, print ou resposta da API> |
| Severidade | <crítica, alta, média ou baixa> e por quê |

## DEF-01: Total do pedido não considera o desconto do cupom PIZZA10

| Campo | Preenchimento |
| --- | --- |
| Item da checklist | C4 |
| Teste que expõe | `tests/e2e/cupom.spec.js`, "C4: pedido de 2 Quatro queijos com PIZZA10 mostra desconto R$ 10,40 e total R$ 93,60 (R6, R7, R11)" |
| Regra violada | R6 |
| Passos para reproduzir | 1. Acessar a página inicial. 2. Adicionar duas pizzas de Quatro Queijos sem borda recheada. 3. Acessar o carrinho. 4. Informar um telefone que ainda não utilizou o cupom. 5. Informar o cupom `PIZZA10`. 6. Confirmar o pedido e verificar o desconto e o total apresentados. |
| Resultado esperado | Desconto de R$ 10,40, frete grátis e total de R$ 93,60, conforme a R6: total = subtotal − desconto + frete. |
| Resultado obtido | A tela apresenta corretamente o desconto de R$ 10,40, porém exibe o total de R$ 104,00. |
| Evidência | Falha na linha 19 de `tests/e2e/cupom.spec.js`, durante a execução de `npx playwright test cupom --headed`. Expected pattern: /93,60/. Received string: "R$ 104,00". |
| Severidade | **alta**: afeta o fluxo principal de compra, apresentando ao cliente um total R$ 10,40 superior ao esperado. A frequência de ocorrência em outros pedidos ainda não foi verificada. |

---

## DEF-02: pedido que saiu para entrega ainda pode ser cancelado

| Campo | Preenchimento |
| --- | --- |
| Item da checklist | D3 |
| Teste que expõe | `tests/integracao/status.test.js`, "D3: cancelar um pedido que saiu para entrega devolve 409 (R10)" |
| Regra violada | R10 |
| Passos para reproduzir | 1. Criar um pedido (`POST /api/pedidos`, status "recebido"). 2. Avançar duas vezes (`POST /api/pedidos/1/avancar`): o status fica "saiu". 3. Cancelar (`POST /api/pedidos/1/cancelar`). |
| Resultado esperado | `409`: pela R10, o cliente só pode cancelar enquanto o pedido está "recebido" |
| Resultado obtido | `200`: o pedido que já saiu para entrega foi cancelado |
| Evidência | `expected 200 to be 409` no `npm test`; o 2º `avancar` devolveu status "saiu" antes do cancelamento |
| Severidade | **crítica**: a pizza já foi feita e o motoboy já saiu, mas o pedido é cancelado e a pizzaria fica com o prejuízo. Qualquer cliente pode fazer isso em qualquer pedido a caminho |
