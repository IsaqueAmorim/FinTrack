# PRD — Plataforma de Controle de Finanças Pessoais

## 1. Visão Geral do Produto

### Nome provisório
**FinTrack** (nome provisório)

### Resumo
Plataforma de controle de finanças pessoais focada em **planejamento financeiro mensal**, **controle de gastos**, **cartões**, **estatísticas relevantes** e **acompanhamento de patrimônio**, com forte ênfase em **notificações de vencimento** para evitar atrasos e desorganização.

### Proposta de valor
Ajudar o usuário a:
- entender para onde o dinheiro está indo;
- saber **quanto pode gastar hoje** sem comprometer o mês;
- não perder prazos de contas e faturas;
- acompanhar evolução financeira e patrimônio;
- criar hábitos financeiros melhores.

---

## 2. Problema

Usuários costumam:
- registrar gastos de forma inconsistente;
- perder vencimentos de contas/faturas;
- não saber quanto ainda podem gastar no mês;
- ter dificuldade para visualizar patrimônio e progresso financeiro;
- tomar decisões sem contexto (ex.: gastar hoje sem considerar contas futuras).

---

## 3. Objetivos do Produto

### Objetivos principais (MVP)
- Centralizar receitas, despesas, contas e cartões.
- Exibir uma visão clara do mês atual.
- Mostrar **limite diário seguro de gasto**.
- Alertar vencimentos de contas/faturas com antecedência.
- Entregar estatísticas básicas de saúde financeira.
- Exibir patrimônio líquido simplificado.

### Objetivos de negócio (produto)
- Aumentar retenção por uso diário (dashboard + notificações).
- Criar hábito de acompanhamento financeiro.
- Diferenciar-se de “planilhas digitais” com insights práticos.

---

## 4. Público-alvo (MVP)

### Público principal
Pessoas que querem organizar as finanças pessoais no dia a dia:
- receitas e despesas;
- contas fixas;
- cartões de crédito;
- metas simples de economia;
- lembretes de vencimento.

### Público secundário (futuro)
- casais/família;
- autônomos/freelancers;
- usuários com metas financeiras mais avançadas.

---

## 5. Escopo do MVP

## 5.1 Funcionalidades incluídas no MVP
- Cadastro de transações (receitas e despesas)
- Categorias
- Contas/carteiras
- Cartão de crédito (fatura, limite, parcelas)
- Contas recorrentes
- Dashboard com indicadores principais
- Card **“Quanto posso gastar hoje?”**
- Estatísticas financeiras mensais básicas
- Patrimônio líquido simplificado
- **Sistema de notificações de vencimento** (contas e faturas)

## 5.2 Fora do escopo do MVP
- Importação bancária automática / Open Finance
- Conciliação automática
- Investimentos avançados
- IRPF
- Multiusuário (casal/família)
- IA/assistente financeiro conversacional
- Automatizações complexas de planejamento

---

## 6. Principais Casos de Uso

1. **Registrar gasto/receita**
2. **Acompanhar saldo do mês**
3. **Consultar fatura do cartão**
4. **Receber alerta de vencimento**
5. **Ver quanto pode gastar hoje**
6. **Acompanhar patrimônio líquido**
7. **Analisar gastos por categoria**

---

## 7. Requisitos Funcionais (RF)

## RF-01 — Cadastro de Transações
O sistema deve permitir o cadastro de receitas e despesas.

### Campos mínimos
- tipo (`receita` | `despesa`)
- descrição
- valor
- data
- categoria
- forma de pagamento (`dinheiro`, `débito`, `crédito`, `pix`, `transferência`, etc.)
- conta ou cartão vinculado
- status (`prevista` | `realizada`)
- natureza (`obrigatória` | `variável`) **(importante para planejamento)**
- recorrente? (`sim` | `não`)

### Regras
- Despesas no crédito devem ser vinculadas a um cartão.
- Transações devem poder ser editadas e excluídas.
- Valores devem ser armazenados com precisão monetária (ex.: decimal).

### Critérios de aceite
- [ ] Usuário consegue cadastrar receita
- [ ] Usuário consegue cadastrar despesa
- [ ] Usuário consegue editar/excluir transação
- [ ] Usuário consegue marcar transação como prevista ou realizada
- [ ] Usuário consegue definir despesa como obrigatória ou variável

---

## RF-02 — Categorias
O sistema deve permitir categorizar receitas e despesas.

### Requisitos
- categorias padrão iniciais
- criação de categorias personalizadas
- associação de categoria em toda transação

### Critérios de aceite
- [ ] Existem categorias padrão ao iniciar
- [ ] Usuário pode criar categoria personalizada
- [ ] Toda transação exige categoria

---

## RF-03 — Contas / Carteiras
O sistema deve permitir controlar saldos por conta/carteira.

### Exemplos
- conta corrente
- poupança
- dinheiro
- carteira digital

### Requisitos
- cadastro de conta/carteira
- saldo inicial
- saldo atual calculado com base em transações
- transferência entre contas (opcional no MVP; recomendado)

### Critérios de aceite
- [ ] Usuário pode cadastrar contas
- [ ] Sistema calcula saldo atual por conta
- [ ] Dashboard mostra saldo consolidado

---

## RF-04 — Cartão de Crédito
O sistema deve permitir controlar gastos em cartão e faturas.

### Campos do cartão
- nome
- limite total
- dia de fechamento
- dia de vencimento

### Requisitos
- lançar compra no crédito
- informar parcelamento (`1x`, `2x`, `3x`, etc.)
- visualizar fatura atual
- visualizar limite disponível
- visualizar próximas parcelas (ao menos em lista simples no MVP)

### Regra de parcelamento (MVP)
Ao cadastrar compra parcelada:
- sistema gera parcelas futuras planejadas vinculadas ao cartão.

### Critérios de aceite
- [ ] Usuário pode cadastrar cartão com limite/fechamento/vencimento
- [ ] Compra no crédito compõe fatura correta
- [ ] Compra parcelada gera parcelas futuras
- [ ] Sistema exibe limite utilizado e disponível

---

## RF-05 — Contas Recorrentes
O sistema deve permitir cadastrar contas fixas/recorrentes.

### Requisitos
- nome da conta
- valor padrão
- periodicidade (`mensal`, `semanal`, etc.)
- data de vencimento
- categoria
- status (pendente/pago)
- geração de ocorrência no mês atual (prevista)

### Critérios de aceite
- [ ] Usuário pode cadastrar conta recorrente
- [ ] Sistema gera ocorrência pendente conforme periodicidade
- [ ] Ocorrência pode ser marcada como paga

---

## RF-06 — Dashboard (Visão Geral)
O sistema deve exibir um dashboard com informações resumidas do mês.

### Cards mínimos do MVP
- saldo atual consolidado
- receitas do mês
- despesas do mês
- saldo do mês (superávit/déficit)
- próxima fatura / limite do cartão
- patrimônio líquido simplificado
- **Quanto posso gastar hoje?**
- próximos vencimentos (resumo)

### Critérios de aceite
- [ ] Dashboard exibe os cards principais
- [ ] Dados refletem período mensal selecionado (mês atual no MVP)
- [ ] Atualiza após novos lançamentos

---

## RF-07 — Card “Quanto posso gastar hoje?”
Funcionalidade central do MVP: exibir quanto o usuário pode gastar no dia atual sem comprometer o planejamento até o fim do mês.

### Nome sugerido (UX)
**Quanto posso gastar hoje?**  
Texto de apoio: **Sem comprometer contas e metas do mês**

### Objetivo
Transformar o planejamento mensal em uma decisão prática diária.

### Fórmula oficial do MVP

#### 1) Saldo planejável restante do mês
`saldo_planejavel_restante = saldo_disponivel_atual + receitas_previstas_restantes - despesas_obrigatorias_pendentes - reservas_metas_mes - compromissos_cartao_no_mes`

#### 2) Disponível por dia
`disponivel_hoje = max(0, saldo_planejavel_restante / dias_restantes_no_mes_incluindo_hoje)`

### Definições (MVP)
- **saldo_disponivel_atual**: soma dos saldos das contas consideradas no planejamento
- **receitas_previstas_restantes**: receitas do mês ainda não recebidas (status `prevista`)
- **despesas_obrigatorias_pendentes**: despesas obrigatórias previstas/pendentes até o fim do mês
- **reservas_metas_mes**: aportes planejados para metas no mês
- **compromissos_cartao_no_mes**: valor da fatura que vence no mês (evitar dupla contagem; ver regra abaixo)
- **dias_restantes_no_mes_incluindo_hoje**: quantidade de dias do dia atual até o último dia do mês, incluindo hoje

### Regra de cartão (MVP)
Para simplificar e evitar dupla contagem:
- considerar **apenas o valor da fatura que vence no mês atual** como compromisso do cartão;
- se as compras no crédito já forem tratadas como despesas obrigatórias do mês via fatura, não somar novamente.

### Comportamento em valor negativo
Se `saldo_planejavel_restante < 0`:
- exibir **R$ 0,00** no card
- exibir alerta: “Seu planejamento do mês está comprometido em R$ X”

### Estado visual sugerido
- **Confortável**: valor diário > média histórica de gasto variável diário
- **Atenção**: valor diário baixo
- **Crítico**: valor diário zerado ou planejamento negativo

### Critérios de aceite
- [ ] Dashboard exibe card “Quanto posso gastar hoje?”
- [ ] Cálculo considera saldo atual, receitas previstas, despesas obrigatórias e metas
- [ ] Cálculo considera compromissos de cartão no mês
- [ ] Cálculo divide pelos dias restantes incluindo hoje
- [ ] Se resultado for negativo, exibe R$ 0,00 e mensagem de alerta
- [ ] Card mostra texto explicando que considera planejamento mensal

---

## RF-08 — Estatísticas Financeiras (MVP)
O sistema deve fornecer estatísticas relevantes sobre finanças pessoais no mês.

### Estatísticas mensais mínimas
- receitas totais do mês
- despesas totais do mês
- saldo do mês (superávit/déficit)
- gasto médio por dia
- top categorias de gasto
- comparação com mês anterior (valor e %)
- percentual do orçamento consumido (se orçamento estiver disponível; opcional MVP)
- taxa de poupança do mês (opcional MVP; recomendado v1.1)

### Estatísticas por categoria (MVP simplificado)
- total gasto por categoria no mês
- participação percentual por categoria
- comparação com mês anterior (se houver histórico)

### Estatísticas de cartão (MVP)
- gasto total no crédito no mês
- uso do limite (%)
- valor da próxima fatura
- total parcelado em aberto (simples)

### Critérios de aceite
- [ ] Usuário visualiza resumo mensal de receitas e despesas
- [ ] Usuário visualiza gastos por categoria
- [ ] Usuário visualiza comparação com mês anterior
- [ ] Usuário visualiza resumo de cartão (fatura/limite)

---

## RF-09 — Patrimônio Líquido Simplificado (MVP)
O sistema deve exibir uma visão simplificada de patrimônio.

### Conceito
`patrimonio_liquido = ativos - passivos`

### Ativos (MVP)
- saldos de contas/carteiras
- poupança
- dinheiro
- saldos manuais de reserva (se cadastrados como conta)

### Passivos (MVP)
- fatura de cartão em aberto
- dívidas/empréstimos cadastrados manualmente (se houver módulo simples de dívida; opcional MVP)
- contas vencidas/pendentes (opcional na composição; definir regra de UI)

### Regra simplificada (recomendada no MVP)
`patrimonio_liquido_simplificado = soma_saldos_contas - faturas_cartao_em_aberto - dividas_cadastradas`

### Exibição no dashboard
- card de patrimônio líquido atual
- variação no mês (opcional MVP; recomendado v1.1)

### Critérios de aceite
- [ ] Sistema exibe patrimônio líquido simplificado
- [ ] Valor é atualizado após mudanças em contas/faturas
- [ ] Fórmula utilizada é consistente e documentada

---

## RF-10 — Sistema de Notificações de Vencimento (MVP) ✅ PRIORIDADE ALTA
Funcionalidade crítica para evitar perda de prazos e juros.

### Objetivo
Lembrar o usuário de contas, faturas e compromissos antes do vencimento e no dia do vencimento.

### Tipos de notificação (MVP)
1. **Contas recorrentes** (ex.: aluguel, internet, academia)
2. **Fatura de cartão** (vencimento)
3. **Parcelas / contas avulsas** com data de vencimento
4. **Metas/aportes mensais** (opcional no MVP; recomendado v1.1)

### Canais (MVP)
- notificações **in-app** (centro de notificações / alertas no dashboard)
- notificações **push** (se app mobile)
- e-mail (opcional para MVP; recomendado v1.1)

### Regras de lembrete (configuração padrão)
Padrão recomendado (editável pelo usuário):
- **7 dias antes**
- **3 dias antes**
- **1 dia antes**
- **no dia do vencimento**
- **após vencimento** (D+1) se ainda pendente

### Configurações do usuário (MVP)
- ativar/desativar notificações
- escolher antecedência (ex.: 1, 3, 7 dias)
- escolher canal (in-app / push)
- silêncio para itens pagos automaticamente (se marcado como pago)

### Regras de negócio
- Não notificar itens já marcados como `pago`.
- Se item for pago após notificação, remover alertas futuros daquele vencimento.
- Se valor/data for alterado, reagendar notificações.
- Itens vencidos e não pagos devem aparecer no dashboard como **atrasados**.
- Agrupar notificações do mesmo dia (evitar spam), quando aplicável.

### Priorização visual de alertas
- **Crítico**: vencido / vence hoje
- **Atenção**: vence em até 3 dias
- **Informativo**: vence em até 7 dias

### UX sugerida (dashboard)
Card/área “Próximos vencimentos” mostrando:
- item
- valor
- data
- status (vence hoje / em 2 dias / atrasado)
- ação rápida: “Marcar como pago”

### Critérios de aceite
- [ ] Sistema gera notificações para contas com vencimento futuro
- [ ] Sistema gera notificações para fatura do cartão
- [ ] Sistema respeita antecedências configuradas
- [ ] Sistema não notifica itens já pagos
- [ ] Dashboard exibe itens vencendo e atrasados
- [ ] Usuário pode marcar item como pago a partir do alerta/dashboard
- [ ] Alterações de data/vencimento atualizam notificações futuras

---

## RF-11 — Metas Financeiras Simples (MVP opcional / recomendado)
O sistema deve permitir metas de economia com acompanhamento básico.

### Requisitos
- nome da meta
- valor alvo
- valor acumulado
- aporte mensal planejado (para cálculo do card diário)
- prazo (opcional)

### Critérios de aceite
- [ ] Usuário cria meta financeira
- [ ] Meta pode ter aporte mensal planejado
- [ ] Aporte mensal entra no cálculo do card “Quanto posso gastar hoje?”

---

## 8. Requisitos Não Funcionais (RNF)

## RNF-01 — Performance
- Dashboard deve carregar em tempo aceitável para uso diário.
- Cálculos do mês atual devem responder rapidamente após lançamentos.
- Estatísticas devem ser pré-agregadas quando necessário (v1+ com snapshots).

## RNF-02 — Confiabilidade dos cálculos
- Regras de cálculo (cartão, patrimônio, gasto diário) devem ser documentadas.
- Deve haver consistência entre cards e relatórios (mesmas regras de período).

## RNF-03 — Usabilidade
- Fluxo de lançamento de transações deve ser rápido.
- Informações críticas (vencimentos, “quanto posso gastar hoje?”) devem estar visíveis no dashboard.
- Alertas devem ser claros e acionáveis.

## RNF-04 — Auditoria / rastreabilidade (recomendado)
- Registrar alterações importantes (valor/data/vencimento/status pago) para facilitar diagnóstico.

## RNF-05 — Segurança (mínimo)
- Autenticação de usuário
- Proteção de dados financeiros
- Criptografia em trânsito (HTTPS)
- Boas práticas de armazenamento de credenciais

---

## 9. Modelo de Dados (conceitual simplificado)

## Entidades principais

### Usuário
- id
- nome
- e-mail
- configurações de notificação

### Conta
- id
- usuário_id
- nome
- tipo
- saldo_inicial
- ativa

### Cartão
- id
- usuário_id
- nome
- limite_total
- dia_fechamento
- dia_vencimento
- ativo

### Categoria
- id
- usuário_id (nullable para padrão global)
- nome
- tipo (`receita` | `despesa`)

### Transação
- id
- usuário_id
- tipo (`receita` | `despesa`)
- descrição
- valor
- data_competencia
- data_pagamento (nullable)
- status (`prevista` | `realizada`)
- natureza (`obrigatória` | `variável`)
- forma_pagamento
- conta_id (nullable)
- cartão_id (nullable)
- categoria_id
- recorrente_origem_id (nullable)
- parcela_grupo_id (nullable)
- parcela_numero (nullable)
- parcela_total (nullable)

### Conta Recorrente
- id
- usuário_id
- nome
- valor_padrao
- categoria_id
- periodicidade
- dia_vencimento
- ativa

### Meta Financeira
- id
- usuário_id
- nome
- valor_alvo
- valor_acumulado
- aporte_mensal_planejado
- prazo (nullable)

### Notificação / Lembrete
- id
- usuário_id
- tipo (`conta`, `fatura_cartao`, `parcela`, `meta`)
- referência_id
- data_disparo
- canal
- status (`pendente`, `enviada`, `cancelada`, `lida`)
- prioridade

---

## 10. Regras de Negócio (resumo)

### RN-01 — Status prevista x realizada
- Itens previstos entram no planejamento.
- Itens realizados entram no realizado do mês.
- Estatísticas podem mostrar previsto x realizado (v1.1).

### RN-02 — Despesa obrigatória x variável
- Obrigatória entra no cálculo de “quanto posso gastar hoje”.
- Variável não entra como compromisso futuro obrigatório.

### RN-03 — Cartão no planejamento
- Planejamento do mês considera fatura com vencimento no mês.
- Evitar dupla contagem entre compras e fatura.

### RN-04 — Notificações
- Itens pagos não devem gerar novos alertas daquele vencimento.
- Itens alterados devem ter alertas reagendados.

### RN-05 — Patrimônio simplificado
- Patrimônio líquido MVP usa ativos (contas) menos passivos (faturas/dívidas cadastradas).

---

## 11. Fluxos Principais (MVP)

## 11.1 Primeiro acesso
1. Criar conta / login
2. Configurar notificações (opt-in)
3. Cadastrar contas/carteiras
4. Cadastrar cartão(s)
5. Cadastrar contas recorrentes
6. (Opcional) Cadastrar meta(s)
7. Começar lançamentos

## 11.2 Uso diário
1. Abrir dashboard
2. Ver card “Quanto posso gastar hoje?”
3. Ver alertas de vencimento
4. Registrar gasto/receita
5. Marcar contas como pagas
6. Consultar fatura do cartão

## 11.3 Fechamento do mês (MVP simples)
1. Revisar resumo mensal
2. Revisar categorias com maior gasto
3. Ajustar recorrências/metas
4. Planejar próximo mês

---

## 12. Dashboard — Layout sugerido (MVP)

### Linha 1 (prioridade máxima)
- **Quanto posso gastar hoje?**
- Próximos vencimentos
- Saldo do mês

### Linha 2
- Receitas x Despesas (mês)
- Próxima fatura / limite do cartão
- Patrimônio líquido simplificado

### Linha 3
- Gastos por categoria (gráfico)
- Últimos lançamentos
- Alertas/itens atrasados

---

## 13. Métricas de Sucesso do Produto (MVP)

### Engajamento
- % de usuários que registram ao menos 1 transação por semana
- sessões por semana por usuário
- % de usuários que acessam dashboard diariamente

### Valor percebido
- % de usuários que visualizam o card “Quanto posso gastar hoje?”
- % de usuários que configuram notificações
- % de contas/faturas marcadas como pagas antes do vencimento

### Saúde do produto
- taxa de erro em cálculos financeiros (deve ser mínima)
- taxa de entrega de notificações
- tempo médio de carregamento do dashboard

---

## 14. Roadmap (proposto)

## MVP
- cadastro de transações, categorias, contas
- cartão de crédito (fatura + parcelas)
- contas recorrentes
- dashboard
- card “Quanto posso gastar hoje?”
- estatísticas mensais básicas
- patrimônio líquido simplificado
- notificações de vencimento (in-app + push)

## V1.1
- taxa de poupança
- variação do patrimônio no mês
- snapshot mensal para performance e histórico
- configuração avançada de notificações
- e-mail de lembrete (opcional)
- insights básicos automáticos

## V2
- evolução histórica do patrimônio (gráfico)
- reserva de emergência (em meses)
- comprometimento da renda
- orçamento por categoria
- calendário financeiro
- fechamento inteligente do mês
- multiusuário (casal/família)

---

## 15. Riscos e Atenções

- **Dupla contagem** entre compras no crédito e fatura.
- **Cálculo inconsistente** entre dashboard e relatórios.
- **Excesso de notificações** (spam) reduzindo retenção.
- **Modelagem fraca de status** (prevista/realizada) prejudicando planejamento.
- **UX confusa** se termos financeiros não forem claros.

### Mitigações
- Regras de cálculo centralizadas e documentadas.
- Testes automatizados de cenários financeiros.
- Configuração de antecedência e agrupamento de notificações.
- Textos explicativos no dashboard (“considerando contas e metas do mês”).

---

## 16. Cenários de Teste (exemplos)

## Cenário 1 — Cálculo do card diário (positivo)
- Saldo atual: R$ 2.000
- Receitas previstas restantes: R$ 1.500
- Despesas obrigatórias pendentes: R$ 2.100
- Metas (aporte mensal): R$ 300
- Fatura no mês: R$ 0 (ou já incluída na despesa, conforme regra)
- Dias restantes: 10

**Esperado**
- saldo planejável restante = R$ 1.100
- disponível hoje = R$ 110/dia

## Cenário 2 — Card diário (negativo)
- Saldo planejável restante = -R$ 450

**Esperado**
- card exibe R$ 0,00
- mensagem de alerta indicando comprometimento do planejamento

## Cenário 3 — Notificação de vencimento
- Conta recorrente vence em 3 dias
- Usuário configurou alertas para 7, 3, 1 e 0 dias

**Esperado**
- alerta de 3 dias é gerado
- se conta for marcada como paga hoje, alertas de 1 dia e no dia são cancelados

## Cenário 4 — Cartão parcelado
- Compra de R$ 600 em 3x
- Cartão com fechamento/vencimento definidos

**Esperado**
- sistema gera 3 parcelas de R$ 200
- parcelas aparecem nas faturas corretas
- próxima fatura é atualizada

---

## 17. Checklist de Implementação (MVP)

## Planejamento e domínio
- [ ] Definir regras finais de cálculo do card “Quanto posso gastar hoje?”
- [ ] Definir regra única para cartão (evitar dupla contagem)
- [ ] Definir composição oficial de patrimônio líquido simplificado
- [ ] Definir taxonomia de notificações e prioridades

## Modelagem / backend
- [ ] Criar entidades: usuário, conta, cartão, categoria, transação
- [ ] Criar entidades: conta recorrente, meta financeira, notificação
- [ ] Implementar status `prevista/realizada` em transações
- [ ] Implementar natureza `obrigatória/variável` em despesas
- [ ] Implementar geração de parcelas de cartão
- [ ] Implementar geração de ocorrências recorrentes
- [ ] Implementar serviço de cálculo do dashboard
- [ ] Implementar serviço de cálculo do card diário
- [ ] Implementar serviço de patrimônio líquido simplificado
- [ ] Implementar agendador/worker de notificações de vencimento
- [ ] Implementar reagendamento/cancelamento de notificações

## API
- [ ] Endpoints de CRUD de transações
- [ ] Endpoints de contas/categorias/cartões
- [ ] Endpoints de recorrências e metas
- [ ] Endpoint de dashboard consolidado
- [ ] Endpoint de estatísticas mensais
- [ ] Endpoint de notificações (listar, marcar como lida, ações rápidas)

## Frontend / app
- [ ] Tela de onboarding inicial (contas/cartão/notificações)
- [ ] Formulário rápido de lançamento de transações
- [ ] Dashboard com cards principais
- [ ] Card “Quanto posso gastar hoje?”
- [ ] Widget “Próximos vencimentos”
- [ ] Ação “Marcar como pago” em alertas/vencimentos
- [ ] Tela de fatura do cartão
- [ ] Tela de estatísticas do mês
- [ ] Card de patrimônio líquido simplificado
- [ ] Tela/central de notificações in-app
- [ ] Preferências de notificação (antecedência/canal)

## Qualidade
- [ ] Testes unitários de cálculo financeiro
- [ ] Testes de cenários de cartão parcelado
- [ ] Testes de recorrência e vencimentos
- [ ] Testes de agendamento/cancelamento de notificações
- [ ] Testes de regressão do dashboard
- [ ] Validação de UX dos textos explicativos

---

## 18. Decisões em Aberto (para refinamento futuro)
- Patrimônio MVP inclui ou não contas a pagar pendentes além de faturas?
- Metas entram como reserva fixa mensal obrigatória por padrão?
- Canais de notificação no MVP: in-app apenas ou in-app + push?
- Estatísticas históricas no MVP ficam restritas ao mês atual + comparação com mês anterior?

---

## 19. Resumo Executivo (1 parágrafo)
O MVP da plataforma de finanças pessoais será focado em **controle prático e planejamento**, com dashboard orientado à decisão diária (especialmente o card **“Quanto posso gastar hoje?”**), **controle de cartão**, **estatísticas mensais relevantes**, **patrimônio líquido simplificado** e um **sistema robusto de notificações de vencimento** para evitar atrasos e ajudar o usuário a manter organização financeira contínua.
