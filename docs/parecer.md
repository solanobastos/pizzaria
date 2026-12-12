# Parecer de release: GO / NO-GO 🚦

**Versão avaliada:** PREENCHER HASH DO COMMIT

**Time:** PREENCHER NOMES DOS INTEGRANTES

## Critério de saída (definido pelo tech lead)

1. Todos os itens da checklist implementados e rodando.
2. **Nenhum defeito de severidade crítica ou alta em aberto.**

## Resumo dos testes

| Fluxo | Itens | ✅ Passaram | ❌ Falharam |
| --- | --- | --- | --- |
| A: Montar pizza | 4 | 4 | 0 |
| B: Carrinho e frete | 4 | 1 | 1 |
| C: Cupom | 4 | 3 | 1 |
| D: Status e cancelamento | 4 | 3 | 1 |
| **Total** | **16** | **11** | **3** |

**Observação:** Os resultados dos itens B3 e B4 ainda
precisam ser confirmados para finalizar o parecer.

## Defeitos em aberto

| Defeito | Severidade | Bloqueia a release? |
| --- | --- | --- |
| DEF-01 | Alta | Sim |
| DEF-02 | Crítica | Sim |

## Decisão

**🔴 NO-GO — Release não aprovada.**

## Justificativa

A aplicação não atende ao critério de saída estabelecido,
pois apresenta defeitos de severidade alta e crítica em aberto.
Foram identificadas divergências no valor total dos pedidos com
cupom e no cancelamento de pedidos que já saíram para entrega.
Esses comportamentos podem gerar prejuízos financeiros e comprometer
a experiência do cliente. Para obter o GO, será necessário corrigir
os defeitos, concluir os testes pendentes e executar novamente os
testes funcionais e de regressão, garantindo o atendimento aos
critérios de saída.