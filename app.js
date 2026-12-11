window.__demoNoExternalOpen = function(){return null};
const DEMO_FIXTURES = {"portfolio":[{"id":"demo-101","codigo":"AT101","automacao":"Triagem de pedidos de biblioteca","nomeDev":"Triagem de pedidos de biblioteca","descricao":"Exemplo fictício de triagem de pedidos de biblioteca para um ecossistema comunitário simulado.","processo":"Gestão de solicitações","macroProcesso":"Serviços à comunidade","subprocesso":"Execução de gestão de solicitações","area":"Atendimento","solucao":["Fluxo Digital"],"status":"Produção","etapa":"Estável","progresso":"Operação","complexidade":"Baixa","frequencia":"Diária","acessoNecessario":"Conta fictícia de demonstração","tipoAutomacao":"Power Automate","empresa":"Organização fictícia Aurora","qtdBots":1,"tempoExecucao":5,"volumeTransacoes":180,"duracaoTarefa":12,"versaoAtual":"1.0.0","dataCriacaoAutomacao":"2026-07-06","dataImplantacao":"2026-09-18","criadoEm":"2026-07-06T10:00:00Z","modificadoEm":"2026-12-01T14:00:00Z","responsaveisFuncionais":[{"name":"Lia Monteiro","email":"lia_monteiro@example.org","role":"Analista de serviços","area":"Atendimento"}],"coordenadores":[{"name":"Elisa Tavares","email":"elisa_tavares@example.org","role":"Coordenador(a)","area":"Atendimento"}],"gerente":[{"name":"Bia Farias","email":"bia_farias@example.org","role":"Gestor(a)","area":"Atendimento"}],"equipeTecnica":[{"name":"Ravi Almeida","email":"ravi_almeida@example.org","role":"Especialista em automação","area":"Atendimento"}],"arquiteto":[{"name":"Davi Lopes","email":"davi_lopes@example.org","role":"Arquitetura","area":"Atendimento"}],"fluxoMermaid":"flowchart LR\n  A[\"Receber solicitação\"] --> B[\"Validar campos\"]\n  B --> C{\"Dados válidos?\"}\n  C -->|Sim| D[\"Classificar prioridade\"]\n  C -->|Não| E[\"Revisão manual\"]\n  E --> B\n  D --> F[\"Registrar resultado\"]\n  F --> G[\"Notificar solicitante\"]","vm":["DEMO-VM-01"],"aplicacoes":["Caderno Nuvem"],"scoreUrl":null,"dadosWebSuraUrl":null,"linkRelacionado":null,"sharepointItemUrl":null},{"id":"demo-102","codigo":"AT102","automacao":"Validação de inscrição em eventos","nomeDev":"Validação de inscrição em eventos","descricao":"Exemplo fictício de validação de inscrição em eventos para um ecossistema comunitário simulado.","processo":"Organização de eventos","macroProcesso":"Gestão administrativa","subprocesso":"Execução de organização de eventos","area":"Eventos","solucao":["Coordenação"],"status":"Produção","etapa":"Operação assistida","progresso":"Operação","complexidade":"Média","frequencia":"Semanal","acessoNecessario":"Conta fictícia de demonstração","tipoAutomacao":"RPA","empresa":"Organização fictícia Aurora","qtdBots":1,"tempoExecucao":6,"volumeTransacoes":209,"duracaoTarefa":13,"versaoAtual":"1.1.0","dataCriacaoAutomacao":"2026-07-06","dataImplantacao":"2026-09-18","criadoEm":"2026-07-06T10:00:00Z","modificadoEm":"2026-12-02T14:00:00Z","responsaveisFuncionais":[{"name":"Caio Nobre","email":"caio_nobre@example.org","role":"Analista de serviços","area":"Eventos"}],"coordenadores":[{"name":"Ravi Almeida","email":"ravi_almeida@example.org","role":"Coordenador(a)","area":"Eventos"}],"gerente":[{"name":"Davi Lopes","email":"davi_lopes@example.org","role":"Gestor(a)","area":"Eventos"}],"equipeTecnica":[{"name":"Bia Farias","email":"bia_farias@example.org","role":"Especialista em automação","area":"Eventos"}],"arquiteto":[{"name":"Cora Ribeiro","email":"cora_ribeiro@example.org","role":"Arquitetura","area":"Eventos"}],"fluxoMermaid":"flowchart LR\n  A[\"Receber inscrição\"] --> B[\"Verificar disponibilidade\"]\n  B --> C{\"Dados válidos?\"}\n  C -->|Sim| D[\"Confirmar reserva\"]\n  C -->|Não| E[\"Revisão manual\"]\n  E --> B\n  D --> F[\"Emitir comprovante\"]\n  F --> G[\"Enviar atualização\"]","vm":["DEMO-VM-02"],"aplicacoes":["Agenda Aurora"],"scoreUrl":null,"dadosWebSuraUrl":null,"linkRelacionado":null,"sharepointItemUrl":null},{"id":"demo-103","codigo":"AT103","automacao":"Conciliação de cupons de feira","nomeDev":"Conciliação de cupons de feira","descricao":"Exemplo fictício de conciliação de cupons de feira para um ecossistema comunitário simulado.","processo":"Conciliação de valores","macroProcesso":"Experiência e aprendizado","subprocesso":"Execução de conciliação de valores","area":"Financeiro","solucao":["Conferência"],"status":"Piloto","etapa":"Testes","progresso":"Implantação","complexidade":"Alta","frequencia":"Sob demanda","acessoNecessario":"Conta fictícia de demonstração","tipoAutomacao":"Power Automate","empresa":"Organização fictícia Aurora","qtdBots":1,"tempoExecucao":7,"volumeTransacoes":238,"duracaoTarefa":14,"versaoAtual":"1.2.0","dataCriacaoAutomacao":"2026-07-06","dataImplantacao":"2026-09-18","criadoEm":"2026-07-06T10:00:00Z","modificadoEm":"2026-12-03T14:00:00Z","responsaveisFuncionais":[{"name":"Elisa Tavares","email":"elisa_tavares@example.org","role":"Analista de serviços","area":"Financeiro"}],"coordenadores":[{"name":"Bia Farias","email":"bia_farias@example.org","role":"Coordenador(a)","area":"Financeiro"}],"gerente":[{"name":"Cora Ribeiro","email":"cora_ribeiro@example.org","role":"Gestor(a)","area":"Financeiro"}],"equipeTecnica":[{"name":"Davi Lopes","email":"davi_lopes@example.org","role":"Especialista em automação","area":"Financeiro"}],"arquiteto":[{"name":"Nina Campos","email":"nina_campos@example.org","role":"Arquitetura","area":"Financeiro"}],"fluxoMermaid":"flowchart LR\n  A[\"Importar dados\"] --> B[\"Verificar consistência\"]\n  B --> C{\"Dados válidos?\"}\n  C -->|Sim| D[\"Identificar divergências\"]\n  C -->|Não| E[\"Revisão manual\"]\n  E --> B\n  D --> F[\"Consolidar resultados\"]\n  F --> G[\"Publicar relatório\"]","vm":["DEMO-VM-03"],"aplicacoes":["Caixa Criativa"],"scoreUrl":null,"dadosWebSuraUrl":null,"linkRelacionado":null,"sharepointItemUrl":null},{"id":"demo-104","codigo":"AT104","automacao":"Envio de avisos de entrega","nomeDev":"Envio de avisos de entrega","descricao":"Exemplo fictício de envio de avisos de entrega para um ecossistema comunitário simulado.","processo":"Distribuição de materiais","macroProcesso":"Serviços à comunidade","subprocesso":"Execução de distribuição de materiais","area":"Logística","solucao":["Notificações"],"status":"Produção","etapa":"Estável","progresso":"Operação","complexidade":"Baixa","frequencia":"Diária","acessoNecessario":"Conta fictícia de demonstração","tipoAutomacao":"RPA","empresa":"Organização fictícia Aurora","qtdBots":1,"tempoExecucao":8,"volumeTransacoes":267,"duracaoTarefa":15,"versaoAtual":"1.3.0","dataCriacaoAutomacao":"2026-07-06","dataImplantacao":"2026-09-18","criadoEm":"2026-07-06T10:00:00Z","modificadoEm":"2026-12-04T14:00:00Z","responsaveisFuncionais":[{"name":"Ravi Almeida","email":"ravi_almeida@example.org","role":"Analista de serviços","area":"Logística"}],"coordenadores":[{"name":"Davi Lopes","email":"davi_lopes@example.org","role":"Coordenador(a)","area":"Logística"}],"gerente":[{"name":"Nina Campos","email":"nina_campos@example.org","role":"Gestor(a)","area":"Logística"}],"equipeTecnica":[{"name":"Cora Ribeiro","email":"cora_ribeiro@example.org","role":"Especialista em automação","area":"Logística"}],"arquiteto":[{"name":"Lia Monteiro","email":"lia_monteiro@example.org","role":"Arquitetura","area":"Logística"}],"fluxoMermaid":"flowchart LR\n  A[\"Coletar pedido\"] --> B[\"Validar endereço\"]\n  B --> C{\"Dados válidos?\"}\n  C -->|Sim| D[\"Planejar rota\"]\n  C -->|Não| E[\"Revisão manual\"]\n  E --> B\n  D --> F[\"Atualizar status\"]\n  F --> G[\"Enviar aviso\"]","vm":["DEMO-VM-04"],"aplicacoes":["Rota Clara"],"scoreUrl":null,"dadosWebSuraUrl":null,"linkRelacionado":null,"sharepointItemUrl":null},{"id":"demo-105","codigo":"AT105","automacao":"Cadastro de oficinas comunitárias","nomeDev":"Cadastro de oficinas comunitárias","descricao":"Exemplo fictício de cadastro de oficinas comunitárias para um ecossistema comunitário simulado.","processo":"Administração de cursos","macroProcesso":"Gestão administrativa","subprocesso":"Execução de administração de cursos","area":"Educação","solucao":["Educação Digital"],"status":"Produção","etapa":"Operação assistida","progresso":"Operação","complexidade":"Média","frequencia":"Semanal","acessoNecessario":"Conta fictícia de demonstração","tipoAutomacao":"Power Automate","empresa":"Organização fictícia Aurora","qtdBots":1,"tempoExecucao":9,"volumeTransacoes":296,"duracaoTarefa":16,"versaoAtual":"1.4.0","dataCriacaoAutomacao":"2026-07-06","dataImplantacao":"2026-09-18","criadoEm":"2026-07-06T10:00:00Z","modificadoEm":"2026-12-05T14:00:00Z","responsaveisFuncionais":[{"name":"Bia Farias","email":"bia_farias@example.org","role":"Analista de serviços","area":"Educação"}],"coordenadores":[{"name":"Cora Ribeiro","email":"cora_ribeiro@example.org","role":"Coordenador(a)","area":"Educação"}],"gerente":[{"name":"Lia Monteiro","email":"lia_monteiro@example.org","role":"Gestor(a)","area":"Educação"}],"equipeTecnica":[{"name":"Nina Campos","email":"nina_campos@example.org","role":"Especialista em automação","area":"Educação"}],"arquiteto":[{"name":"Caio Nobre","email":"caio_nobre@example.org","role":"Arquitetura","area":"Educação"}],"fluxoMermaid":"flowchart LR\n  A[\"Receber solicitação\"] --> B[\"Validar campos\"]\n  B --> C{\"Dados válidos?\"}\n  C -->|Sim| D[\"Classificar prioridade\"]\n  C -->|Não| E[\"Revisão manual\"]\n  E --> B\n  D --> F[\"Registrar resultado\"]\n  F --> G[\"Notificar solicitante\"]","vm":["DEMO-VM-05"],"aplicacoes":["Escola Lume"],"scoreUrl":null,"dadosWebSuraUrl":null,"linkRelacionado":null,"sharepointItemUrl":null},{"id":"demo-106","codigo":"AT106","automacao":"Atualização de inventário cultural","nomeDev":"Atualização de inventário cultural","descricao":"Exemplo fictício de atualização de inventário cultural para um ecossistema comunitário simulado.","processo":"Inventário de bens","macroProcesso":"Experiência e aprendizado","subprocesso":"Execução de inventário de bens","area":"Patrimônio","solucao":["Gestão de Ativos"],"status":"Manutenção","etapa":"Testes","progresso":"Evolução","complexidade":"Alta","frequencia":"Sob demanda","acessoNecessario":"Conta fictícia de demonstração","tipoAutomacao":"RPA","empresa":"Organização fictícia Aurora","qtdBots":1,"tempoExecucao":10,"volumeTransacoes":325,"duracaoTarefa":17,"versaoAtual":"1.5.0","dataCriacaoAutomacao":"2026-07-06","dataImplantacao":"2026-09-18","criadoEm":"2026-07-06T10:00:00Z","modificadoEm":"2026-12-06T14:00:00Z","responsaveisFuncionais":[{"name":"Davi Lopes","email":"davi_lopes@example.org","role":"Analista de serviços","area":"Patrimônio"}],"coordenadores":[{"name":"Nina Campos","email":"nina_campos@example.org","role":"Coordenador(a)","area":"Patrimônio"}],"gerente":[{"name":"Caio Nobre","email":"caio_nobre@example.org","role":"Gestor(a)","area":"Patrimônio"}],"equipeTecnica":[{"name":"Lia Monteiro","email":"lia_monteiro@example.org","role":"Especialista em automação","area":"Patrimônio"}],"arquiteto":[{"name":"Elisa Tavares","email":"elisa_tavares@example.org","role":"Arquitetura","area":"Patrimônio"}],"fluxoMermaid":"flowchart LR\n  A[\"Receber inscrição\"] --> B[\"Verificar disponibilidade\"]\n  B --> C{\"Dados válidos?\"}\n  C -->|Sim| D[\"Confirmar reserva\"]\n  C -->|Não| E[\"Revisão manual\"]\n  E --> B\n  D --> F[\"Emitir comprovante\"]\n  F --> G[\"Enviar atualização\"]","vm":["DEMO-VM-01"],"aplicacoes":["Ativo Jardim"],"scoreUrl":null,"dadosWebSuraUrl":null,"linkRelacionado":null,"sharepointItemUrl":null},{"id":"demo-107","codigo":"AT107","automacao":"Conferência de reembolsos fictícios","nomeDev":"Conferência de reembolsos fictícios","descricao":"Exemplo fictício de conferência de reembolsos fictícios para um ecossistema comunitário simulado.","processo":"Prestação de contas","macroProcesso":"Serviços à comunidade","subprocesso":"Execução de prestação de contas","area":"Financeiro","solucao":["Conferência"],"status":"Produção","etapa":"Estável","progresso":"Operação","complexidade":"Baixa","frequencia":"Diária","acessoNecessario":"Conta fictícia de demonstração","tipoAutomacao":"Power Automate","empresa":"Organização fictícia Aurora","qtdBots":1,"tempoExecucao":11,"volumeTransacoes":354,"duracaoTarefa":18,"versaoAtual":"1.6.0","dataCriacaoAutomacao":"2026-07-06","dataImplantacao":"2026-09-18","criadoEm":"2026-07-06T10:00:00Z","modificadoEm":"2026-12-07T14:00:00Z","responsaveisFuncionais":[{"name":"Cora Ribeiro","email":"cora_ribeiro@example.org","role":"Analista de serviços","area":"Financeiro"}],"coordenadores":[{"name":"Lia Monteiro","email":"lia_monteiro@example.org","role":"Coordenador(a)","area":"Financeiro"}],"gerente":[{"name":"Elisa Tavares","email":"elisa_tavares@example.org","role":"Gestor(a)","area":"Financeiro"}],"equipeTecnica":[{"name":"Caio Nobre","email":"caio_nobre@example.org","role":"Especialista em automação","area":"Financeiro"}],"arquiteto":[{"name":"Ravi Almeida","email":"ravi_almeida@example.org","role":"Arquitetura","area":"Financeiro"}],"fluxoMermaid":"flowchart LR\n  A[\"Importar dados\"] --> B[\"Verificar consistência\"]\n  B --> C{\"Dados válidos?\"}\n  C -->|Sim| D[\"Identificar divergências\"]\n  C -->|Não| E[\"Revisão manual\"]\n  E --> B\n  D --> F[\"Consolidar resultados\"]\n  F --> G[\"Publicar relatório\"]","vm":["DEMO-VM-02"],"aplicacoes":["Caixa Criativa"],"scoreUrl":null,"dadosWebSuraUrl":null,"linkRelacionado":null,"sharepointItemUrl":null},{"id":"demo-108","codigo":"AT108","automacao":"Distribuição de relatórios de pesquisa","nomeDev":"Distribuição de relatórios de pesquisa","descricao":"Exemplo fictício de distribuição de relatórios de pesquisa para um ecossistema comunitário simulado.","processo":"Publicação de análises","macroProcesso":"Gestão administrativa","subprocesso":"Execução de publicação de análises","area":"Dados","solucao":["Análise de Dados"],"status":"Piloto","etapa":"Operação assistida","progresso":"Validação","complexidade":"Média","frequencia":"Semanal","acessoNecessario":"Conta fictícia de demonstração","tipoAutomacao":"RPA","empresa":"Organização fictícia Aurora","qtdBots":1,"tempoExecucao":5,"volumeTransacoes":383,"duracaoTarefa":19,"versaoAtual":"1.0.0","dataCriacaoAutomacao":"2026-07-06","dataImplantacao":"2026-09-18","criadoEm":"2026-07-06T10:00:00Z","modificadoEm":"2026-12-08T14:00:00Z","responsaveisFuncionais":[{"name":"Nina Campos","email":"nina_campos@example.org","role":"Analista de serviços","area":"Dados"}],"coordenadores":[{"name":"Caio Nobre","email":"caio_nobre@example.org","role":"Coordenador(a)","area":"Dados"}],"gerente":[{"name":"Ravi Almeida","email":"ravi_almeida@example.org","role":"Gestor(a)","area":"Dados"}],"equipeTecnica":[{"name":"Elisa Tavares","email":"elisa_tavares@example.org","role":"Especialista em automação","area":"Dados"}],"arquiteto":[{"name":"Bia Farias","email":"bia_farias@example.org","role":"Arquitetura","area":"Dados"}],"fluxoMermaid":"flowchart LR\n  A[\"Coletar pedido\"] --> B[\"Validar endereço\"]\n  B --> C{\"Dados válidos?\"}\n  C -->|Sim| D[\"Planejar rota\"]\n  C -->|Não| E[\"Revisão manual\"]\n  E --> B\n  D --> F[\"Atualizar status\"]\n  F --> G[\"Enviar aviso\"]","vm":["DEMO-VM-03"],"aplicacoes":["Painel Prisma"],"scoreUrl":null,"dadosWebSuraUrl":null,"linkRelacionado":null,"sharepointItemUrl":null},{"id":"demo-109","codigo":"AT109","automacao":"Auditoria de reservas de salas","nomeDev":"Auditoria de reservas de salas","descricao":"Exemplo fictício de auditoria de reservas de salas para um ecossistema comunitário simulado.","processo":"Reservas de espaços","macroProcesso":"Experiência e aprendizado","subprocesso":"Execução de reservas de espaços","area":"Operações","solucao":["Coordenação"],"status":"Produção","etapa":"Testes","progresso":"Operação","complexidade":"Alta","frequencia":"Sob demanda","acessoNecessario":"Conta fictícia de demonstração","tipoAutomacao":"Power Automate","empresa":"Organização fictícia Aurora","qtdBots":1,"tempoExecucao":6,"volumeTransacoes":412,"duracaoTarefa":20,"versaoAtual":"1.1.0","dataCriacaoAutomacao":"2026-07-06","dataImplantacao":"2026-09-18","criadoEm":"2026-07-06T10:00:00Z","modificadoEm":"2026-12-09T14:00:00Z","responsaveisFuncionais":[{"name":"Lia Monteiro","email":"lia_monteiro@example.org","role":"Analista de serviços","area":"Operações"}],"coordenadores":[{"name":"Elisa Tavares","email":"elisa_tavares@example.org","role":"Coordenador(a)","area":"Operações"}],"gerente":[{"name":"Bia Farias","email":"bia_farias@example.org","role":"Gestor(a)","area":"Operações"}],"equipeTecnica":[{"name":"Ravi Almeida","email":"ravi_almeida@example.org","role":"Especialista em automação","area":"Operações"}],"arquiteto":[{"name":"Davi Lopes","email":"davi_lopes@example.org","role":"Arquitetura","area":"Operações"}],"fluxoMermaid":"flowchart LR\n  A[\"Receber solicitação\"] --> B[\"Validar campos\"]\n  B --> C{\"Dados válidos?\"}\n  C -->|Sim| D[\"Classificar prioridade\"]\n  C -->|Não| E[\"Revisão manual\"]\n  E --> B\n  D --> F[\"Registrar resultado\"]\n  F --> G[\"Notificar solicitante\"]","vm":["DEMO-VM-04"],"aplicacoes":["Agenda Aurora"],"scoreUrl":null,"dadosWebSuraUrl":null,"linkRelacionado":null,"sharepointItemUrl":null},{"id":"demo-110","codigo":"AT110","automacao":"Importação de formulários de voluntários","nomeDev":"Importação de formulários de voluntários","descricao":"Exemplo fictício de importação de formulários de voluntários para um ecossistema comunitário simulado.","processo":"Adesão de voluntariado","macroProcesso":"Serviços à comunidade","subprocesso":"Execução de adesão de voluntariado","area":"Pessoas","solucao":["Cadastro"],"status":"Produção","etapa":"Estável","progresso":"Operação","complexidade":"Baixa","frequencia":"Diária","acessoNecessario":"Conta fictícia de demonstração","tipoAutomacao":"RPA","empresa":"Organização fictícia Aurora","qtdBots":1,"tempoExecucao":7,"volumeTransacoes":441,"duracaoTarefa":12,"versaoAtual":"1.2.0","dataCriacaoAutomacao":"2026-07-06","dataImplantacao":"2026-09-18","criadoEm":"2026-07-06T10:00:00Z","modificadoEm":"2026-12-10T14:00:00Z","responsaveisFuncionais":[{"name":"Caio Nobre","email":"caio_nobre@example.org","role":"Analista de serviços","area":"Pessoas"}],"coordenadores":[{"name":"Ravi Almeida","email":"ravi_almeida@example.org","role":"Coordenador(a)","area":"Pessoas"}],"gerente":[{"name":"Davi Lopes","email":"davi_lopes@example.org","role":"Gestor(a)","area":"Pessoas"}],"equipeTecnica":[{"name":"Bia Farias","email":"bia_farias@example.org","role":"Especialista em automação","area":"Pessoas"}],"arquiteto":[{"name":"Cora Ribeiro","email":"cora_ribeiro@example.org","role":"Arquitetura","area":"Pessoas"}],"fluxoMermaid":"flowchart LR\n  A[\"Receber inscrição\"] --> B[\"Verificar disponibilidade\"]\n  B --> C{\"Dados válidos?\"}\n  C -->|Sim| D[\"Confirmar reserva\"]\n  C -->|Não| E[\"Revisão manual\"]\n  E --> B\n  D --> F[\"Emitir comprovante\"]\n  F --> G[\"Enviar atualização\"]","vm":["DEMO-VM-05"],"aplicacoes":["Portal Vento"],"scoreUrl":null,"dadosWebSuraUrl":null,"linkRelacionado":null,"sharepointItemUrl":null},{"id":"demo-111","codigo":"AT111","automacao":"Geração de certificados de cursos","nomeDev":"Geração de certificados de cursos","descricao":"Exemplo fictício de geração de certificados de cursos para um ecossistema comunitário simulado.","processo":"Certificação de participação","macroProcesso":"Gestão administrativa","subprocesso":"Execução de certificação de participação","area":"Educação","solucao":["Educação Digital"],"status":"Piloto","etapa":"Operação assistida","progresso":"Implantação","complexidade":"Média","frequencia":"Semanal","acessoNecessario":"Conta fictícia de demonstração","tipoAutomacao":"Power Automate","empresa":"Organização fictícia Aurora","qtdBots":1,"tempoExecucao":8,"volumeTransacoes":470,"duracaoTarefa":13,"versaoAtual":"1.3.0","dataCriacaoAutomacao":"2026-07-06","dataImplantacao":"2026-09-18","criadoEm":"2026-07-06T10:00:00Z","modificadoEm":"2026-12-01T14:00:00Z","responsaveisFuncionais":[{"name":"Elisa Tavares","email":"elisa_tavares@example.org","role":"Analista de serviços","area":"Educação"}],"coordenadores":[{"name":"Bia Farias","email":"bia_farias@example.org","role":"Coordenador(a)","area":"Educação"}],"gerente":[{"name":"Cora Ribeiro","email":"cora_ribeiro@example.org","role":"Gestor(a)","area":"Educação"}],"equipeTecnica":[{"name":"Davi Lopes","email":"davi_lopes@example.org","role":"Especialista em automação","area":"Educação"}],"arquiteto":[{"name":"Nina Campos","email":"nina_campos@example.org","role":"Arquitetura","area":"Educação"}],"fluxoMermaid":"flowchart LR\n  A[\"Importar dados\"] --> B[\"Verificar consistência\"]\n  B --> C{\"Dados válidos?\"}\n  C -->|Sim| D[\"Identificar divergências\"]\n  C -->|Não| E[\"Revisão manual\"]\n  E --> B\n  D --> F[\"Consolidar resultados\"]\n  F --> G[\"Publicar relatório\"]","vm":["DEMO-VM-01"],"aplicacoes":["Escola Lume"],"scoreUrl":null,"dadosWebSuraUrl":null,"linkRelacionado":null,"sharepointItemUrl":null},{"id":"demo-112","codigo":"AT112","automacao":"Controle de estoque de materiais","nomeDev":"Controle de estoque de materiais","descricao":"Exemplo fictício de controle de estoque de materiais para um ecossistema comunitário simulado.","processo":"Movimentação de estoque","macroProcesso":"Experiência e aprendizado","subprocesso":"Execução de movimentação de estoque","area":"Logística","solucao":["Gestão de Ativos"],"status":"Produção","etapa":"Testes","progresso":"Operação","complexidade":"Alta","frequencia":"Sob demanda","acessoNecessario":"Conta fictícia de demonstração","tipoAutomacao":"RPA","empresa":"Organização fictícia Aurora","qtdBots":1,"tempoExecucao":9,"volumeTransacoes":499,"duracaoTarefa":14,"versaoAtual":"1.4.0","dataCriacaoAutomacao":"2026-07-06","dataImplantacao":"2026-09-18","criadoEm":"2026-07-06T10:00:00Z","modificadoEm":"2026-12-02T14:00:00Z","responsaveisFuncionais":[{"name":"Ravi Almeida","email":"ravi_almeida@example.org","role":"Analista de serviços","area":"Logística"}],"coordenadores":[{"name":"Davi Lopes","email":"davi_lopes@example.org","role":"Coordenador(a)","area":"Logística"}],"gerente":[{"name":"Nina Campos","email":"nina_campos@example.org","role":"Gestor(a)","area":"Logística"}],"equipeTecnica":[{"name":"Cora Ribeiro","email":"cora_ribeiro@example.org","role":"Especialista em automação","area":"Logística"}],"arquiteto":[{"name":"Lia Monteiro","email":"lia_monteiro@example.org","role":"Arquitetura","area":"Logística"}],"fluxoMermaid":"flowchart LR\n  A[\"Coletar pedido\"] --> B[\"Validar endereço\"]\n  B --> C{\"Dados válidos?\"}\n  C -->|Sim| D[\"Planejar rota\"]\n  C -->|Não| E[\"Revisão manual\"]\n  E --> B\n  D --> F[\"Atualizar status\"]\n  F --> G[\"Enviar aviso\"]","vm":["DEMO-VM-02"],"aplicacoes":["Ativo Jardim"],"scoreUrl":null,"dadosWebSuraUrl":null,"linkRelacionado":null,"sharepointItemUrl":null},{"id":"demo-113","codigo":"AT113","automacao":"Classificação de dúvidas de participantes","nomeDev":"Classificação de dúvidas de participantes","descricao":"Exemplo fictício de classificação de dúvidas de participantes para um ecossistema comunitário simulado.","processo":"Atendimento a dúvidas","macroProcesso":"Serviços à comunidade","subprocesso":"Execução de atendimento a dúvidas","area":"Atendimento","solucao":["Assistência IA"],"status":"Produção","etapa":"Estável","progresso":"Operação","complexidade":"Baixa","frequencia":"Diária","acessoNecessario":"Conta fictícia de demonstração","tipoAutomacao":"IA","empresa":"Organização fictícia Aurora","qtdBots":0,"tempoExecucao":10,"volumeTransacoes":528,"duracaoTarefa":15,"versaoAtual":"1.5.0","dataCriacaoAutomacao":"2026-07-06","dataImplantacao":"2026-09-18","criadoEm":"2026-07-06T10:00:00Z","modificadoEm":"2026-12-03T14:00:00Z","responsaveisFuncionais":[{"name":"Bia Farias","email":"bia_farias@example.org","role":"Analista de serviços","area":"Atendimento"}],"coordenadores":[{"name":"Cora Ribeiro","email":"cora_ribeiro@example.org","role":"Coordenador(a)","area":"Atendimento"}],"gerente":[{"name":"Lia Monteiro","email":"lia_monteiro@example.org","role":"Gestor(a)","area":"Atendimento"}],"equipeTecnica":[{"name":"Nina Campos","email":"nina_campos@example.org","role":"Especialista em automação","area":"Atendimento"}],"arquiteto":[{"name":"Caio Nobre","email":"caio_nobre@example.org","role":"Arquitetura","area":"Atendimento"}],"fluxoMermaid":"flowchart LR\n  A[\"Receber solicitação\"] --> B[\"Validar campos\"]\n  B --> C{\"Dados válidos?\"}\n  C -->|Sim| D[\"Classificar prioridade\"]\n  C -->|Não| E[\"Revisão manual\"]\n  E --> B\n  D --> F[\"Registrar resultado\"]\n  F --> G[\"Notificar solicitante\"]","vm":[],"aplicacoes":["Portal Vento"],"scoreUrl":null,"dadosWebSuraUrl":null,"linkRelacionado":null,"sharepointItemUrl":null},{"id":"demo-114","codigo":"AT114","automacao":"Assistente de agenda de atividades","nomeDev":"Assistente de agenda de atividades","descricao":"Exemplo fictício de assistente de agenda de atividades para um ecossistema comunitário simulado.","processo":"Planejamento de atividades","macroProcesso":"Gestão administrativa","subprocesso":"Execução de planejamento de atividades","area":"Eventos","solucao":["Assistência IA"],"status":"Manutenção","etapa":"Operação assistida","progresso":"Evolução","complexidade":"Média","frequencia":"Semanal","acessoNecessario":"Conta fictícia de demonstração","tipoAutomacao":"IA","empresa":"Organização fictícia Aurora","qtdBots":0,"tempoExecucao":11,"volumeTransacoes":557,"duracaoTarefa":16,"versaoAtual":"1.6.0","dataCriacaoAutomacao":"2026-07-06","dataImplantacao":"2026-09-18","criadoEm":"2026-07-06T10:00:00Z","modificadoEm":"2026-12-04T14:00:00Z","responsaveisFuncionais":[{"name":"Davi Lopes","email":"davi_lopes@example.org","role":"Analista de serviços","area":"Eventos"}],"coordenadores":[{"name":"Nina Campos","email":"nina_campos@example.org","role":"Coordenador(a)","area":"Eventos"}],"gerente":[{"name":"Caio Nobre","email":"caio_nobre@example.org","role":"Gestor(a)","area":"Eventos"}],"equipeTecnica":[{"name":"Lia Monteiro","email":"lia_monteiro@example.org","role":"Especialista em automação","area":"Eventos"}],"arquiteto":[{"name":"Elisa Tavares","email":"elisa_tavares@example.org","role":"Arquitetura","area":"Eventos"}],"fluxoMermaid":"flowchart LR\n  A[\"Receber inscrição\"] --> B[\"Verificar disponibilidade\"]\n  B --> C{\"Dados válidos?\"}\n  C -->|Sim| D[\"Confirmar reserva\"]\n  C -->|Não| E[\"Revisão manual\"]\n  E --> B\n  D --> F[\"Emitir comprovante\"]\n  F --> G[\"Enviar atualização\"]","vm":[],"aplicacoes":["Agenda Aurora"],"scoreUrl":null,"dadosWebSuraUrl":null,"linkRelacionado":null,"sharepointItemUrl":null},{"id":"demo-115","codigo":"AT115","automacao":"Resumo de avaliações de oficinas","nomeDev":"Resumo de avaliações de oficinas","descricao":"Exemplo fictício de resumo de avaliações de oficinas para um ecossistema comunitário simulado.","processo":"Avaliação de experiência","macroProcesso":"Experiência e aprendizado","subprocesso":"Execução de avaliação de experiência","area":"Educação","solucao":["Assistência IA"],"status":"Produção","etapa":"Testes","progresso":"Operação","complexidade":"Alta","frequencia":"Sob demanda","acessoNecessario":"Conta fictícia de demonstração","tipoAutomacao":"IA","empresa":"Organização fictícia Aurora","qtdBots":0,"tempoExecucao":5,"volumeTransacoes":586,"duracaoTarefa":17,"versaoAtual":"1.0.0","dataCriacaoAutomacao":"2026-07-06","dataImplantacao":"2026-09-18","criadoEm":"2026-07-06T10:00:00Z","modificadoEm":"2026-12-05T14:00:00Z","responsaveisFuncionais":[{"name":"Cora Ribeiro","email":"cora_ribeiro@example.org","role":"Analista de serviços","area":"Educação"}],"coordenadores":[{"name":"Lia Monteiro","email":"lia_monteiro@example.org","role":"Coordenador(a)","area":"Educação"}],"gerente":[{"name":"Elisa Tavares","email":"elisa_tavares@example.org","role":"Gestor(a)","area":"Educação"}],"equipeTecnica":[{"name":"Caio Nobre","email":"caio_nobre@example.org","role":"Especialista em automação","area":"Educação"}],"arquiteto":[{"name":"Ravi Almeida","email":"ravi_almeida@example.org","role":"Arquitetura","area":"Educação"}],"fluxoMermaid":"flowchart LR\n  A[\"Importar dados\"] --> B[\"Verificar consistência\"]\n  B --> C{\"Dados válidos?\"}\n  C -->|Sim| D[\"Identificar divergências\"]\n  C -->|Não| E[\"Revisão manual\"]\n  E --> B\n  D --> F[\"Consolidar resultados\"]\n  F --> G[\"Publicar relatório\"]","vm":[],"aplicacoes":["Escola Lume"],"scoreUrl":null,"dadosWebSuraUrl":null,"linkRelacionado":null,"sharepointItemUrl":null},{"id":"demo-116","codigo":"AT116","automacao":"Pesquisa inteligente de documentos","nomeDev":"Pesquisa inteligente de documentos","descricao":"Exemplo fictício de pesquisa inteligente de documentos para um ecossistema comunitário simulado.","processo":"Consulta a documentos","macroProcesso":"Serviços à comunidade","subprocesso":"Execução de consulta a documentos","area":"Dados","solucao":["Assistência IA"],"status":"Piloto","etapa":"Estável","progresso":"Validação","complexidade":"Baixa","frequencia":"Diária","acessoNecessario":"Conta fictícia de demonstração","tipoAutomacao":"IA","empresa":"Organização fictícia Aurora","qtdBots":0,"tempoExecucao":6,"volumeTransacoes":615,"duracaoTarefa":18,"versaoAtual":"1.1.0","dataCriacaoAutomacao":"2026-07-06","dataImplantacao":"2026-09-18","criadoEm":"2026-07-06T10:00:00Z","modificadoEm":"2026-12-06T14:00:00Z","responsaveisFuncionais":[{"name":"Nina Campos","email":"nina_campos@example.org","role":"Analista de serviços","area":"Dados"}],"coordenadores":[{"name":"Caio Nobre","email":"caio_nobre@example.org","role":"Coordenador(a)","area":"Dados"}],"gerente":[{"name":"Ravi Almeida","email":"ravi_almeida@example.org","role":"Gestor(a)","area":"Dados"}],"equipeTecnica":[{"name":"Elisa Tavares","email":"elisa_tavares@example.org","role":"Especialista em automação","area":"Dados"}],"arquiteto":[{"name":"Bia Farias","email":"bia_farias@example.org","role":"Arquitetura","area":"Dados"}],"fluxoMermaid":"flowchart LR\n  A[\"Coletar pedido\"] --> B[\"Validar endereço\"]\n  B --> C{\"Dados válidos?\"}\n  C -->|Sim| D[\"Planejar rota\"]\n  C -->|Não| E[\"Revisão manual\"]\n  E --> B\n  D --> F[\"Atualizar status\"]\n  F --> G[\"Enviar aviso\"]","vm":[],"aplicacoes":["Painel Prisma"],"scoreUrl":null,"dadosWebSuraUrl":null,"linkRelacionado":null,"sharepointItemUrl":null}],"applications":[{"IdAplicacao":"APP-001","Nome":"Agenda Aurora","Descricao":"Aplicação simulada Agenda Aurora, sem conexão com sistemas externos.","Status":"Ativa","LiderTI":"Lia Monteiro","LiderNegocio":"Caio Nobre","Macroprocesso":"Serviços à comunidade","ProcessoNegocio":"Gestão de solicitações","TipoAplicacao":"Web","TipoImplantacao":"Nuvem fictícia","Fabricante":"Laboratório Aurora","ProvedorSuporte":"Equipe demonstrativa"},{"IdAplicacao":"APP-002","Nome":"Ativo Jardim","Descricao":"Aplicação simulada Ativo Jardim, sem conexão com sistemas externos.","Status":"Ativa","LiderTI":"Caio Nobre","LiderNegocio":"Elisa Tavares","Macroprocesso":"Serviços à comunidade","ProcessoNegocio":"Organização de eventos","TipoAplicacao":"Web","TipoImplantacao":"Nuvem fictícia","Fabricante":"Laboratório Aurora","ProvedorSuporte":"Equipe demonstrativa"},{"IdAplicacao":"APP-003","Nome":"Caderno Nuvem","Descricao":"Aplicação simulada Caderno Nuvem, sem conexão com sistemas externos.","Status":"Ativa","LiderTI":"Elisa Tavares","LiderNegocio":"Ravi Almeida","Macroprocesso":"Serviços à comunidade","ProcessoNegocio":"Conciliação de valores","TipoAplicacao":"Web","TipoImplantacao":"Nuvem fictícia","Fabricante":"Laboratório Aurora","ProvedorSuporte":"Equipe demonstrativa"},{"IdAplicacao":"APP-004","Nome":"Caixa Criativa","Descricao":"Aplicação simulada Caixa Criativa, sem conexão com sistemas externos.","Status":"Ativa","LiderTI":"Ravi Almeida","LiderNegocio":"Bia Farias","Macroprocesso":"Serviços à comunidade","ProcessoNegocio":"Distribuição de materiais","TipoAplicacao":"Web","TipoImplantacao":"Nuvem fictícia","Fabricante":"Laboratório Aurora","ProvedorSuporte":"Equipe demonstrativa"},{"IdAplicacao":"APP-005","Nome":"Escola Lume","Descricao":"Aplicação simulada Escola Lume, sem conexão com sistemas externos.","Status":"Ativa","LiderTI":"Bia Farias","LiderNegocio":"Davi Lopes","Macroprocesso":"Serviços à comunidade","ProcessoNegocio":"Administração de cursos","TipoAplicacao":"Web","TipoImplantacao":"Nuvem fictícia","Fabricante":"Laboratório Aurora","ProvedorSuporte":"Equipe demonstrativa"},{"IdAplicacao":"APP-006","Nome":"Painel Prisma","Descricao":"Aplicação simulada Painel Prisma, sem conexão com sistemas externos.","Status":"Ativa","LiderTI":"Davi Lopes","LiderNegocio":"Cora Ribeiro","Macroprocesso":"Serviços à comunidade","ProcessoNegocio":"Inventário de bens","TipoAplicacao":"Web","TipoImplantacao":"Nuvem fictícia","Fabricante":"Laboratório Aurora","ProvedorSuporte":"Equipe demonstrativa"},{"IdAplicacao":"APP-007","Nome":"Portal Vento","Descricao":"Aplicação simulada Portal Vento, sem conexão com sistemas externos.","Status":"Ativa","LiderTI":"Cora Ribeiro","LiderNegocio":"Nina Campos","Macroprocesso":"Serviços à comunidade","ProcessoNegocio":"Prestação de contas","TipoAplicacao":"Web","TipoImplantacao":"Nuvem fictícia","Fabricante":"Laboratório Aurora","ProvedorSuporte":"Equipe demonstrativa"},{"IdAplicacao":"APP-008","Nome":"Rota Clara","Descricao":"Aplicação simulada Rota Clara, sem conexão com sistemas externos.","Status":"Ativa","LiderTI":"Nina Campos","LiderNegocio":"Lia Monteiro","Macroprocesso":"Serviços à comunidade","ProcessoNegocio":"Publicação de análises","TipoAplicacao":"Web","TipoImplantacao":"Nuvem fictícia","Fabricante":"Laboratório Aurora","ProvedorSuporte":"Equipe demonstrativa"}],"processes":[{"id":"1","idMacroprocesso":"MP-01","macroprocesso":"Serviços à comunidade","liderMacroprocesso":"Elisa Tavares","idProcesso":"P-001","processo":"Gestão de solicitações","liderProcesso":"Lia Monteiro","idSubprocesso":"SP-001","subprocesso":"Execução de gestão de solicitações","liderSubprocesso":"Caio Nobre","ultimaAtualizacao":"2026-12-08T10:00:00Z","link":""},{"id":"2","idMacroprocesso":"MP-02","macroprocesso":"Gestão administrativa","liderMacroprocesso":"Ravi Almeida","idProcesso":"P-002","processo":"Organização de eventos","liderProcesso":"Caio Nobre","idSubprocesso":"SP-002","subprocesso":"Execução de organização de eventos","liderSubprocesso":"Elisa Tavares","ultimaAtualizacao":"2026-12-08T10:00:00Z","link":""},{"id":"3","idMacroprocesso":"MP-03","macroprocesso":"Experiência e aprendizado","liderMacroprocesso":"Bia Farias","idProcesso":"P-003","processo":"Conciliação de valores","liderProcesso":"Elisa Tavares","idSubprocesso":"SP-003","subprocesso":"Execução de conciliação de valores","liderSubprocesso":"Ravi Almeida","ultimaAtualizacao":"2026-12-08T10:00:00Z","link":""},{"id":"4","idMacroprocesso":"MP-01","macroprocesso":"Serviços à comunidade","liderMacroprocesso":"Davi Lopes","idProcesso":"P-004","processo":"Distribuição de materiais","liderProcesso":"Ravi Almeida","idSubprocesso":"SP-004","subprocesso":"Execução de distribuição de materiais","liderSubprocesso":"Bia Farias","ultimaAtualizacao":"2026-12-08T10:00:00Z","link":""},{"id":"5","idMacroprocesso":"MP-02","macroprocesso":"Gestão administrativa","liderMacroprocesso":"Cora Ribeiro","idProcesso":"P-005","processo":"Administração de cursos","liderProcesso":"Bia Farias","idSubprocesso":"SP-005","subprocesso":"Execução de administração de cursos","liderSubprocesso":"Davi Lopes","ultimaAtualizacao":"2026-12-08T10:00:00Z","link":""},{"id":"6","idMacroprocesso":"MP-03","macroprocesso":"Experiência e aprendizado","liderMacroprocesso":"Nina Campos","idProcesso":"P-006","processo":"Inventário de bens","liderProcesso":"Davi Lopes","idSubprocesso":"SP-006","subprocesso":"Execução de inventário de bens","liderSubprocesso":"Cora Ribeiro","ultimaAtualizacao":"2026-12-08T10:00:00Z","link":""},{"id":"7","idMacroprocesso":"MP-01","macroprocesso":"Serviços à comunidade","liderMacroprocesso":"Lia Monteiro","idProcesso":"P-007","processo":"Prestação de contas","liderProcesso":"Cora Ribeiro","idSubprocesso":"SP-007","subprocesso":"Execução de prestação de contas","liderSubprocesso":"Nina Campos","ultimaAtualizacao":"2026-12-08T10:00:00Z","link":""},{"id":"8","idMacroprocesso":"MP-02","macroprocesso":"Gestão administrativa","liderMacroprocesso":"Caio Nobre","idProcesso":"P-008","processo":"Publicação de análises","liderProcesso":"Nina Campos","idSubprocesso":"SP-008","subprocesso":"Execução de publicação de análises","liderSubprocesso":"Lia Monteiro","ultimaAtualizacao":"2026-12-08T10:00:00Z","link":""},{"id":"9","idMacroprocesso":"MP-03","macroprocesso":"Experiência e aprendizado","liderMacroprocesso":"Elisa Tavares","idProcesso":"P-009","processo":"Reservas de espaços","liderProcesso":"Lia Monteiro","idSubprocesso":"SP-009","subprocesso":"Execução de reservas de espaços","liderSubprocesso":"Caio Nobre","ultimaAtualizacao":"2026-12-08T10:00:00Z","link":""},{"id":"10","idMacroprocesso":"MP-01","macroprocesso":"Serviços à comunidade","liderMacroprocesso":"Ravi Almeida","idProcesso":"P-010","processo":"Adesão de voluntariado","liderProcesso":"Caio Nobre","idSubprocesso":"SP-010","subprocesso":"Execução de adesão de voluntariado","liderSubprocesso":"Elisa Tavares","ultimaAtualizacao":"2026-12-08T10:00:00Z","link":""},{"id":"11","idMacroprocesso":"MP-02","macroprocesso":"Gestão administrativa","liderMacroprocesso":"Bia Farias","idProcesso":"P-011","processo":"Certificação de participação","liderProcesso":"Elisa Tavares","idSubprocesso":"SP-011","subprocesso":"Execução de certificação de participação","liderSubprocesso":"Ravi Almeida","ultimaAtualizacao":"2026-12-08T10:00:00Z","link":""},{"id":"12","idMacroprocesso":"MP-03","macroprocesso":"Experiência e aprendizado","liderMacroprocesso":"Davi Lopes","idProcesso":"P-012","processo":"Movimentação de estoque","liderProcesso":"Ravi Almeida","idSubprocesso":"SP-012","subprocesso":"Execução de movimentação de estoque","liderSubprocesso":"Bia Farias","ultimaAtualizacao":"2026-12-08T10:00:00Z","link":""},{"id":"13","idMacroprocesso":"MP-01","macroprocesso":"Serviços à comunidade","liderMacroprocesso":"Cora Ribeiro","idProcesso":"P-013","processo":"Atendimento a dúvidas","liderProcesso":"Bia Farias","idSubprocesso":"SP-013","subprocesso":"Execução de atendimento a dúvidas","liderSubprocesso":"Davi Lopes","ultimaAtualizacao":"2026-12-08T10:00:00Z","link":""},{"id":"14","idMacroprocesso":"MP-02","macroprocesso":"Gestão administrativa","liderMacroprocesso":"Nina Campos","idProcesso":"P-014","processo":"Planejamento de atividades","liderProcesso":"Davi Lopes","idSubprocesso":"SP-014","subprocesso":"Execução de planejamento de atividades","liderSubprocesso":"Cora Ribeiro","ultimaAtualizacao":"2026-12-08T10:00:00Z","link":""},{"id":"15","idMacroprocesso":"MP-03","macroprocesso":"Experiência e aprendizado","liderMacroprocesso":"Lia Monteiro","idProcesso":"P-015","processo":"Avaliação de experiência","liderProcesso":"Cora Ribeiro","idSubprocesso":"SP-015","subprocesso":"Execução de avaliação de experiência","liderSubprocesso":"Nina Campos","ultimaAtualizacao":"2026-12-08T10:00:00Z","link":""},{"id":"16","idMacroprocesso":"MP-01","macroprocesso":"Serviços à comunidade","liderMacroprocesso":"Caio Nobre","idProcesso":"P-016","processo":"Consulta a documentos","liderProcesso":"Nina Campos","idSubprocesso":"SP-016","subprocesso":"Execução de consulta a documentos","liderSubprocesso":"Lia Monteiro","ultimaAtualizacao":"2026-12-08T10:00:00Z","link":""}],"documents":[{"nome":"Documentacao Funcional","caminho":"Documentos/AT101","caminhoCompleto":"Documentos/AT101/Documentacao Funcional","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Visão do processo.md","caminho":"Documentos/AT101/Documentacao Funcional","caminhoCompleto":"Documentos/AT101/Documentacao Funcional/Visão do processo.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT101/functional.md"},{"nome":"Documentacao Tecnica","caminho":"Documentos/AT101","caminhoCompleto":"Documentos/AT101/Documentacao Tecnica","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Roteiro de execução.md","caminho":"Documentos/AT101/Documentacao Tecnica","caminhoCompleto":"Documentos/AT101/Documentacao Tecnica/Roteiro de execução.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT101/technical.md"},{"nome":"Sustentacao","caminho":"Documentos/AT101","caminhoCompleto":"Documentos/AT101/Sustentacao","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Checklist de validação.md","caminho":"Documentos/AT101/Sustentacao","caminhoCompleto":"Documentos/AT101/Sustentacao/Checklist de validação.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT101/support.md"},{"nome":"Documentacao Funcional","caminho":"Documentos/AT102","caminhoCompleto":"Documentos/AT102/Documentacao Funcional","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Visão do processo.md","caminho":"Documentos/AT102/Documentacao Funcional","caminhoCompleto":"Documentos/AT102/Documentacao Funcional/Visão do processo.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT102/functional.md"},{"nome":"Documentacao Tecnica","caminho":"Documentos/AT102","caminhoCompleto":"Documentos/AT102/Documentacao Tecnica","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Roteiro de execução.md","caminho":"Documentos/AT102/Documentacao Tecnica","caminhoCompleto":"Documentos/AT102/Documentacao Tecnica/Roteiro de execução.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT102/technical.md"},{"nome":"Sustentacao","caminho":"Documentos/AT102","caminhoCompleto":"Documentos/AT102/Sustentacao","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Checklist de validação.md","caminho":"Documentos/AT102/Sustentacao","caminhoCompleto":"Documentos/AT102/Sustentacao/Checklist de validação.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT102/support.md"},{"nome":"Documentacao Funcional","caminho":"Documentos/AT103","caminhoCompleto":"Documentos/AT103/Documentacao Funcional","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Visão do processo.md","caminho":"Documentos/AT103/Documentacao Funcional","caminhoCompleto":"Documentos/AT103/Documentacao Funcional/Visão do processo.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT103/functional.md"},{"nome":"Documentacao Tecnica","caminho":"Documentos/AT103","caminhoCompleto":"Documentos/AT103/Documentacao Tecnica","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Roteiro de execução.md","caminho":"Documentos/AT103/Documentacao Tecnica","caminhoCompleto":"Documentos/AT103/Documentacao Tecnica/Roteiro de execução.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT103/technical.md"},{"nome":"Sustentacao","caminho":"Documentos/AT103","caminhoCompleto":"Documentos/AT103/Sustentacao","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Checklist de validação.md","caminho":"Documentos/AT103/Sustentacao","caminhoCompleto":"Documentos/AT103/Sustentacao/Checklist de validação.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT103/support.md"},{"nome":"Documentacao Funcional","caminho":"Documentos/AT104","caminhoCompleto":"Documentos/AT104/Documentacao Funcional","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Visão do processo.md","caminho":"Documentos/AT104/Documentacao Funcional","caminhoCompleto":"Documentos/AT104/Documentacao Funcional/Visão do processo.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT104/functional.md"},{"nome":"Documentacao Tecnica","caminho":"Documentos/AT104","caminhoCompleto":"Documentos/AT104/Documentacao Tecnica","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Roteiro de execução.md","caminho":"Documentos/AT104/Documentacao Tecnica","caminhoCompleto":"Documentos/AT104/Documentacao Tecnica/Roteiro de execução.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT104/technical.md"},{"nome":"Sustentacao","caminho":"Documentos/AT104","caminhoCompleto":"Documentos/AT104/Sustentacao","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Checklist de validação.md","caminho":"Documentos/AT104/Sustentacao","caminhoCompleto":"Documentos/AT104/Sustentacao/Checklist de validação.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT104/support.md"},{"nome":"Documentacao Funcional","caminho":"Documentos/AT105","caminhoCompleto":"Documentos/AT105/Documentacao Funcional","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Visão do processo.md","caminho":"Documentos/AT105/Documentacao Funcional","caminhoCompleto":"Documentos/AT105/Documentacao Funcional/Visão do processo.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT105/functional.md"},{"nome":"Documentacao Tecnica","caminho":"Documentos/AT105","caminhoCompleto":"Documentos/AT105/Documentacao Tecnica","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Roteiro de execução.md","caminho":"Documentos/AT105/Documentacao Tecnica","caminhoCompleto":"Documentos/AT105/Documentacao Tecnica/Roteiro de execução.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT105/technical.md"},{"nome":"Sustentacao","caminho":"Documentos/AT105","caminhoCompleto":"Documentos/AT105/Sustentacao","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Checklist de validação.md","caminho":"Documentos/AT105/Sustentacao","caminhoCompleto":"Documentos/AT105/Sustentacao/Checklist de validação.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT105/support.md"},{"nome":"Documentacao Funcional","caminho":"Documentos/AT106","caminhoCompleto":"Documentos/AT106/Documentacao Funcional","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Visão do processo.md","caminho":"Documentos/AT106/Documentacao Funcional","caminhoCompleto":"Documentos/AT106/Documentacao Funcional/Visão do processo.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT106/functional.md"},{"nome":"Documentacao Tecnica","caminho":"Documentos/AT106","caminhoCompleto":"Documentos/AT106/Documentacao Tecnica","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Roteiro de execução.md","caminho":"Documentos/AT106/Documentacao Tecnica","caminhoCompleto":"Documentos/AT106/Documentacao Tecnica/Roteiro de execução.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT106/technical.md"},{"nome":"Sustentacao","caminho":"Documentos/AT106","caminhoCompleto":"Documentos/AT106/Sustentacao","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Checklist de validação.md","caminho":"Documentos/AT106/Sustentacao","caminhoCompleto":"Documentos/AT106/Sustentacao/Checklist de validação.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT106/support.md"},{"nome":"Documentacao Funcional","caminho":"Documentos/AT107","caminhoCompleto":"Documentos/AT107/Documentacao Funcional","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Visão do processo.md","caminho":"Documentos/AT107/Documentacao Funcional","caminhoCompleto":"Documentos/AT107/Documentacao Funcional/Visão do processo.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT107/functional.md"},{"nome":"Documentacao Tecnica","caminho":"Documentos/AT107","caminhoCompleto":"Documentos/AT107/Documentacao Tecnica","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Roteiro de execução.md","caminho":"Documentos/AT107/Documentacao Tecnica","caminhoCompleto":"Documentos/AT107/Documentacao Tecnica/Roteiro de execução.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT107/technical.md"},{"nome":"Sustentacao","caminho":"Documentos/AT107","caminhoCompleto":"Documentos/AT107/Sustentacao","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Checklist de validação.md","caminho":"Documentos/AT107/Sustentacao","caminhoCompleto":"Documentos/AT107/Sustentacao/Checklist de validação.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT107/support.md"},{"nome":"Documentacao Funcional","caminho":"Documentos/AT108","caminhoCompleto":"Documentos/AT108/Documentacao Funcional","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Visão do processo.md","caminho":"Documentos/AT108/Documentacao Funcional","caminhoCompleto":"Documentos/AT108/Documentacao Funcional/Visão do processo.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT108/functional.md"},{"nome":"Documentacao Tecnica","caminho":"Documentos/AT108","caminhoCompleto":"Documentos/AT108/Documentacao Tecnica","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Roteiro de execução.md","caminho":"Documentos/AT108/Documentacao Tecnica","caminhoCompleto":"Documentos/AT108/Documentacao Tecnica/Roteiro de execução.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT108/technical.md"},{"nome":"Sustentacao","caminho":"Documentos/AT108","caminhoCompleto":"Documentos/AT108/Sustentacao","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Checklist de validação.md","caminho":"Documentos/AT108/Sustentacao","caminhoCompleto":"Documentos/AT108/Sustentacao/Checklist de validação.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT108/support.md"},{"nome":"Documentacao Funcional","caminho":"Documentos/AT109","caminhoCompleto":"Documentos/AT109/Documentacao Funcional","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Visão do processo.md","caminho":"Documentos/AT109/Documentacao Funcional","caminhoCompleto":"Documentos/AT109/Documentacao Funcional/Visão do processo.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT109/functional.md"},{"nome":"Documentacao Tecnica","caminho":"Documentos/AT109","caminhoCompleto":"Documentos/AT109/Documentacao Tecnica","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Roteiro de execução.md","caminho":"Documentos/AT109/Documentacao Tecnica","caminhoCompleto":"Documentos/AT109/Documentacao Tecnica/Roteiro de execução.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT109/technical.md"},{"nome":"Sustentacao","caminho":"Documentos/AT109","caminhoCompleto":"Documentos/AT109/Sustentacao","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Checklist de validação.md","caminho":"Documentos/AT109/Sustentacao","caminhoCompleto":"Documentos/AT109/Sustentacao/Checklist de validação.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT109/support.md"},{"nome":"Documentacao Funcional","caminho":"Documentos/AT110","caminhoCompleto":"Documentos/AT110/Documentacao Funcional","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Visão do processo.md","caminho":"Documentos/AT110/Documentacao Funcional","caminhoCompleto":"Documentos/AT110/Documentacao Funcional/Visão do processo.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT110/functional.md"},{"nome":"Documentacao Tecnica","caminho":"Documentos/AT110","caminhoCompleto":"Documentos/AT110/Documentacao Tecnica","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Roteiro de execução.md","caminho":"Documentos/AT110/Documentacao Tecnica","caminhoCompleto":"Documentos/AT110/Documentacao Tecnica/Roteiro de execução.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT110/technical.md"},{"nome":"Sustentacao","caminho":"Documentos/AT110","caminhoCompleto":"Documentos/AT110/Sustentacao","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Checklist de validação.md","caminho":"Documentos/AT110/Sustentacao","caminhoCompleto":"Documentos/AT110/Sustentacao/Checklist de validação.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT110/support.md"},{"nome":"Documentacao Funcional","caminho":"Documentos/AT111","caminhoCompleto":"Documentos/AT111/Documentacao Funcional","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Visão do processo.md","caminho":"Documentos/AT111/Documentacao Funcional","caminhoCompleto":"Documentos/AT111/Documentacao Funcional/Visão do processo.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT111/functional.md"},{"nome":"Documentacao Tecnica","caminho":"Documentos/AT111","caminhoCompleto":"Documentos/AT111/Documentacao Tecnica","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Roteiro de execução.md","caminho":"Documentos/AT111/Documentacao Tecnica","caminhoCompleto":"Documentos/AT111/Documentacao Tecnica/Roteiro de execução.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT111/technical.md"},{"nome":"Sustentacao","caminho":"Documentos/AT111","caminhoCompleto":"Documentos/AT111/Sustentacao","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Checklist de validação.md","caminho":"Documentos/AT111/Sustentacao","caminhoCompleto":"Documentos/AT111/Sustentacao/Checklist de validação.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT111/support.md"},{"nome":"Documentacao Funcional","caminho":"Documentos/AT112","caminhoCompleto":"Documentos/AT112/Documentacao Funcional","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Visão do processo.md","caminho":"Documentos/AT112/Documentacao Funcional","caminhoCompleto":"Documentos/AT112/Documentacao Funcional/Visão do processo.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT112/functional.md"},{"nome":"Documentacao Tecnica","caminho":"Documentos/AT112","caminhoCompleto":"Documentos/AT112/Documentacao Tecnica","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Roteiro de execução.md","caminho":"Documentos/AT112/Documentacao Tecnica","caminhoCompleto":"Documentos/AT112/Documentacao Tecnica/Roteiro de execução.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT112/technical.md"},{"nome":"Sustentacao","caminho":"Documentos/AT112","caminhoCompleto":"Documentos/AT112/Sustentacao","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Checklist de validação.md","caminho":"Documentos/AT112/Sustentacao","caminhoCompleto":"Documentos/AT112/Sustentacao/Checklist de validação.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT112/support.md"},{"nome":"Documentacao Funcional","caminho":"Documentos/AT113","caminhoCompleto":"Documentos/AT113/Documentacao Funcional","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Visão do processo.md","caminho":"Documentos/AT113/Documentacao Funcional","caminhoCompleto":"Documentos/AT113/Documentacao Funcional/Visão do processo.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT113/functional.md"},{"nome":"Documentacao Tecnica","caminho":"Documentos/AT113","caminhoCompleto":"Documentos/AT113/Documentacao Tecnica","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Roteiro de execução.md","caminho":"Documentos/AT113/Documentacao Tecnica","caminhoCompleto":"Documentos/AT113/Documentacao Tecnica/Roteiro de execução.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT113/technical.md"},{"nome":"Sustentacao","caminho":"Documentos/AT113","caminhoCompleto":"Documentos/AT113/Sustentacao","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Checklist de validação.md","caminho":"Documentos/AT113/Sustentacao","caminhoCompleto":"Documentos/AT113/Sustentacao/Checklist de validação.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT113/support.md"},{"nome":"Documentacao Funcional","caminho":"Documentos/AT114","caminhoCompleto":"Documentos/AT114/Documentacao Funcional","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Visão do processo.md","caminho":"Documentos/AT114/Documentacao Funcional","caminhoCompleto":"Documentos/AT114/Documentacao Funcional/Visão do processo.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT114/functional.md"},{"nome":"Documentacao Tecnica","caminho":"Documentos/AT114","caminhoCompleto":"Documentos/AT114/Documentacao Tecnica","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Roteiro de execução.md","caminho":"Documentos/AT114/Documentacao Tecnica","caminhoCompleto":"Documentos/AT114/Documentacao Tecnica/Roteiro de execução.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT114/technical.md"},{"nome":"Sustentacao","caminho":"Documentos/AT114","caminhoCompleto":"Documentos/AT114/Sustentacao","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Checklist de validação.md","caminho":"Documentos/AT114/Sustentacao","caminhoCompleto":"Documentos/AT114/Sustentacao/Checklist de validação.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT114/support.md"},{"nome":"Documentacao Funcional","caminho":"Documentos/AT115","caminhoCompleto":"Documentos/AT115/Documentacao Funcional","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Visão do processo.md","caminho":"Documentos/AT115/Documentacao Funcional","caminhoCompleto":"Documentos/AT115/Documentacao Funcional/Visão do processo.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT115/functional.md"},{"nome":"Documentacao Tecnica","caminho":"Documentos/AT115","caminhoCompleto":"Documentos/AT115/Documentacao Tecnica","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Roteiro de execução.md","caminho":"Documentos/AT115/Documentacao Tecnica","caminhoCompleto":"Documentos/AT115/Documentacao Tecnica/Roteiro de execução.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT115/technical.md"},{"nome":"Sustentacao","caminho":"Documentos/AT115","caminhoCompleto":"Documentos/AT115/Sustentacao","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Checklist de validação.md","caminho":"Documentos/AT115/Sustentacao","caminhoCompleto":"Documentos/AT115/Sustentacao/Checklist de validação.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT115/support.md"},{"nome":"Documentacao Funcional","caminho":"Documentos/AT116","caminhoCompleto":"Documentos/AT116/Documentacao Funcional","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Visão do processo.md","caminho":"Documentos/AT116/Documentacao Funcional","caminhoCompleto":"Documentos/AT116/Documentacao Funcional/Visão do processo.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT116/functional.md"},{"nome":"Documentacao Tecnica","caminho":"Documentos/AT116","caminhoCompleto":"Documentos/AT116/Documentacao Tecnica","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Roteiro de execução.md","caminho":"Documentos/AT116/Documentacao Tecnica","caminhoCompleto":"Documentos/AT116/Documentacao Tecnica/Roteiro de execução.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT116/technical.md"},{"nome":"Sustentacao","caminho":"Documentos/AT116","caminhoCompleto":"Documentos/AT116/Sustentacao","ehPasta":true,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":""},{"nome":"Checklist de validação.md","caminho":"Documentos/AT116/Sustentacao","caminhoCompleto":"Documentos/AT116/Sustentacao/Checklist de validação.md","ehPasta":false,"ultimaAtualizacao":"2026-12-08T10:00:00Z","url":"docs/AT116/support.md"}],"vms":[{"id":"1","name":"DEMO-VM-01","userProfile":"Demonstração","status":"Ativo","os":"Linux Demo","ip":"192.0.2.20","environment":"Produção","sourceId":"prod"},{"id":"2","name":"DEMO-VM-02","userProfile":"Demonstração","status":"Ativo","os":"Windows 11","ip":"192.0.2.21","environment":"Produção","sourceId":"prod"},{"id":"3","name":"DEMO-VM-03","userProfile":"Demonstração","status":"Ativo","os":"Linux Demo","ip":"192.0.2.22","environment":"Produção","sourceId":"prod"},{"id":"4","name":"DEMO-VM-04","userProfile":"Demonstração","status":"Ativo","os":"Windows 11","ip":"192.0.2.23","environment":"Desenvolvimento","sourceId":"dev"},{"id":"5","name":"DEMO-VM-05","userProfile":"Demonstração","status":"Em revisão","os":"Linux Demo","ip":"192.0.2.24","environment":"Desenvolvimento","sourceId":"dev"}],"support":[{"id":"DEMO-200","key":"DEMO-200","project":"Laboratório Aurora","type":"Incidente","summary":"Incidente fictício sobre triagem de pedidos de biblioteca","status":"Concluído","category":"Concluído","assignee":"Lia Monteiro","requester":"Caio Nobre","priority":"Baixa","resolution":"Simulação","serviceCategory":"Operação demonstrativa","subcategory1":"Ambiente de teste","subcategory2":"","subcategory3":"","labels":["AT101"],"created":"2026-12-01T12:00:00Z","updated":"2026-12-01T15:00:00Z","automationCode":"AT101","source":"demo","index":0},{"id":"DEMO-201","key":"DEMO-201","project":"Laboratório Aurora","type":"Requisição","summary":"Requisição fictício sobre validação de inscrição em eventos","status":"Em andamento","category":"Em andamento","assignee":"Caio Nobre","requester":"Elisa Tavares","priority":"Média","resolution":"Simulação","serviceCategory":"Operação demonstrativa","subcategory1":"Ambiente de teste","subcategory2":"","subcategory3":"","labels":["AT102"],"created":"2026-12-02T12:00:00Z","updated":"2026-12-02T15:00:00Z","automationCode":"AT102","source":"demo","index":1},{"id":"DEMO-202","key":"DEMO-202","project":"Laboratório Aurora","type":"Requisição","summary":"Requisição fictício sobre conciliação de cupons de feira","status":"Pendente","category":"Pendências","assignee":"Elisa Tavares","requester":"Ravi Almeida","priority":"Alta","resolution":"Simulação","serviceCategory":"Operação demonstrativa","subcategory1":"Ambiente de teste","subcategory2":"","subcategory3":"","labels":["AT103"],"created":"2026-12-03T12:00:00Z","updated":"2026-12-03T15:00:00Z","automationCode":"AT103","source":"demo","index":2},{"id":"DEMO-203","key":"DEMO-203","project":"Laboratório Aurora","type":"Incidente","summary":"Incidente fictício sobre envio de avisos de entrega","status":"Concluído","category":"Concluído","assignee":"Ravi Almeida","requester":"Bia Farias","priority":"Baixa","resolution":"Simulação","serviceCategory":"Operação demonstrativa","subcategory1":"Ambiente de teste","subcategory2":"","subcategory3":"","labels":["AT104"],"created":"2026-12-04T12:00:00Z","updated":"2026-12-04T15:00:00Z","automationCode":"AT104","source":"demo","index":3},{"id":"DEMO-204","key":"DEMO-204","project":"Laboratório Aurora","type":"Requisição","summary":"Requisição fictício sobre cadastro de oficinas comunitárias","status":"Em andamento","category":"Em andamento","assignee":"Bia Farias","requester":"Davi Lopes","priority":"Média","resolution":"Simulação","serviceCategory":"Operação demonstrativa","subcategory1":"Ambiente de teste","subcategory2":"","subcategory3":"","labels":["AT105"],"created":"2026-12-05T12:00:00Z","updated":"2026-12-05T15:00:00Z","automationCode":"AT105","source":"demo","index":4},{"id":"DEMO-205","key":"DEMO-205","project":"Laboratório Aurora","type":"Requisição","summary":"Requisição fictício sobre atualização de inventário cultural","status":"Pendente","category":"Pendências","assignee":"Davi Lopes","requester":"Cora Ribeiro","priority":"Alta","resolution":"Simulação","serviceCategory":"Operação demonstrativa","subcategory1":"Ambiente de teste","subcategory2":"","subcategory3":"","labels":["AT106"],"created":"2026-12-06T12:00:00Z","updated":"2026-12-06T15:00:00Z","automationCode":"AT106","source":"demo","index":5},{"id":"DEMO-206","key":"DEMO-206","project":"Laboratório Aurora","type":"Incidente","summary":"Incidente fictício sobre conferência de reembolsos fictícios","status":"Concluído","category":"Concluído","assignee":"Cora Ribeiro","requester":"Nina Campos","priority":"Baixa","resolution":"Simulação","serviceCategory":"Operação demonstrativa","subcategory1":"Ambiente de teste","subcategory2":"","subcategory3":"","labels":["AT107"],"created":"2026-12-07T12:00:00Z","updated":"2026-12-07T15:00:00Z","automationCode":"AT107","source":"demo","index":6},{"id":"DEMO-207","key":"DEMO-207","project":"Laboratório Aurora","type":"Requisição","summary":"Requisição fictício sobre distribuição de relatórios de pesquisa","status":"Em andamento","category":"Em andamento","assignee":"Nina Campos","requester":"Lia Monteiro","priority":"Média","resolution":"Simulação","serviceCategory":"Operação demonstrativa","subcategory1":"Ambiente de teste","subcategory2":"","subcategory3":"","labels":["AT108"],"created":"2026-12-08T12:00:00Z","updated":"2026-12-08T15:00:00Z","automationCode":"AT108","source":"demo","index":7},{"id":"DEMO-208","key":"DEMO-208","project":"Laboratório Aurora","type":"Requisição","summary":"Requisição fictício sobre auditoria de reservas de salas","status":"Pendente","category":"Pendências","assignee":"Lia Monteiro","requester":"Caio Nobre","priority":"Alta","resolution":"Simulação","serviceCategory":"Operação demonstrativa","subcategory1":"Ambiente de teste","subcategory2":"","subcategory3":"","labels":["AT109"],"created":"2026-12-09T12:00:00Z","updated":"2026-12-09T15:00:00Z","automationCode":"AT109","source":"demo","index":8},{"id":"DEMO-209","key":"DEMO-209","project":"Laboratório Aurora","type":"Incidente","summary":"Incidente fictício sobre importação de formulários de voluntários","status":"Concluído","category":"Concluído","assignee":"Caio Nobre","requester":"Elisa Tavares","priority":"Baixa","resolution":"Simulação","serviceCategory":"Operação demonstrativa","subcategory1":"Ambiente de teste","subcategory2":"","subcategory3":"","labels":["AT110"],"created":"2026-12-10T12:00:00Z","updated":"2026-12-10T15:00:00Z","automationCode":"AT110","source":"demo","index":9},{"id":"DEMO-210","key":"DEMO-210","project":"Laboratório Aurora","type":"Requisição","summary":"Requisição fictício sobre geração de certificados de cursos","status":"Em andamento","category":"Em andamento","assignee":"Elisa Tavares","requester":"Ravi Almeida","priority":"Média","resolution":"Simulação","serviceCategory":"Operação demonstrativa","subcategory1":"Ambiente de teste","subcategory2":"","subcategory3":"","labels":["AT111"],"created":"2026-12-11T12:00:00Z","updated":"2026-12-11T15:00:00Z","automationCode":"AT111","source":"demo","index":10},{"id":"DEMO-211","key":"DEMO-211","project":"Laboratório Aurora","type":"Requisição","summary":"Requisição fictício sobre controle de estoque de materiais","status":"Pendente","category":"Pendências","assignee":"Ravi Almeida","requester":"Bia Farias","priority":"Alta","resolution":"Simulação","serviceCategory":"Operação demonstrativa","subcategory1":"Ambiente de teste","subcategory2":"","subcategory3":"","labels":["AT112"],"created":"2026-12-12T12:00:00Z","updated":"2026-12-12T15:00:00Z","automationCode":"AT112","source":"demo","index":11}],"productivity":[{"data":"01/12/2026","mes":"12-2026","at":"AT101","fonte":"Medição simulada","segundos":259,"processado":37,"naoProcessado":1,"processando":1,"fila":1,"total":40,"finalizados":38,"taxaProcessamento":97.36842105263158,"taxaExcecao":2.6315789473684212},{"data":"01/12/2026","mes":"12-2026","at":"AT102","fonte":"Medição simulada","segundos":320,"processado":40,"naoProcessado":2,"processando":1,"fila":1,"total":44,"finalizados":42,"taxaProcessamento":95.23809523809524,"taxaExcecao":4.761904761904762},{"data":"01/12/2026","mes":"12-2026","at":"AT103","fonte":"Medição simulada","segundos":387,"processado":43,"naoProcessado":3,"processando":1,"fila":1,"total":48,"finalizados":46,"taxaProcessamento":93.47826086956522,"taxaExcecao":6.521739130434782},{"data":"01/12/2026","mes":"12-2026","at":"AT104","fonte":"Medição simulada","segundos":460,"processado":46,"naoProcessado":4,"processando":1,"fila":1,"total":52,"finalizados":50,"taxaProcessamento":92.0,"taxaExcecao":8.0},{"data":"01/12/2026","mes":"12-2026","at":"AT105","fonte":"Medição simulada","segundos":539,"processado":49,"naoProcessado":0,"processando":1,"fila":1,"total":51,"finalizados":49,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"01/12/2026","mes":"12-2026","at":"AT106","fonte":"Medição simulada","segundos":364,"processado":52,"naoProcessado":1,"processando":1,"fila":1,"total":55,"finalizados":53,"taxaProcessamento":98.11320754716981,"taxaExcecao":1.8867924528301887},{"data":"01/12/2026","mes":"12-2026","at":"AT107","fonte":"Medição simulada","segundos":440,"processado":55,"naoProcessado":2,"processando":1,"fila":1,"total":59,"finalizados":57,"taxaProcessamento":96.49122807017544,"taxaExcecao":3.508771929824561},{"data":"01/12/2026","mes":"12-2026","at":"AT108","fonte":"Medição simulada","segundos":522,"processado":58,"naoProcessado":3,"processando":1,"fila":1,"total":63,"finalizados":61,"taxaProcessamento":95.08196721311475,"taxaExcecao":4.918032786885246},{"data":"01/12/2026","mes":"12-2026","at":"AT109","fonte":"Medição simulada","segundos":610,"processado":61,"naoProcessado":4,"processando":1,"fila":1,"total":67,"finalizados":65,"taxaProcessamento":93.84615384615384,"taxaExcecao":6.153846153846154},{"data":"01/12/2026","mes":"12-2026","at":"AT110","fonte":"Medição simulada","segundos":704,"processado":64,"naoProcessado":0,"processando":1,"fila":1,"total":66,"finalizados":64,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"01/12/2026","mes":"12-2026","at":"AT111","fonte":"Medição simulada","segundos":469,"processado":67,"naoProcessado":1,"processando":1,"fila":1,"total":70,"finalizados":68,"taxaProcessamento":98.52941176470588,"taxaExcecao":1.4705882352941178},{"data":"01/12/2026","mes":"12-2026","at":"AT112","fonte":"Medição simulada","segundos":560,"processado":70,"naoProcessado":2,"processando":1,"fila":1,"total":74,"finalizados":72,"taxaProcessamento":97.22222222222223,"taxaExcecao":2.7777777777777777},{"data":"02/12/2026","mes":"12-2026","at":"AT101","fonte":"Medição simulada","segundos":273,"processado":39,"naoProcessado":2,"processando":1,"fila":2,"total":44,"finalizados":41,"taxaProcessamento":95.1219512195122,"taxaExcecao":4.878048780487805},{"data":"02/12/2026","mes":"12-2026","at":"AT102","fonte":"Medição simulada","segundos":336,"processado":42,"naoProcessado":3,"processando":1,"fila":2,"total":48,"finalizados":45,"taxaProcessamento":93.33333333333333,"taxaExcecao":6.666666666666667},{"data":"02/12/2026","mes":"12-2026","at":"AT103","fonte":"Medição simulada","segundos":405,"processado":45,"naoProcessado":4,"processando":1,"fila":2,"total":52,"finalizados":49,"taxaProcessamento":91.83673469387755,"taxaExcecao":8.16326530612245},{"data":"02/12/2026","mes":"12-2026","at":"AT104","fonte":"Medição simulada","segundos":480,"processado":48,"naoProcessado":0,"processando":1,"fila":2,"total":51,"finalizados":48,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"02/12/2026","mes":"12-2026","at":"AT105","fonte":"Medição simulada","segundos":561,"processado":51,"naoProcessado":1,"processando":1,"fila":2,"total":55,"finalizados":52,"taxaProcessamento":98.07692307692308,"taxaExcecao":1.9230769230769231},{"data":"02/12/2026","mes":"12-2026","at":"AT106","fonte":"Medição simulada","segundos":378,"processado":54,"naoProcessado":2,"processando":1,"fila":2,"total":59,"finalizados":56,"taxaProcessamento":96.42857142857143,"taxaExcecao":3.5714285714285716},{"data":"02/12/2026","mes":"12-2026","at":"AT107","fonte":"Medição simulada","segundos":456,"processado":57,"naoProcessado":3,"processando":1,"fila":2,"total":63,"finalizados":60,"taxaProcessamento":95.0,"taxaExcecao":5.0},{"data":"02/12/2026","mes":"12-2026","at":"AT108","fonte":"Medição simulada","segundos":540,"processado":60,"naoProcessado":4,"processando":1,"fila":2,"total":67,"finalizados":64,"taxaProcessamento":93.75,"taxaExcecao":6.25},{"data":"02/12/2026","mes":"12-2026","at":"AT109","fonte":"Medição simulada","segundos":630,"processado":63,"naoProcessado":0,"processando":1,"fila":2,"total":66,"finalizados":63,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"02/12/2026","mes":"12-2026","at":"AT110","fonte":"Medição simulada","segundos":726,"processado":66,"naoProcessado":1,"processando":1,"fila":2,"total":70,"finalizados":67,"taxaProcessamento":98.50746268656717,"taxaExcecao":1.492537313432836},{"data":"02/12/2026","mes":"12-2026","at":"AT111","fonte":"Medição simulada","segundos":483,"processado":69,"naoProcessado":2,"processando":1,"fila":2,"total":74,"finalizados":71,"taxaProcessamento":97.1830985915493,"taxaExcecao":2.816901408450704},{"data":"02/12/2026","mes":"12-2026","at":"AT112","fonte":"Medição simulada","segundos":576,"processado":72,"naoProcessado":3,"processando":1,"fila":2,"total":78,"finalizados":75,"taxaProcessamento":96.0,"taxaExcecao":4.0},{"data":"03/12/2026","mes":"12-2026","at":"AT101","fonte":"Medição simulada","segundos":287,"processado":41,"naoProcessado":3,"processando":1,"fila":0,"total":45,"finalizados":44,"taxaProcessamento":93.18181818181819,"taxaExcecao":6.818181818181818},{"data":"03/12/2026","mes":"12-2026","at":"AT102","fonte":"Medição simulada","segundos":352,"processado":44,"naoProcessado":4,"processando":1,"fila":0,"total":49,"finalizados":48,"taxaProcessamento":91.66666666666667,"taxaExcecao":8.333333333333334},{"data":"03/12/2026","mes":"12-2026","at":"AT103","fonte":"Medição simulada","segundos":423,"processado":47,"naoProcessado":0,"processando":1,"fila":0,"total":48,"finalizados":47,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"03/12/2026","mes":"12-2026","at":"AT104","fonte":"Medição simulada","segundos":500,"processado":50,"naoProcessado":1,"processando":1,"fila":0,"total":52,"finalizados":51,"taxaProcessamento":98.03921568627452,"taxaExcecao":1.9607843137254901},{"data":"03/12/2026","mes":"12-2026","at":"AT105","fonte":"Medição simulada","segundos":583,"processado":53,"naoProcessado":2,"processando":1,"fila":0,"total":56,"finalizados":55,"taxaProcessamento":96.36363636363636,"taxaExcecao":3.6363636363636362},{"data":"03/12/2026","mes":"12-2026","at":"AT106","fonte":"Medição simulada","segundos":392,"processado":56,"naoProcessado":3,"processando":1,"fila":0,"total":60,"finalizados":59,"taxaProcessamento":94.91525423728814,"taxaExcecao":5.084745762711864},{"data":"03/12/2026","mes":"12-2026","at":"AT107","fonte":"Medição simulada","segundos":472,"processado":59,"naoProcessado":4,"processando":1,"fila":0,"total":64,"finalizados":63,"taxaProcessamento":93.65079365079364,"taxaExcecao":6.349206349206349},{"data":"03/12/2026","mes":"12-2026","at":"AT108","fonte":"Medição simulada","segundos":558,"processado":62,"naoProcessado":0,"processando":1,"fila":0,"total":63,"finalizados":62,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"03/12/2026","mes":"12-2026","at":"AT109","fonte":"Medição simulada","segundos":650,"processado":65,"naoProcessado":1,"processando":1,"fila":0,"total":67,"finalizados":66,"taxaProcessamento":98.48484848484848,"taxaExcecao":1.5151515151515151},{"data":"03/12/2026","mes":"12-2026","at":"AT110","fonte":"Medição simulada","segundos":748,"processado":68,"naoProcessado":2,"processando":1,"fila":0,"total":71,"finalizados":70,"taxaProcessamento":97.14285714285714,"taxaExcecao":2.857142857142857},{"data":"03/12/2026","mes":"12-2026","at":"AT111","fonte":"Medição simulada","segundos":497,"processado":71,"naoProcessado":3,"processando":1,"fila":0,"total":75,"finalizados":74,"taxaProcessamento":95.94594594594595,"taxaExcecao":4.054054054054054},{"data":"03/12/2026","mes":"12-2026","at":"AT112","fonte":"Medição simulada","segundos":592,"processado":74,"naoProcessado":4,"processando":1,"fila":0,"total":79,"finalizados":78,"taxaProcessamento":94.87179487179488,"taxaExcecao":5.128205128205129},{"data":"04/12/2026","mes":"12-2026","at":"AT101","fonte":"Medição simulada","segundos":301,"processado":43,"naoProcessado":4,"processando":1,"fila":1,"total":49,"finalizados":47,"taxaProcessamento":91.48936170212765,"taxaExcecao":8.51063829787234},{"data":"04/12/2026","mes":"12-2026","at":"AT102","fonte":"Medição simulada","segundos":368,"processado":46,"naoProcessado":0,"processando":1,"fila":1,"total":48,"finalizados":46,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"04/12/2026","mes":"12-2026","at":"AT103","fonte":"Medição simulada","segundos":441,"processado":49,"naoProcessado":1,"processando":1,"fila":1,"total":52,"finalizados":50,"taxaProcessamento":98.0,"taxaExcecao":2.0},{"data":"04/12/2026","mes":"12-2026","at":"AT104","fonte":"Medição simulada","segundos":520,"processado":52,"naoProcessado":2,"processando":1,"fila":1,"total":56,"finalizados":54,"taxaProcessamento":96.29629629629629,"taxaExcecao":3.7037037037037037},{"data":"04/12/2026","mes":"12-2026","at":"AT105","fonte":"Medição simulada","segundos":605,"processado":55,"naoProcessado":3,"processando":1,"fila":1,"total":60,"finalizados":58,"taxaProcessamento":94.82758620689656,"taxaExcecao":5.172413793103448},{"data":"04/12/2026","mes":"12-2026","at":"AT106","fonte":"Medição simulada","segundos":406,"processado":58,"naoProcessado":4,"processando":1,"fila":1,"total":64,"finalizados":62,"taxaProcessamento":93.54838709677419,"taxaExcecao":6.451612903225806},{"data":"04/12/2026","mes":"12-2026","at":"AT107","fonte":"Medição simulada","segundos":488,"processado":61,"naoProcessado":0,"processando":1,"fila":1,"total":63,"finalizados":61,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"04/12/2026","mes":"12-2026","at":"AT108","fonte":"Medição simulada","segundos":576,"processado":64,"naoProcessado":1,"processando":1,"fila":1,"total":67,"finalizados":65,"taxaProcessamento":98.46153846153847,"taxaExcecao":1.5384615384615385},{"data":"04/12/2026","mes":"12-2026","at":"AT109","fonte":"Medição simulada","segundos":670,"processado":67,"naoProcessado":2,"processando":1,"fila":1,"total":71,"finalizados":69,"taxaProcessamento":97.10144927536231,"taxaExcecao":2.898550724637681},{"data":"04/12/2026","mes":"12-2026","at":"AT110","fonte":"Medição simulada","segundos":770,"processado":70,"naoProcessado":3,"processando":1,"fila":1,"total":75,"finalizados":73,"taxaProcessamento":95.89041095890411,"taxaExcecao":4.109589041095891},{"data":"04/12/2026","mes":"12-2026","at":"AT111","fonte":"Medição simulada","segundos":511,"processado":73,"naoProcessado":4,"processando":1,"fila":1,"total":79,"finalizados":77,"taxaProcessamento":94.8051948051948,"taxaExcecao":5.194805194805195},{"data":"04/12/2026","mes":"12-2026","at":"AT112","fonte":"Medição simulada","segundos":608,"processado":76,"naoProcessado":0,"processando":1,"fila":1,"total":78,"finalizados":76,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"05/12/2026","mes":"12-2026","at":"AT101","fonte":"Medição simulada","segundos":315,"processado":45,"naoProcessado":0,"processando":1,"fila":2,"total":48,"finalizados":45,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"05/12/2026","mes":"12-2026","at":"AT102","fonte":"Medição simulada","segundos":384,"processado":48,"naoProcessado":1,"processando":1,"fila":2,"total":52,"finalizados":49,"taxaProcessamento":97.95918367346938,"taxaExcecao":2.0408163265306123},{"data":"05/12/2026","mes":"12-2026","at":"AT103","fonte":"Medição simulada","segundos":459,"processado":51,"naoProcessado":2,"processando":1,"fila":2,"total":56,"finalizados":53,"taxaProcessamento":96.22641509433963,"taxaExcecao":3.7735849056603774},{"data":"05/12/2026","mes":"12-2026","at":"AT104","fonte":"Medição simulada","segundos":540,"processado":54,"naoProcessado":3,"processando":1,"fila":2,"total":60,"finalizados":57,"taxaProcessamento":94.73684210526316,"taxaExcecao":5.2631578947368425},{"data":"05/12/2026","mes":"12-2026","at":"AT105","fonte":"Medição simulada","segundos":627,"processado":57,"naoProcessado":4,"processando":1,"fila":2,"total":64,"finalizados":61,"taxaProcessamento":93.44262295081967,"taxaExcecao":6.557377049180328},{"data":"05/12/2026","mes":"12-2026","at":"AT106","fonte":"Medição simulada","segundos":420,"processado":60,"naoProcessado":0,"processando":1,"fila":2,"total":63,"finalizados":60,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"05/12/2026","mes":"12-2026","at":"AT107","fonte":"Medição simulada","segundos":504,"processado":63,"naoProcessado":1,"processando":1,"fila":2,"total":67,"finalizados":64,"taxaProcessamento":98.4375,"taxaExcecao":1.5625},{"data":"05/12/2026","mes":"12-2026","at":"AT108","fonte":"Medição simulada","segundos":594,"processado":66,"naoProcessado":2,"processando":1,"fila":2,"total":71,"finalizados":68,"taxaProcessamento":97.05882352941177,"taxaExcecao":2.9411764705882355},{"data":"05/12/2026","mes":"12-2026","at":"AT109","fonte":"Medição simulada","segundos":690,"processado":69,"naoProcessado":3,"processando":1,"fila":2,"total":75,"finalizados":72,"taxaProcessamento":95.83333333333333,"taxaExcecao":4.166666666666667},{"data":"05/12/2026","mes":"12-2026","at":"AT110","fonte":"Medição simulada","segundos":792,"processado":72,"naoProcessado":4,"processando":1,"fila":2,"total":79,"finalizados":76,"taxaProcessamento":94.73684210526316,"taxaExcecao":5.2631578947368425},{"data":"05/12/2026","mes":"12-2026","at":"AT111","fonte":"Medição simulada","segundos":525,"processado":75,"naoProcessado":0,"processando":1,"fila":2,"total":78,"finalizados":75,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"05/12/2026","mes":"12-2026","at":"AT112","fonte":"Medição simulada","segundos":624,"processado":78,"naoProcessado":1,"processando":1,"fila":2,"total":82,"finalizados":79,"taxaProcessamento":98.73417721518987,"taxaExcecao":1.2658227848101267},{"data":"06/12/2026","mes":"12-2026","at":"AT101","fonte":"Medição simulada","segundos":329,"processado":47,"naoProcessado":1,"processando":1,"fila":0,"total":49,"finalizados":48,"taxaProcessamento":97.91666666666667,"taxaExcecao":2.0833333333333335},{"data":"06/12/2026","mes":"12-2026","at":"AT102","fonte":"Medição simulada","segundos":400,"processado":50,"naoProcessado":2,"processando":1,"fila":0,"total":53,"finalizados":52,"taxaProcessamento":96.15384615384616,"taxaExcecao":3.8461538461538463},{"data":"06/12/2026","mes":"12-2026","at":"AT103","fonte":"Medição simulada","segundos":477,"processado":53,"naoProcessado":3,"processando":1,"fila":0,"total":57,"finalizados":56,"taxaProcessamento":94.64285714285714,"taxaExcecao":5.357142857142857},{"data":"06/12/2026","mes":"12-2026","at":"AT104","fonte":"Medição simulada","segundos":560,"processado":56,"naoProcessado":4,"processando":1,"fila":0,"total":61,"finalizados":60,"taxaProcessamento":93.33333333333333,"taxaExcecao":6.666666666666667},{"data":"06/12/2026","mes":"12-2026","at":"AT105","fonte":"Medição simulada","segundos":649,"processado":59,"naoProcessado":0,"processando":1,"fila":0,"total":60,"finalizados":59,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"06/12/2026","mes":"12-2026","at":"AT106","fonte":"Medição simulada","segundos":434,"processado":62,"naoProcessado":1,"processando":1,"fila":0,"total":64,"finalizados":63,"taxaProcessamento":98.41269841269842,"taxaExcecao":1.5873015873015872},{"data":"06/12/2026","mes":"12-2026","at":"AT107","fonte":"Medição simulada","segundos":520,"processado":65,"naoProcessado":2,"processando":1,"fila":0,"total":68,"finalizados":67,"taxaProcessamento":97.01492537313433,"taxaExcecao":2.985074626865672},{"data":"06/12/2026","mes":"12-2026","at":"AT108","fonte":"Medição simulada","segundos":612,"processado":68,"naoProcessado":3,"processando":1,"fila":0,"total":72,"finalizados":71,"taxaProcessamento":95.77464788732394,"taxaExcecao":4.225352112676056},{"data":"06/12/2026","mes":"12-2026","at":"AT109","fonte":"Medição simulada","segundos":710,"processado":71,"naoProcessado":4,"processando":1,"fila":0,"total":76,"finalizados":75,"taxaProcessamento":94.66666666666667,"taxaExcecao":5.333333333333333},{"data":"06/12/2026","mes":"12-2026","at":"AT110","fonte":"Medição simulada","segundos":814,"processado":74,"naoProcessado":0,"processando":1,"fila":0,"total":75,"finalizados":74,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"06/12/2026","mes":"12-2026","at":"AT111","fonte":"Medição simulada","segundos":539,"processado":77,"naoProcessado":1,"processando":1,"fila":0,"total":79,"finalizados":78,"taxaProcessamento":98.71794871794872,"taxaExcecao":1.2820512820512822},{"data":"06/12/2026","mes":"12-2026","at":"AT112","fonte":"Medição simulada","segundos":640,"processado":80,"naoProcessado":2,"processando":1,"fila":0,"total":83,"finalizados":82,"taxaProcessamento":97.5609756097561,"taxaExcecao":2.4390243902439024},{"data":"07/12/2026","mes":"12-2026","at":"AT101","fonte":"Medição simulada","segundos":343,"processado":49,"naoProcessado":2,"processando":1,"fila":1,"total":53,"finalizados":51,"taxaProcessamento":96.07843137254902,"taxaExcecao":3.9215686274509802},{"data":"07/12/2026","mes":"12-2026","at":"AT102","fonte":"Medição simulada","segundos":416,"processado":52,"naoProcessado":3,"processando":1,"fila":1,"total":57,"finalizados":55,"taxaProcessamento":94.54545454545455,"taxaExcecao":5.454545454545454},{"data":"07/12/2026","mes":"12-2026","at":"AT103","fonte":"Medição simulada","segundos":495,"processado":55,"naoProcessado":4,"processando":1,"fila":1,"total":61,"finalizados":59,"taxaProcessamento":93.22033898305085,"taxaExcecao":6.779661016949152},{"data":"07/12/2026","mes":"12-2026","at":"AT104","fonte":"Medição simulada","segundos":580,"processado":58,"naoProcessado":0,"processando":1,"fila":1,"total":60,"finalizados":58,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"07/12/2026","mes":"12-2026","at":"AT105","fonte":"Medição simulada","segundos":671,"processado":61,"naoProcessado":1,"processando":1,"fila":1,"total":64,"finalizados":62,"taxaProcessamento":98.38709677419355,"taxaExcecao":1.6129032258064515},{"data":"07/12/2026","mes":"12-2026","at":"AT106","fonte":"Medição simulada","segundos":448,"processado":64,"naoProcessado":2,"processando":1,"fila":1,"total":68,"finalizados":66,"taxaProcessamento":96.96969696969697,"taxaExcecao":3.0303030303030303},{"data":"07/12/2026","mes":"12-2026","at":"AT107","fonte":"Medição simulada","segundos":536,"processado":67,"naoProcessado":3,"processando":1,"fila":1,"total":72,"finalizados":70,"taxaProcessamento":95.71428571428571,"taxaExcecao":4.285714285714286},{"data":"07/12/2026","mes":"12-2026","at":"AT108","fonte":"Medição simulada","segundos":630,"processado":70,"naoProcessado":4,"processando":1,"fila":1,"total":76,"finalizados":74,"taxaProcessamento":94.5945945945946,"taxaExcecao":5.405405405405405},{"data":"07/12/2026","mes":"12-2026","at":"AT109","fonte":"Medição simulada","segundos":730,"processado":73,"naoProcessado":0,"processando":1,"fila":1,"total":75,"finalizados":73,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"07/12/2026","mes":"12-2026","at":"AT110","fonte":"Medição simulada","segundos":836,"processado":76,"naoProcessado":1,"processando":1,"fila":1,"total":79,"finalizados":77,"taxaProcessamento":98.7012987012987,"taxaExcecao":1.2987012987012987},{"data":"07/12/2026","mes":"12-2026","at":"AT111","fonte":"Medição simulada","segundos":553,"processado":79,"naoProcessado":2,"processando":1,"fila":1,"total":83,"finalizados":81,"taxaProcessamento":97.53086419753086,"taxaExcecao":2.4691358024691357},{"data":"07/12/2026","mes":"12-2026","at":"AT112","fonte":"Medição simulada","segundos":656,"processado":82,"naoProcessado":3,"processando":1,"fila":1,"total":87,"finalizados":85,"taxaProcessamento":96.47058823529412,"taxaExcecao":3.5294117647058822},{"data":"08/12/2026","mes":"12-2026","at":"AT101","fonte":"Medição simulada","segundos":357,"processado":51,"naoProcessado":3,"processando":1,"fila":2,"total":57,"finalizados":54,"taxaProcessamento":94.44444444444444,"taxaExcecao":5.555555555555555},{"data":"08/12/2026","mes":"12-2026","at":"AT102","fonte":"Medição simulada","segundos":432,"processado":54,"naoProcessado":4,"processando":1,"fila":2,"total":61,"finalizados":58,"taxaProcessamento":93.10344827586206,"taxaExcecao":6.896551724137931},{"data":"08/12/2026","mes":"12-2026","at":"AT103","fonte":"Medição simulada","segundos":513,"processado":57,"naoProcessado":0,"processando":1,"fila":2,"total":60,"finalizados":57,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"08/12/2026","mes":"12-2026","at":"AT104","fonte":"Medição simulada","segundos":600,"processado":60,"naoProcessado":1,"processando":1,"fila":2,"total":64,"finalizados":61,"taxaProcessamento":98.36065573770492,"taxaExcecao":1.639344262295082},{"data":"08/12/2026","mes":"12-2026","at":"AT105","fonte":"Medição simulada","segundos":693,"processado":63,"naoProcessado":2,"processando":1,"fila":2,"total":68,"finalizados":65,"taxaProcessamento":96.92307692307692,"taxaExcecao":3.076923076923077},{"data":"08/12/2026","mes":"12-2026","at":"AT106","fonte":"Medição simulada","segundos":462,"processado":66,"naoProcessado":3,"processando":1,"fila":2,"total":72,"finalizados":69,"taxaProcessamento":95.65217391304348,"taxaExcecao":4.3478260869565215},{"data":"08/12/2026","mes":"12-2026","at":"AT107","fonte":"Medição simulada","segundos":552,"processado":69,"naoProcessado":4,"processando":1,"fila":2,"total":76,"finalizados":73,"taxaProcessamento":94.52054794520548,"taxaExcecao":5.47945205479452},{"data":"08/12/2026","mes":"12-2026","at":"AT108","fonte":"Medição simulada","segundos":648,"processado":72,"naoProcessado":0,"processando":1,"fila":2,"total":75,"finalizados":72,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"08/12/2026","mes":"12-2026","at":"AT109","fonte":"Medição simulada","segundos":750,"processado":75,"naoProcessado":1,"processando":1,"fila":2,"total":79,"finalizados":76,"taxaProcessamento":98.6842105263158,"taxaExcecao":1.3157894736842106},{"data":"08/12/2026","mes":"12-2026","at":"AT110","fonte":"Medição simulada","segundos":858,"processado":78,"naoProcessado":2,"processando":1,"fila":2,"total":83,"finalizados":80,"taxaProcessamento":97.5,"taxaExcecao":2.5},{"data":"08/12/2026","mes":"12-2026","at":"AT111","fonte":"Medição simulada","segundos":567,"processado":81,"naoProcessado":3,"processando":1,"fila":2,"total":87,"finalizados":84,"taxaProcessamento":96.42857142857143,"taxaExcecao":3.5714285714285716},{"data":"08/12/2026","mes":"12-2026","at":"AT112","fonte":"Medição simulada","segundos":672,"processado":84,"naoProcessado":4,"processando":1,"fila":2,"total":91,"finalizados":88,"taxaProcessamento":95.45454545454545,"taxaExcecao":4.545454545454546},{"data":"09/12/2026","mes":"12-2026","at":"AT101","fonte":"Medição simulada","segundos":371,"processado":53,"naoProcessado":4,"processando":1,"fila":0,"total":58,"finalizados":57,"taxaProcessamento":92.98245614035088,"taxaExcecao":7.017543859649122},{"data":"09/12/2026","mes":"12-2026","at":"AT102","fonte":"Medição simulada","segundos":448,"processado":56,"naoProcessado":0,"processando":1,"fila":0,"total":57,"finalizados":56,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"09/12/2026","mes":"12-2026","at":"AT103","fonte":"Medição simulada","segundos":531,"processado":59,"naoProcessado":1,"processando":1,"fila":0,"total":61,"finalizados":60,"taxaProcessamento":98.33333333333333,"taxaExcecao":1.6666666666666667},{"data":"09/12/2026","mes":"12-2026","at":"AT104","fonte":"Medição simulada","segundos":620,"processado":62,"naoProcessado":2,"processando":1,"fila":0,"total":65,"finalizados":64,"taxaProcessamento":96.875,"taxaExcecao":3.125},{"data":"09/12/2026","mes":"12-2026","at":"AT105","fonte":"Medição simulada","segundos":715,"processado":65,"naoProcessado":3,"processando":1,"fila":0,"total":69,"finalizados":68,"taxaProcessamento":95.58823529411765,"taxaExcecao":4.411764705882353},{"data":"09/12/2026","mes":"12-2026","at":"AT106","fonte":"Medição simulada","segundos":476,"processado":68,"naoProcessado":4,"processando":1,"fila":0,"total":73,"finalizados":72,"taxaProcessamento":94.44444444444444,"taxaExcecao":5.555555555555555},{"data":"09/12/2026","mes":"12-2026","at":"AT107","fonte":"Medição simulada","segundos":568,"processado":71,"naoProcessado":0,"processando":1,"fila":0,"total":72,"finalizados":71,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"09/12/2026","mes":"12-2026","at":"AT108","fonte":"Medição simulada","segundos":666,"processado":74,"naoProcessado":1,"processando":1,"fila":0,"total":76,"finalizados":75,"taxaProcessamento":98.66666666666667,"taxaExcecao":1.3333333333333333},{"data":"09/12/2026","mes":"12-2026","at":"AT109","fonte":"Medição simulada","segundos":770,"processado":77,"naoProcessado":2,"processando":1,"fila":0,"total":80,"finalizados":79,"taxaProcessamento":97.46835443037975,"taxaExcecao":2.5316455696202533},{"data":"09/12/2026","mes":"12-2026","at":"AT110","fonte":"Medição simulada","segundos":880,"processado":80,"naoProcessado":3,"processando":1,"fila":0,"total":84,"finalizados":83,"taxaProcessamento":96.3855421686747,"taxaExcecao":3.6144578313253013},{"data":"09/12/2026","mes":"12-2026","at":"AT111","fonte":"Medição simulada","segundos":581,"processado":83,"naoProcessado":4,"processando":1,"fila":0,"total":88,"finalizados":87,"taxaProcessamento":95.40229885057471,"taxaExcecao":4.597701149425287},{"data":"09/12/2026","mes":"12-2026","at":"AT112","fonte":"Medição simulada","segundos":688,"processado":86,"naoProcessado":0,"processando":1,"fila":0,"total":87,"finalizados":86,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"10/12/2026","mes":"12-2026","at":"AT101","fonte":"Medição simulada","segundos":385,"processado":55,"naoProcessado":0,"processando":1,"fila":1,"total":57,"finalizados":55,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"10/12/2026","mes":"12-2026","at":"AT102","fonte":"Medição simulada","segundos":464,"processado":58,"naoProcessado":1,"processando":1,"fila":1,"total":61,"finalizados":59,"taxaProcessamento":98.30508474576271,"taxaExcecao":1.694915254237288},{"data":"10/12/2026","mes":"12-2026","at":"AT103","fonte":"Medição simulada","segundos":549,"processado":61,"naoProcessado":2,"processando":1,"fila":1,"total":65,"finalizados":63,"taxaProcessamento":96.82539682539682,"taxaExcecao":3.1746031746031744},{"data":"10/12/2026","mes":"12-2026","at":"AT104","fonte":"Medição simulada","segundos":640,"processado":64,"naoProcessado":3,"processando":1,"fila":1,"total":69,"finalizados":67,"taxaProcessamento":95.5223880597015,"taxaExcecao":4.477611940298507},{"data":"10/12/2026","mes":"12-2026","at":"AT105","fonte":"Medição simulada","segundos":737,"processado":67,"naoProcessado":4,"processando":1,"fila":1,"total":73,"finalizados":71,"taxaProcessamento":94.36619718309859,"taxaExcecao":5.633802816901408},{"data":"10/12/2026","mes":"12-2026","at":"AT106","fonte":"Medição simulada","segundos":490,"processado":70,"naoProcessado":0,"processando":1,"fila":1,"total":72,"finalizados":70,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"10/12/2026","mes":"12-2026","at":"AT107","fonte":"Medição simulada","segundos":584,"processado":73,"naoProcessado":1,"processando":1,"fila":1,"total":76,"finalizados":74,"taxaProcessamento":98.64864864864865,"taxaExcecao":1.3513513513513513},{"data":"10/12/2026","mes":"12-2026","at":"AT108","fonte":"Medição simulada","segundos":684,"processado":76,"naoProcessado":2,"processando":1,"fila":1,"total":80,"finalizados":78,"taxaProcessamento":97.43589743589743,"taxaExcecao":2.5641025641025643},{"data":"10/12/2026","mes":"12-2026","at":"AT109","fonte":"Medição simulada","segundos":790,"processado":79,"naoProcessado":3,"processando":1,"fila":1,"total":84,"finalizados":82,"taxaProcessamento":96.34146341463415,"taxaExcecao":3.658536585365854},{"data":"10/12/2026","mes":"12-2026","at":"AT110","fonte":"Medição simulada","segundos":902,"processado":82,"naoProcessado":4,"processando":1,"fila":1,"total":88,"finalizados":86,"taxaProcessamento":95.34883720930233,"taxaExcecao":4.651162790697675},{"data":"10/12/2026","mes":"12-2026","at":"AT111","fonte":"Medição simulada","segundos":595,"processado":85,"naoProcessado":0,"processando":1,"fila":1,"total":87,"finalizados":85,"taxaProcessamento":100.0,"taxaExcecao":0.0},{"data":"10/12/2026","mes":"12-2026","at":"AT112","fonte":"Medição simulada","segundos":704,"processado":88,"naoProcessado":1,"processando":1,"fila":1,"total":91,"finalizados":89,"taxaProcessamento":98.87640449438203,"taxaExcecao":1.1235955056179776}]};
"use strict";
const MASTER_PROMPT = "DEMONSTRAÇÃO PÚBLICA — ESPECIFICAÇÃO ILUSTRATIVA\nSem dados, integrações, credenciais ou processos empresariais.";
const VERSION = {portal:"3.4.46-demo.1",prompt:"demo",updatedAtLabel:"11/12/2026"};
const icons = {
  menu: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  search:
    '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  home: '<svg viewBox="0 0 24 24"><path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  bot: '<svg viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="13" rx="3"/><path d="M12 3v4M8 12h.01M16 12h.01M8 16h8"/></svg>',
  agent: '<svg viewBox="0 0 24 24"><path d="M12 3v3M5.6 6.2l2.1 2.1M18.4 6.2l-2.1 2.1"/><rect x="4" y="8" width="16" height="12" rx="4"/><circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/><path d="M9 17h6"/></svg>',
  flow: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="6" rx="1"/><rect x="14" y="15" width="7" height="6" rx="1"/><path d="M6.5 9v4h11v2"/></svg>',
  portfolio: '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2"/></svg>',
  support: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="m5.6 5.6 4.3 4.3M14.1 14.1l4.3 4.3M18.4 5.6l-4.3 4.3M9.9 14.1l-4.3 4.3"/></svg>',
  operation: '<svg viewBox="0 0 24 24"><path d="M4 18a8 8 0 1 1 16 0"/><path d="m12 14 4-4M7 18h10"/><circle cx="12" cy="18" r="1"/></svg>',
  incident: '<svg viewBox="0 0 24 24"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg>',
  request: '<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M8 10h8M8 14h8M8 18h5"/></svg>',
  infrastructure: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="6" height="5" rx="1"/><rect x="15" y="3" width="6" height="5" rx="1"/><rect x="9" y="16" width="6" height="5" rx="1"/><path d="M6 8v4h12V8M12 12v4"/></svg>',
  management: '<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/><path d="m3 7 6-4 6 6 6-5"/></svg>',
  monitoring: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="m6 12 3-3 3 5 3-4 3 2M9 22h6M12 18v4"/></svg>',
  indicators: '<svg viewBox="0 0 24 24"><path d="M4 20V11M10 20V5M16 20v-7M22 20H2"/><path d="m4 7 6-4 6 6 5-4"/></svg>',
  governance: '<svg viewBox="0 0 24 24"><path d="M12 3 20 6v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6z"/><path d="m8.5 12 2.3 2.3 4.8-5"/></svg>',
  valueSystem: '<svg viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></svg>',
  responsible: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="4"/><path d="M2 21v-2a6 6 0 0 1 11-3.3"/><path d="m15 18 2 2 4-5"/></svg>',
  database: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5z"/><path d="M4 6.5v13"/></svg>',
  file: '<svg viewBox="0 0 24 24"><path d="M6 2h8l4 4v16H6z"/><path d="M14 2v5h5M9 13h6M9 17h6"/></svg>',
  server:
    '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01"/></svg>',
  users:
    '<svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  settings:
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.08A1.7 1.7 0 0 0 9 19.37a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.63 15 1.7 1.7 0 0 0 3.08 14H3v-4h.08A1.7 1.7 0 0 0 4.63 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.63a1.7 1.7 0 0 0 1-1.55V3h4v.08A1.7 1.7 0 0 0 15 4.63a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.37 9a1.7 1.7 0 0 0 1.55 1H21v4h-.08A1.7 1.7 0 0 0 19.4 15z"/></svg>',
  info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
  history:
    '<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/></svg>',
  code: '<svg viewBox="0 0 24 24"><path d="m8 9-3 3 3 3M16 9l3 3-3 3M14 5l-4 14"/></svg>',
  moon: '<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>',
  sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/></svg>',
  help: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 1 1 4.8 2.4c-1.1.8-1.9 1.2-1.9 2.6M12 18h.01"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/></svg>',
  external:
    '<svg viewBox="0 0 24 24"><path d="M14 3h7v7M10 14 21 3M21 14v7H3V3h7"/></svg>',
  chev: '<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
  grid: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
  list: '<svg viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
  copy: '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 9V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h4"/></svg>',
};
const I = (n) =>
  `<span class="icon" aria-hidden="true">${icons[n] || icons.info}</span>`;
const AUTOMATION_MOCKS = DEMO_FIXTURES.portfolio;
const PORTFOLIO_POWER_AUTOMATE_CONFIG = Object.freeze({endpoint:null});
const PORTFOLIO_CACHE_KEY = "chapter-public-demo-portfolio";
const PORTFOLIO_LAST_UPDATE_KEY = "chapter-public-demo-portfolio-date";
const PORTFOLIO_FIELDS = Object.freeze([
  "id",
  "codigo",
  "nomeDev",
  "automacao",
  "processo",
  "macroProcesso",
  "subprocesso",
  "descricao",
  "area",
  "solucao",
  "status",
  "etapa",
  "progresso",
  "complexidade",
  "frequencia",
  "acessoNecessario",
  "tipoAutomacao",
  "empresa",
  "qtdBots",
  "tempoExecucao",
  "volumeTransacoes",
  "duracaoTarefa",
  "versaoAtual",
  "dataCriacaoAutomacao",
  "dataImplantacao",
  "responsaveisFuncionais",
  "coordenadores",
  "gerente",
  "equipeTecnica",
  "arquiteto",
  "scoreUrl",
  "linkDadosDemonstrativos",
  "linkRelacionado",
  "arquivoReferenciaDemo",
  "criadoEm",
  "modificadoEm",
  "fluxoMermaid",
  "vm",
  "aplicacoes",
]);
const PROCESS_HIERARCHY_FIELDS = Object.freeze([
  "macroProcesso",
  "processo",
  "subprocesso",
]);
const PORTFOLIO_PERSON_FIELDS = Object.freeze([
  "responsaveisFuncionais",
  "coordenadores",
  "gerente",
  "equipeTecnica",
  "arquiteto",
]);
const PORTFOLIO_SOURCE_CONFIG = Object.freeze({"id": "portfolio", "domain": "portfolio", "label": "Catálogo de Automações", "sourceName": "Dados demonstrativos locais", "queryName": "Amostra de portfólio", "category": "Portfólio", "type": "JSON local", "purpose": "Catálogo ilustrativo com relações internas fictícias.", "entity": "Automações e Agentes", "screen": "Portfólio", "provider": "Provedor local", "service": "AutomationService", "official": false, "environment": "Demonstração", "keyField": "Código AT", "contract": "Dados simulados", "notes": "Sem acesso a sistemas reais.", "fields": []});
function clonePortfolioValue(value) {
  if (value === null || value === undefined) return null;
  if (Array.isArray(value)) return value.map(clonePortfolioValue);
  if (typeof value === "object")
    return Object.fromEntries(
      Object.entries(value)
        .filter(
          ([key]) =>
            !["senha", "password", "login", "token", "secret", "sig"].includes(
              String(key || "")
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .trim()
                .toLowerCase(),
            ),
        )
        .map(([key, item]) => [key, clonePortfolioValue(item)]),
    );
  return value;
}
function optionalString(value) {
  if (value === null || value === undefined) return null;
  const result = String(value).trim();
  return result || null;
}
const SAFE_MERMAID_BR_PATTERN = /<br\s*\/?\s*>/gi;
function normalizeMermaidLabelBreaks(source) {
  let output = "",
    index = 0;
  while (index < source.length) {
    if (source[index] !== '"') {
      output += source[index++];
      continue;
    }
    let end = index + 1;
    while (end < source.length) {
      if (source[end] === '"' && source[end - 1] !== "\\") break;
      end++;
    }
    if (end >= source.length) {
      output += source.slice(index);
      break;
    }
    const label = source.slice(index + 1, end);
    if (/<br\s*\/?\s*>/i.test(label)) {
      const converted = label.replace(SAFE_MERMAID_BR_PATTERN, "\n"),
        markdown =
          converted.startsWith("`") && converted.endsWith("`")
            ? converted
            : `\`${converted}\``;
      output += `"${markdown}"`;
    } else output += source.slice(index, end + 1);
    index = end + 1;
  }
  const wrap = (label) =>
    `"\`${label.replace(SAFE_MERMAID_BR_PATTERN, "\n")}\`"`;
  output = output
    .replace(
      /\[([^\]\n"'`]*?<br\s*\/?\s*>[^\]\n"'`]*)\]/gi,
      (_, label) => `[${wrap(label)}]`,
    )
    .replace(
      /\(([^)\n"'`]*?<br\s*\/?\s*>[^)\n"'`]*)\)/gi,
      (_, label) => `(${wrap(label)})`,
    )
    .replace(
      /\{([^}\n"'`]*?<br\s*\/?\s*>[^}\n"'`]*)\}/gi,
      (_, label) => `{${wrap(label)}}`,
    );
  return output;
}
function normalizeMermaidSource(value) {
  if (value === null || value === undefined) return null;
  let normalized = String(value)
    .replace(/\r\n?/g, "\n")
    .replace(/\u00A0/g, " ")
    .replace(/[\uFEFF\u200B\u200C\u200D\u2060]/g, "");
  normalized = normalizeMermaidLabelBreaks(normalized)
    .split("\n")
    .map((line) => line.replace(/[ \t]+$/g, ""))
    .join("\n")
    .replace(/^(?:[ \t]*\n)+|(?:\n[ \t]*)+$/g, "");
  return normalized || null;
}
function normalizePortfolioPeople(value) {
  const items =
    value === null || value === undefined
      ? []
      : Array.isArray(value)
        ? value
        : [value];
  return items
    .filter((item) => item !== null && item !== undefined && item !== "")
    .map((item) => {
      if (typeof item === "string") return { name: item, email: null };
      const clean = clonePortfolioValue(item),
        name = optionalString(
          item.nome ??
            item.Nome ??
            item.nomeCompleto ??
            item.name ??
            item.displayName ??
            item.DisplayName ??
            item.title ??
            item.Title,
        ),
        email = optionalString(
          item.email ??
            item.mail ??
            item.userPrincipalName ??
            item.UserPrincipalName ??
            item.Email,
        );
      return { ...clean, name, email };
    });
}
const INVALID_PORTFOLIO_CHOICE_SENTINEL =
  /^(?:\s*\[object\s+Object\]\s*)(?:[,;]\s*\[object\s+Object\]\s*)*$/i;
function isSerializedPortfolioChoice(value) {
  return typeof value === "string" && /\[object\s+Object\]/i.test(value);
}
function normalizePortfolioChoiceValues(value) {
  const values = [];
  function visit(item) {
    if (item === null || item === undefined || item === "") return;
    if (Array.isArray(item)) {
      item.forEach(visit);
      return;
    }
    if (typeof item === "object") {
      const candidate =
        item.Value ??
        item.value ??
        item.label ??
        item.Label ??
        item.title ??
        item.Title ??
        item.name ??
        item.Name;
      if (candidate !== undefined) {
        visit(candidate);
        return;
      }
      for (const key of ["results", "items", "choices", "values"])
        if (Array.isArray(item[key])) {
          visit(item[key]);
          return;
        }
      return;
    }
    const text = String(item)
      .replace(/\u00A0/g, " ")
      .trim();
    if (!text || INVALID_PORTFOLIO_CHOICE_SENTINEL.test(text)) return;
    if (
      (text.startsWith("[") && text.endsWith("]")) ||
      (text.startsWith("{") && text.endsWith("}"))
    ) {
      try {
        visit(JSON.parse(text));
        return;
      } catch (_) {}
    }
    if (text.includes(";#")) {
      text.split(";#").forEach(visit);
      return;
    }
    values.push(text);
  }
  visit(value);
  const unique = new Map();
  for (const item of values) {
    const key = item
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
    if (!unique.has(key)) unique.set(key, item);
  }
  return [...unique.values()];
}
function normalizePortfolioVmReferences(value) {
  const references = [];
  function add(id, name) {
    const normalizedName = optionalString(name);
    if (!normalizedName || /^\[object\s+Object\]$/i.test(normalizedName))
      return;
    references.push({
      id:
        id === null || id === undefined || id === ""
          ? null
          : /^\d+$/.test(String(id).trim())
            ? Number(String(id).trim())
            : String(id).trim(),
      name: normalizedName,
      value: normalizedName,
    });
  }
  function visit(item) {
    if (item === null || item === undefined || item === "") return;
    if (Array.isArray(item)) {
      item.forEach(visit);
      return;
    }
    if (typeof item === "object") {
      const candidate =
          item.Value ??
          item.value ??
          item.nomeVM ??
          item.nome ??
          item.name ??
          item.Name ??
          item.Title ??
          item.title,
        id = item.Id ?? item.ID ?? item.id ?? null;
      if (
        candidate !== undefined &&
        candidate !== null &&
        typeof candidate !== "object"
      ) {
        add(id, candidate);
        return;
      }
      for (const key of [
        "results",
        "items",
        "values",
        "choices",
        "data",
        "vm",
        "VM",
      ])
        if (item[key] !== undefined && item[key] !== null) {
          visit(item[key]);
          return;
        }
      return;
    }
    const text = String(item)
      .replace(/\u00A0/g, " ")
      .trim();
    if (!text || /^\[object\s+Object\]$/i.test(text)) return;
    if (
      (text.startsWith("[") && text.endsWith("]")) ||
      (text.startsWith("{") && text.endsWith("}"))
    ) {
      try {
        visit(JSON.parse(text));
        return;
      } catch (_) {}
    }
    if (text.includes(";#")) {
      const parts = text
        .split(";#")
        .map((part) => part.trim())
        .filter(Boolean);
      for (let index = 0; index < parts.length; index++) {
        if (/^\d+$/.test(parts[index]) && parts[index + 1]) {
          add(parts[index], parts[index + 1]);
          index++;
        } else add(null, parts[index]);
      }
      return;
    }
    const legacyParts = text
      .split(/[\r\n,|;]+/)
      .map((part) => part.trim())
      .filter(Boolean);
    if (legacyParts.length > 1) {
      legacyParts.forEach((part) => add(null, part));
      return;
    }
    add(null, text);
  }
  visit(value);
  const unique = new Map();
  for (const reference of references) {
    const key = normalizeFieldName(reference.name).replace(/\s+/g, "");
    if (!unique.has(key)) unique.set(key, reference);
  }
  return [...unique.values()];
}
function automationSolutions(a) {
  return normalizePortfolioChoiceValues(a?.solucao ?? a?.solution);
}
function automationSolutionsText(a, separator = ", ") {
  return automationSolutions(a).join(separator);
}
function normalizePortfolioRecord(record, index) {
  if (!record || typeof record !== "object" || Array.isArray(record))
    throw new Error(`PORTFOLIO_RECORD_${index}_INVALID`);
  const raw = {};
  for (const field of PORTFOLIO_FIELDS)
    raw[field] = PORTFOLIO_PERSON_FIELDS.includes(field)
      ? normalizePortfolioPeople(record[field])
      : field === "solucao"
        ? normalizePortfolioChoiceValues(record[field])
        : field === "vm"
          ? normalizePortfolioVmReferences(record.vm ?? record.VM)
          : field === "aplicacoes"
            ? normalizePortfolioChoiceValues(
                record.aplicacoes ??
                  record.Aplicacoes ??
                  record.sistemasUtilizados ??
                  record.SistemasUtilizados ??
                  record.Sistemas_x0020_utilizados,
              )
            : clonePortfolioValue(record[field] ?? null);
  const stable = optionalString(
    raw.id ?? raw.codigo ?? raw.automacao ?? raw.nomeDev,
  );
  if (!stable) throw new Error(`PORTFOLIO_RECORD_${index}_IDENTIFIER_MISSING`);
  const code = optionalString(raw.codigo),
    fluxoMermaidOriginal =
      raw.fluxoMermaid === null || raw.fluxoMermaid === undefined
        ? null
        : String(raw.fluxoMermaid),
    fluxoMermaidNormalized = normalizeMermaidSource(fluxoMermaidOriginal);
  return {
    ...raw,
    fluxoMermaid: fluxoMermaidOriginal,
    fluxoMermaidNormalized,
    id: optionalString(raw.id) || `portfolio-${index + 1}`,
    code,
    name: optionalString(raw.automacao ?? raw.nomeDev),
    desc: optionalString(raw.descricao),
    area: optionalString(raw.area),
    solution: raw.solucao,
    status: optionalString(raw.status),
    process: optionalString(raw.processo),
    product: optionalString(raw.empresa),
    tech: optionalString(raw.tipoAutomacao),
    version: optionalString(raw.versaoAtual),
    review: optionalString(raw.modificadoEm),
    stage: optionalString(raw.etapa),
    progress: raw.progresso,
    source: "portfolio-flow",
  };
}
function automationKey(a) {
  return String(
    a?.source === "portfolio-flow"
      ? (a?.id ?? a?.code ?? a?.name ?? "")
      : (a?.code ?? a?.id ?? a?.name ?? ""),
  );
}
function automationDisplayCode(a) {
  const code = optionalString(a?.code);
  if (!code) return "Sem código";
  return /^AT/i.test(code) ? code : `AT${code}`;
}
function automationTitle(a) {
  return optionalString(a?.name ?? a?.nomeDev) || "Automação sem nome";
}
function isAgentAutomation(a) {
  return normalizePortfolioChoiceValues(a?.tipoAutomacao ?? a?.tech).some(
    (value) => normalizeFieldName(value) === "ia",
  );
}
function automationCatalogItems() {
  return automations.filter((item) => !isAgentAutomation(item));
}
function agentCatalogItems() {
  return automations.filter(isAgentAutomation);
}
function automationPeople(a) {
  const groups = [
    ["responsaveisFuncionais", "Funcional", "Responsável funcional"],
    ["coordenadores", "Funcional", "Coordenação"],
    ["gerente", "Funcional", "Gerência"],
    ["equipeTecnica", "Técnico", "Equipe técnica"],
    ["arquiteto", "Técnico", "Arquitetura"],
  ];
  return groups.flatMap(([field, group, role]) =>
    (Array.isArray(a?.[field]) ? a[field] : []).map((person) => ({
      ...person,
      name: optionalString(person.name) || "Pessoa sem nome",
      email: optionalString(person.email),
      group,
      role,
      area: a.area || null,
      duty: null,
      channel: null,
      autos: [automationKey(a)],
    })),
  );
}
function portfolioOwner(a) {
  return (
    automationPeople(a).find((person) => person.group === "Funcional")?.name ||
    null
  );
}
function formatSourceDate(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? String(value)
    : date.toLocaleDateString("pt-BR");
}
class PortfolioPowerAutomateProvider { constructor(config){this.config=config;} async list(){return {rows:DEMO_FIXTURES.portfolio.map(normalizePortfolioRecord),updatedAt:"2026-12-10T10:00:00Z",warnings:[]};} }
class PortfolioSnapshotStore { load() {return null;} save() {} }
class AutomationService {
  constructor(provider, fallback, store) {
    this.provider = provider;
    this.fallback = fallback;
    this.store = store;
    this.cachedUpdate = "";
    this.hasRealData = false;
  }
  initial() {
    const cached = this.store.load();
    if (cached?.rows?.length) {
      this.cachedUpdate = cached.updatedAt;
      this.hasRealData = true;
      return cached.rows;
    }
    return structuredClone(this.fallback);
  }
  async list() {
    return structuredClone(automations);
  }
  async get(key) {
    return structuredClone(
      automations.find((item) => automationKey(item) === String(key)),
    );
  }
  async refresh(current) {
    try {
      const result = await this.provider.list();
      this.store.save(result.rows, result.updatedAt);
      this.hasRealData = true;
      return {
        rows: result.rows,
        updatedAt: result.updatedAt,
        warnings: result.warnings || [],
        complete: true,
      };
    } catch (error) {
      return {
        rows: current.length ? current : this.initial(),
        updatedAt: "",
        warnings: [],
        errorCode: optionalString(error?.message),
        complete: false,
      };
    }
  }
}
const portfolioAutomationService = new AutomationService(new PortfolioPowerAutomateProvider(PORTFOLIO_POWER_AUTOMATE_CONFIG),AUTOMATION_MOCKS,new PortfolioSnapshotStore()); portfolioAutomationService.hasRealData = true;
let automations = DEMO_FIXTURES.portfolio.map(normalizePortfolioRecord);
let processes = [];
let systems = [];
let people = [];
let automationSystems = [];
let automationBaseUsers = [];
let automationGovernance = [];
let automationDependencies = [];
let automationChanges = [];
const systemNames = [];
let systemCatalog = [];

const VM_SOURCE_CONFIGS = [{"id": "prod", "domain": "virtualMachines", "label": "Máquinas Virtuais · Produção", "sourceName": "Inventário demonstrativo local", "queryName": "Inventário fictício", "category": "Máquinas Virtuais · Produção", "type": "JSON local", "purpose": "Exibir hosts inventados de laboratório.", "entity": "Máquinas Virtuais", "screen": "Infraestrutura", "provider": "Provedor local", "service": "VirtualMachineService", "keyField": "Nome VM", "official": false, "environment": "Produção", "expected": 3, "snapshotAsOf": "08/12/2026", "userField": "Usuário / Perfil", "contract": "Dados simulados", "notes": "IPs da faixa reservada para documentação.", "fields": ["Nome VM", "Usuário / Perfil", "Situação", "OS", "IP", "Ambiente"]}, {"id": "dev", "domain": "virtualMachines", "label": "Máquinas Virtuais · Desenvolvimento", "sourceName": "Inventário demonstrativo local", "queryName": "Inventário fictício", "category": "Máquinas Virtuais · Desenvolvimento", "type": "JSON local", "purpose": "Exibir hosts inventados de laboratório.", "entity": "Máquinas Virtuais", "screen": "Infraestrutura", "provider": "Provedor local", "service": "VirtualMachineService", "keyField": "Nome VM", "official": false, "environment": "Desenvolvimento", "expected": 2, "snapshotAsOf": "08/12/2026", "userField": "Usuário / Perfil", "contract": "Dados simulados", "notes": "IPs da faixa reservada para documentação.", "fields": ["Nome VM", "Usuário / Perfil", "Situação", "OS", "IP", "Ambiente"]}];
const SUSTENTACAO_POWER_AUTOMATE_CONFIG = Object.freeze({endpoint:null});
const SUSTENTACAO_CACHE_KEY = "chapter-public-demo-tickets";
const SUSTENTACAO_LAST_UPDATE_KEY = "chapter-public-demo-ticket-date";
const SUSTENTACAO_SNAPSHOT_UPDATED_AT = "2026-12-10T10:00:00Z";
const SUSTENTACAO_SOURCE_CONFIG = Object.freeze({"id": "sustentacao-jira", "domain": "sustentacao", "label": "Sustentação", "sourceName": "Dados demonstrativos locais", "queryName": "Tickets simulados", "type": "JSON local", "purpose": "Incidentes e requisições fictícios.", "entity": "Tickets de exemplo", "screen": "Sustentação", "provider": "Provedor local", "service": "SustentacaoService", "official": false, "environment": "Demonstração", "keyField": "Ticket", "contract": "Dados simulados", "notes": "Sem abertura real de tickets.", "fields": []});
const SUPPORT_DEMO_TICKETS = DEMO_FIXTURES.support;
const PROCESS_SOURCE_POWER_AUTOMATE_CONFIG = Object.freeze({endpoint:null});
const PROCESS_SOURCE_LAST_UPDATE_KEY = "chapter-public-demo-process-date";
const PROCESS_DATA_SOURCE_CONFIG = Object.freeze({"id": "process-data", "domain": "processData", "label": "Hierarquia de Processos", "sourceName": "Dados demonstrativos locais", "queryName": "Processos simulados", "type": "JSON local", "purpose": "Hierarquia inventada.", "entity": "Processos", "screen": "Gestão / Sistema de valor", "provider": "Provedor local", "service": "ProcessSourceService", "official": false, "environment": "Demonstração", "keyField": "Processo", "contract": "Dados simulados", "notes": "Sem origem corporativa.", "fields": []});
function repairProcessEncoding(value) {
  const text = String(value ?? "");
  if (!/[ÃÂâ]/.test(text)) return text;
  try {
    const bytes = Uint8Array.from(
        Array.from(text, (char) => char.charCodeAt(0) & 255),
      ),
      fixed = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return fixed && !fixed.includes("�") ? fixed : text;
  } catch (_) {
    return text;
  }
}
function processSourceValue(value) {
  if (value === null || value === undefined) return "";
  if (Array.isArray(value))
    return value.map(processSourceValue).filter(Boolean).join("; ");
  if (typeof value === "object") {
    const preferred =
      value.displayName ??
      value.name ??
      value.title ??
      value.value ??
      value.label;
    if (preferred !== undefined) return processSourceValue(preferred);
    try {
      return JSON.stringify(value);
    } catch (_) {
      return String(value);
    }
  }
  const repaired = repairProcessEncoding(value);
  return repaired
    .replace(/^<FOLDER>/i, "")
    .replace(/<\/FOLDER>$/i, "")
    .trim();
}
const PROCESS_SOURCE_FIELD_MAP = Object.freeze({
  id: "ID",
  idMacroprocesso: "ID Macroprocesso",
  macroprocesso: "Macroprocesso",
  liderMacroprocesso: "Líder do Macroprocesso",
  idProcesso: "ID Processo",
  processo: "Processo",
  liderProcesso: "Líder do Processo",
  idSubprocesso: "ID Subprocesso",
  subprocesso: "Subprocesso",
  liderSubprocesso: "Líder do Subprocesso",
  ultimaAtualizacao: "Última atualização",
  link: "Link do item",
});
function normalizeProcessSourceRecord(record, index) {
  if (record === null || record === undefined) return null;
  if (typeof record !== "object" || Array.isArray(record))
    return { Registro: processSourceValue(record) };
  const normalized = {};
  for (const [key, value] of Object.entries(record)) {
    if (String(key).startsWith("@")) continue;
    normalized[PROCESS_SOURCE_FIELD_MAP[key] || String(key)] =
      processSourceValue(value);
  }
  return Object.keys(normalized).length ? normalized : null;
}
function unwrapProcessSourcePayload(value, depth = 0) {
  if (depth > 7) throw new Error("PROCESS_SOURCE_CONTRACT_INVALID");
  if (typeof value === "string") {
    const text = value.replace(/^﻿/, "").trim();
    if (!text) return [];
    try {
      return unwrapProcessSourcePayload(JSON.parse(text), depth + 1);
    } catch (error) {
      if (error?.message?.startsWith("PROCESS_SOURCE_")) throw error;
      throw new Error("PROCESS_SOURCE_CONTRACT_INVALID");
    }
  }
  if (Array.isArray(value)) return value;
  if (!value || typeof value !== "object")
    throw new Error("PROCESS_SOURCE_CONTRACT_INVALID");
  for (const key of [
    "data",
    "value",
    "processes",
    "processos",
    "items",
    "records",
    "body",
    "result",
  ])
    if (value[key] !== undefined)
      return unwrapProcessSourcePayload(value[key], depth + 1);
  const arrayEntry = Object.entries(value).find(([, candidate]) =>
    Array.isArray(candidate),
  );
  return arrayEntry ? arrayEntry[1] : [value];
}
function processSourceResponseDate(payload, rows) {
  const source =
      payload && typeof payload === "object" && !Array.isArray(payload)
        ? payload
        : {},
    rowDates = rows.map((row) => row["Última atualização"]).filter(Boolean),
    candidate =
      source.updatedAt ??
      source.ultimaAtualizacao ??
      source.DataConsulta ??
      source.dataConsulta ??
      source.timestamp ??
      source.date ??
      rowDates.sort().at(-1),
    parsed = candidate ? new Date(candidate) : null;
  return parsed && !Number.isNaN(parsed.getTime())
    ? parsed.toISOString()
    : new Date().toISOString();
}
class ProcessSourcePowerAutomateProvider { constructor(config){this.config=config;} async list(){return {rows:DEMO_FIXTURES.processes.map(normalizeProcessSourceRecord),updatedAt:"2026-12-10T10:00:00Z"};} }
class ProcessSourceService {
  constructor(provider) {
    this.provider = provider;
  }
  async refresh() {
    return this.provider.list();
  }
}
const processSourceService = new ProcessSourceService(
  new ProcessSourcePowerAutomateProvider(PROCESS_SOURCE_POWER_AUTOMATE_CONFIG),
);

const PROCESS_SOURCE_SNAPSHOT = DEMO_FIXTURES.processes;
let processSourceRows = PROCESS_SOURCE_SNAPSHOT.map(
  normalizeProcessSourceRecord,
).filter(Boolean);
const DOCUMENT_POWER_AUTOMATE_CONFIG = Object.freeze({endpoint:null});
const DOCUMENT_CACHE_KEY = "chapter-public-demo-documents";
const DOCUMENT_LAST_UPDATE_KEY = "chapter-public-demo-doc-date";
const DOCUMENT_FIELDS = Object.freeze(["nome","caminho","caminhoCompleto","ehPasta","ultimaAtualizacao","url"]);
const DOCUMENT_SOURCE_CONFIG = Object.freeze({"id": "automation-documents", "domain": "documents", "label": "Documentação das Automações", "sourceName": "Dados demonstrativos locais", "queryName": "Documentos simulados", "type": "JSON local", "purpose": "Estrutura de pastas e arquivos fictícios.", "entity": "Documentação", "screen": "Portfólio / Automação", "provider": "Provedor local", "service": "DocumentService", "official": false, "environment": "Demonstração", "keyField": "Código AT", "contract": "Dados simulados", "notes": "Itens apenas ilustrativos, sem download real.", "fields": []});
function repairDocumentEncoding(value) {
  const text = String(value ?? "");
  if (!/[ÃÂâ]/.test(text)) return text;
  try {
    const bytes = Uint8Array.from(
        [...text].map((char) => char.charCodeAt(0) & 255),
      ),
      decoded = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return decoded.includes("\uFFFD") ? text : decoded;
  } catch (_) {
    return text;
  }
}
function documentValue(value) {
  if (value === null || value === undefined) return "";
  if (typeof value === "object")
    return documentValue(
      value.Value ?? value.value ?? value.Name ?? value.name ?? "",
    );
  return repairDocumentEncoding(String(value)).trim();
}
function documentBoolean(value) {
  if (typeof value === "boolean") return value;
  const normalized = normalizeFieldName(documentValue(value));
  return normalized === "true" || normalized === "sim" || normalized === "1";
}
function safeDocumentUrl(value) {
  const text = documentValue(value);
  if (!text) return "";
  try {
    const url = new URL(text, window.location.href);
    return url.protocol === "https:" ? url.href : "";
  } catch (_) {
    return "";
  }
}
function documentAutomationCode(value) {
  const path = documentValue(value).replace(/\\/g, "/"),
    match = path.match(/(?:^|\/)(AT\d{2,})(?:\/|$)/i);
  return match ? match[1].toUpperCase() : "";
}
function normalizeDocumentRecord(record, index) {
  if (!record || typeof record !== "object" || Array.isArray(record))
    return null;
  const nome = documentValue(record.nome ?? record.name ?? record["{Name}"]),
    caminho = documentValue(
      record.caminho ?? record.path ?? record["{Path}"],
    ).replace(/\\/g, "/"),
    caminhoCompleto = documentValue(
      record.caminhoCompleto ??
        record.fullPath ??
        record["{FullPath}"] ??
        [caminho, nome].filter(Boolean).join("/"),
    ).replace(/\\/g, "/"),
    ehPasta = documentBoolean(
      record.ehPasta ?? record.isFolder ?? record["{IsFolder}"],
    ),
    ultimaAtualizacao = documentValue(
      record.ultimaAtualizacao ?? record.modified ?? record.Modified,
    ),
    url = safeDocumentUrl(record.url ?? record.link ?? record["{Link}"]),
    codigo = documentAutomationCode(caminhoCompleto || caminho);
  if (!nome || !caminhoCompleto || !codigo) return null;
  return {
    id: `document-${index}-${codigo}-${normalizeFieldName(caminhoCompleto)}`,
    nome,
    caminho,
    caminhoCompleto,
    ehPasta,
    ultimaAtualizacao,
    url,
    codigo,
  };
}
function unwrapDocumentPayload(value, depth = 0) {
  if (depth > 7) throw new Error("DOCUMENT_CONTRACT_INVALID");
  if (typeof value === "string") {
    const text = value.replace(/^﻿/, "").trim();
    if (!text) return { raw: [], meta: {} };
    try {
      return unwrapDocumentPayload(JSON.parse(text), depth + 1);
    } catch (error) {
      if (error?.message?.startsWith?.("DOCUMENT_")) throw error;
      throw new Error("DOCUMENT_RESPONSE_INVALID_JSON");
    }
  }
  if (Array.isArray(value)) return { raw: value, meta: {} };
  if (!value || typeof value !== "object")
    throw new Error("DOCUMENT_CONTRACT_INVALID");
  for (const key of [
    "data",
    "rows",
    "items",
    "value",
    "body",
    "result",
    "output",
  ])
    if (value[key] !== undefined && value[key] !== null) {
      try {
        const nested = unwrapDocumentPayload(value[key], depth + 1);
        return { raw: nested.raw, meta: { ...value, ...nested.meta } };
      } catch (error) {
        if (
          [
            "DOCUMENT_CONTRACT_INVALID",
            "DOCUMENT_RESPONSE_INVALID_JSON",
          ].includes(error?.message)
        )
          continue;
        throw error;
      }
    }
  throw new Error("DOCUMENT_CONTRACT_INVALID");
}
function documentResponseDate(meta) {
  const candidate =
    meta?.updatedAt ?? meta?.lastUpdated ?? meta?.timestamp ?? meta?.date;
  const date = candidate ? new Date(candidate) : null;
  return date && !Number.isNaN(date.getTime())
    ? date.toISOString()
    : new Date().toISOString();
}
class LocalDocumentSnapshotStore { load() {return null;} save() {} }
class DocumentPowerAutomateProvider { constructor(config){this.config=config;} async list(){return {rows:DEMO_FIXTURES.documents.map(normalizeDocumentRecord).filter(Boolean),updatedAt:"2026-12-10T10:00:00Z"};} }
class DocumentService {
  constructor(provider, store) {
    this.provider = provider;
    this.store = store;
    const cached = store.load();
    this.cachedRows = cached?.rows || [];
    this.cachedUpdate = cached?.updatedAt || "";
    this.hasSnapshot = Boolean(cached?.hasSnapshot);
  }
  initial() {
    return structuredClone(this.cachedRows);
  }
  async refresh() {
    const result = await this.provider.list(),
      unique = new Map();
    for (const row of result.rows)
      unique.set(normalizeFieldName(row.caminhoCompleto), row);
    const rows = [...unique.values()].sort(
      (a, b) =>
        a.codigo.localeCompare(b.codigo, "pt-BR") ||
        a.caminhoCompleto.localeCompare(b.caminhoCompleto, "pt-BR"),
    );
    this.store.save(rows, result.updatedAt);
    this.cachedRows = rows;
    this.cachedUpdate = result.updatedAt;
    this.hasSnapshot = true;
    return { rows, updatedAt: result.updatedAt };
  }
}
const documentService = new DocumentService(new DocumentPowerAutomateProvider(DOCUMENT_POWER_AUTOMATE_CONFIG),new LocalDocumentSnapshotStore()); documentService.cachedRows = DEMO_FIXTURES.documents.map(normalizeDocumentRecord).filter(Boolean); documentService.hasSnapshot = true;
let automationDocuments = documentService.initial();
const APPLICATION_POWER_AUTOMATE_CONFIG = Object.freeze({endpoint:null});
const APPLICATION_CACHE_KEY = "chapter-public-demo-apps";
const APPLICATION_LAST_UPDATE_KEY = "chapter-public-demo-app-date";
const APPLICATION_FIELDS = Object.freeze([
  "IdAplicacao",
  "Nome",
  "Descricao",
  "Status",
  "LiderTI",
  "LiderNegocio",
  "Macroprocesso",
  "ProcessoNegocio",
  "TipoAplicacao",
  "TipoImplantacao",
  "Fabricante",
  "ProvedorSuporte",
]);
const APPLICATION_SOURCE_CONFIG = Object.freeze({"id": "applications", "domain": "applications", "label": "Aplicações", "sourceName": "Dados demonstrativos locais", "queryName": "Inventário simulado", "type": "JSON local", "purpose": "Inventário de aplicações fictícias.", "entity": "Aplicações", "screen": "Infraestrutura", "provider": "Provedor local", "service": "ApplicationService", "official": false, "environment": "Demonstração", "keyField": "ID de aplicativo", "contract": "Dados simulados", "notes": "Sem consulta corporativa.", "fields": []});
function repairApplicationEncoding(value) {
  const text = String(value ?? "");
  if (!/[ÃÂâ]/.test(text)) return text;
  try {
    const bytes = Uint8Array.from(
        Array.from(text, (char) => char.charCodeAt(0) & 255),
      ),
      fixed = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return fixed && !fixed.includes("�") ? fixed : text;
  } catch (_) {
    return text;
  }
}
function applicationRawField(record, aliases) {
  if (!record || typeof record !== "object") return undefined;
  for (const alias of aliases)
    if (Object.prototype.hasOwnProperty.call(record, alias)) return record[alias];
  const wanted = new Set(aliases.map(normalizeFieldName));
  for (const [key, value] of Object.entries(record))
    if (wanted.has(normalizeFieldName(key))) return value;
  return undefined;
}
function applicationChoiceValues(value) {
  return normalizePortfolioChoiceValues(value)
    .map(repairApplicationEncoding)
    .map((item) => item.trim())
    .filter(Boolean);
}
function applicationScalar(value) {
  const values = applicationChoiceValues(value);
  return values[0] || "";
}
function applicationPeople(value) {
  return normalizePortfolioPeople(value).map((person) => ({
    ...person,
    name: repairApplicationEncoding(person.name || "").trim() || null,
    email: optionalString(person.email),
    department: optionalString(
      person.department ?? person.Department ?? person.area ?? person.Area,
    ),
    jobTitle: optionalString(
      person.jobTitle ?? person.JobTitle ?? person.title ?? person.Title,
    ),
  }));
}
function normalizeApplicationRecord(record, index) {
  if (!record || typeof record !== "object" || Array.isArray(record))
    throw new Error(`APPLICATION_RECORD_${index}_INVALID`);
  const IdAplicacao = applicationScalar(
      applicationRawField(record, ["IdAplicacao", "IdAplicacion", "idAplicacao"]),
    ),
    Nome = applicationScalar(
      applicationRawField(record, ["Nome", "NombreApp", "name", "Title"]),
    ),
    id = IdAplicacao || Nome;
  if (!id) throw new Error(`APPLICATION_RECORD_${index}_IDENTIFIER_MISSING`);
  return {
    id: String(id),
    IdAplicacao: IdAplicacao || null,
    Nome: Nome || null,
    Descricao:
      repairApplicationEncoding(
        applicationScalar(
          applicationRawField(record, ["Descricao", "Descripcion", "description"]),
        ),
      ).trim() || null,
    Status:
      applicationScalar(
        applicationRawField(record, [
          "Status",
          "EstadoDeLaAplicacion",
          "EstadoAplicacao",
        ]),
      ) || null,
    LiderTI: applicationPeople(
      applicationRawField(record, ["LiderTI", "LiderTi"]),
    ),
    LiderNegocio: applicationPeople(
      applicationRawField(record, [
        "LiderNegocio",
        "ResponsableNegocio",
        "ResponsavelNegocio",
      ]),
    ),
    Macroprocesso: applicationChoiceValues(
      applicationRawField(record, ["Macroprocesso", "Macroproceso"]),
    ),
    ProcessoNegocio: applicationChoiceValues(
      applicationRawField(record, [
        "ProcessoNegocio",
        "ProcesosNegocio",
        "ProcessosNegocio",
      ]),
    ),
    TipoAplicacao:
      applicationScalar(
        applicationRawField(record, ["TipoAplicacao", "TipoAplicacion"]),
      ) || null,
    TipoImplantacao:
      applicationScalar(
        applicationRawField(record, ["TipoImplantacao", "TipoDespliegue"]),
      ) || null,
    Fabricante:
      applicationScalar(applicationRawField(record, ["Fabricante"])) || null,
    ProvedorSuporte: applicationChoiceValues(
      applicationRawField(record, ["ProvedorSuporte", "ProveedorSoporte"]),
    ),
    source: "applications-flow",
  };
}
function unwrapApplicationPayload(value, depth = 0) {
  if (depth > 8) throw new Error("APPLICATION_CONTRACT_INVALID");
  if (typeof value === "string") {
    const text = value.trim();
    if (!text) throw new Error("APPLICATION_RESPONSE_EMPTY");
    try {
      return unwrapApplicationPayload(JSON.parse(text), depth + 1);
    } catch (error) {
      if (String(error?.message || "").startsWith("APPLICATION_")) throw error;
      throw new Error("APPLICATION_RESPONSE_INVALID_JSON");
    }
  }
  if (Array.isArray(value)) return { rows: value, meta: {} };
  if (!value || typeof value !== "object")
    throw new Error("APPLICATION_CONTRACT_INVALID");
  for (const key of ["data", "rows", "items", "value", "body", "result", "output"])
    if (value[key] !== undefined && value[key] !== null) {
      try {
        const nested = unwrapApplicationPayload(value[key], depth + 1);
        return { rows: nested.rows, meta: { ...value, ...nested.meta } };
      } catch (error) {
        if (
          [
            "APPLICATION_CONTRACT_INVALID",
            "APPLICATION_RESPONSE_INVALID_JSON",
            "APPLICATION_RESPONSE_EMPTY",
          ].includes(error?.message)
        )
          continue;
        throw error;
      }
    }
  throw new Error("APPLICATION_CONTRACT_INVALID");
}
function applicationResponseDate(meta) {
  const candidate =
      meta?.updatedAt ??
      meta?.lastUpdated ??
      meta?.timestamp ??
      meta?.date ??
      meta?.headers?.Date,
    date = candidate ? new Date(candidate) : null;
  return date && !Number.isNaN(date.getTime())
    ? date.toISOString()
    : new Date().toISOString();
}
class ApplicationPowerAutomateProvider { constructor(config){this.config=config;} async list(){return {rows:DEMO_FIXTURES.applications.map(normalizeApplicationRecord),updatedAt:"2026-12-10T10:00:00Z"};} }
class ApplicationSnapshotStore { load() {return null;} save() {} }
class ApplicationService {
  constructor(provider, store) {
    this.provider = provider;
    this.store = store;
    const cached = store.load();
    this.cachedRows = cached?.rows || [];
    this.cachedUpdate = cached?.updatedAt || "";
  }
  dedupe(rows) {
    const unique = new Map();
    for (const row of rows) {
      const key = normalizeFieldName(row.IdAplicacao || row.Nome);
      if (key && !unique.has(key)) unique.set(key, row);
    }
    return [...unique.values()].sort((a, b) =>
      String(a.Nome || a.IdAplicacao).localeCompare(
        String(b.Nome || b.IdAplicacao),
        "pt-BR",
      ),
    );
  }
  initial() {
    return this.dedupe(this.cachedRows);
  }
  async refresh() {
    const result = await this.provider.list(),
      rows = this.dedupe(result.rows);
    if (!this.provider.config.allowEmpty && !rows.length)
      throw new Error("APPLICATION_DATA_EMPTY");
    this.store.save(rows, result.updatedAt);
    this.cachedRows = rows;
    this.cachedUpdate = result.updatedAt;
    return { rows, updatedAt: result.updatedAt };
  }
}
const applicationService = new ApplicationService(new ApplicationPowerAutomateProvider(APPLICATION_POWER_AUTOMATE_CONFIG),new ApplicationSnapshotStore()); applicationService.cachedRows = DEMO_FIXTURES.applications.map(normalizeApplicationRecord);
let applications = applicationService.initial();


const PRODUCTIVITY_POWER_AUTOMATE_CONFIG = Object.freeze({endpoint:null});
const PRODUCTIVITY_CACHE_KEY = "chapter-public-demo-productivity";
const PRODUCTIVITY_LAST_UPDATE_KEY = "chapter-public-demo-prod-date";
const PRODUCTIVITY_FIELDS = Object.freeze([
  "data",
  "mes",
  "at",
  "fonte",
  "segundos",
  "processado",
  "naoProcessado",
  "processando",
  "fila",
  "total",
  "finalizados",
  "taxaProcessamento",
  "taxaExcecao",
]);
const PRODUCTIVITY_SOURCE_CONFIG = Object.freeze({"id": "productivity", "domain": "productivity", "label": "Produtividade", "sourceName": "Dados demonstrativos locais", "queryName": "Indicadores simulados", "type": "JSON local", "purpose": "Métricas com base em contagens inventadas.", "entity": "Produtividade por AT", "screen": "Gestão / Monitoramento", "provider": "Provedor local", "service": "ProductivityService", "official": false, "environment": "Demonstração", "keyField": "AT + data", "contract": "Dados simulados", "notes": "Métricas ilustrativas, não representam resultados operacionais.", "fields": []});
function productivityRawField(record, aliases) {
  if (!record || typeof record !== "object") return undefined;
  for (const alias of aliases)
    if (Object.prototype.hasOwnProperty.call(record, alias)) return record[alias];
  const wanted = new Set(aliases.map(normalizeFieldName));
  for (const [key, value] of Object.entries(record))
    if (wanted.has(normalizeFieldName(key))) return value;
  return undefined;
}
function productivityText(value) {
  if (value === null || value === undefined) return "";
  if (typeof value === "object")
    return String(value.Value ?? value.value ?? value.name ?? value.Title ?? "").trim();
  return String(value).trim();
}
function productivityNumber(value) {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  let text = String(value).trim().replace(/\s/g, "");
  if (!text) return null;
  if (/^-?\d{1,3}(\.\d{3})+,\d+$/.test(text))
    text = text.replace(/\./g, "").replace(",", ".");
  else if (/^-?\d+,\d+$/.test(text)) text = text.replace(",", ".");
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(text)) text = text.replace(/\./g, "");
  text = text.replace(/[^\d.-]/g, "");
  const number = Number(text);
  return Number.isFinite(number) ? number : null;
}
function productivityDateKey(value) {
  if (value === null || value === undefined || value === "") return "";
  const serial = productivityNumber(value);
  if (serial !== null && /^\d+(?:[.,]\d+)?$/.test(String(value).trim()) && serial > 20000 && serial < 100000) {
    const date = new Date(Math.round((serial - 25569) * 86400000));
    return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
  }
  const text = String(value).trim(), br = text.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})/);
  if (br) {
    const date = new Date(Date.UTC(Number(br[3]), Number(br[2]) - 1, Number(br[1])));
    return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
  }
  const date = new Date(text);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
}
function productivityMonthKey(monthValue, dateValue) {
  const dateKey = productivityDateKey(dateValue);
  if (dateKey) return dateKey.slice(0, 7);
  const text = productivityText(monthValue);
  if (!text) return "";
  const direct = text.match(/^(\d{4})[-\/]?(\d{1,2})$/);
  if (direct) return `${direct[1]}-${String(direct[2]).padStart(2, "0")}`;
  const reverse = text.match(/^(\d{1,2})[-\/](\d{4})$/);
  if (reverse) return `${reverse[2]}-${String(reverse[1]).padStart(2, "0")}`;
  const parsed = productivityDateKey(text);
  if (parsed) return parsed.slice(0, 7);
  const months = { janeiro: "01", fevereiro: "02", marco: "03", março: "03", abril: "04", maio: "05", junho: "06", julho: "07", agosto: "08", setembro: "09", outubro: "10", novembro: "11", dezembro: "12" }, normalized = normalizeFieldName(text), name = Object.keys(months).find((key) => normalized.includes(normalizeFieldName(key))), year = text.match(/20\d{2}/)?.[0];
  return name && year ? `${year}-${months[name]}` : text;
}
function productivityMetric(record, field, statusName) {
  const value = productivityNumber(productivityRawField(record, [field, field.toUpperCase()]));
  if (value !== null) return value;
  const status = normalizeFieldName(productivityRawField(record, ["status", "STATUS"]));
  return status && status === normalizeFieldName(statusName) ? 1 : 0;
}
function normalizeProductivityRecord(record, index) {
  if (!record || typeof record !== "object" || Array.isArray(record))
    throw new Error(`PRODUCTIVITY_RECORD_${index}_INVALID`);
  const data = productivityText(productivityRawField(record, ["data", "DATA", "date"])),
    mes = productivityText(productivityRawField(record, ["mes", "MES", "month"])),
    at = productivityText(productivityRawField(record, ["at", "AT", "automacao", "automation"])),
    fonte = productivityText(productivityRawField(record, ["fonte", "FONTE", "source"])),
    status = productivityText(productivityRawField(record, ["status", "STATUS"])),
    processado = productivityMetric(record, "processado", "processado"),
    naoProcessado = productivityMetric(record, "naoProcessado", "nao processado"),
    processando = productivityMetric(record, "processando", "processando"),
    fila = productivityMetric(record, "fila", "fila"),
    sourceTotal = productivityNumber(productivityRawField(record, ["total", "TOTAL"])),
    sourceFinalizados = productivityNumber(productivityRawField(record, ["finalizados", "FINALIZADOS"])),
    finalizados = sourceFinalizados !== null ? sourceFinalizados : processado + naoProcessado,
    total = sourceTotal !== null ? sourceTotal : finalizados + processando + fila,
    sourceTaxaProcessamento = productivityNumber(productivityRawField(record, ["taxaProcessamento", "TAXA_PROCESSAMENTO"])),
    sourceTaxaExcecao = productivityNumber(productivityRawField(record, ["taxaExcecao", "TAXA_EXCECAO"]));
  if (!at && !data && !mes) throw new Error(`PRODUCTIVITY_RECORD_${index}_IDENTIFIER_MISSING`);
  return {
    id: `${at || "registro"}-${data || mes || index}-${fonte || "fonte"}-${index}`,
    status: status || null,
    data: data || null,
    dateKey: productivityDateKey(data),
    mes: mes || null,
    monthKey: productivityMonthKey(mes, data),
    at: at || null,
    fonte: fonte || null,
    segundos: productivityNumber(productivityRawField(record, ["segundos", "SEGUNDOS"])),
    processado,
    naoProcessado,
    processando,
    fila,
    total,
    finalizados,
    taxaProcessamento: sourceTaxaProcessamento !== null ? sourceTaxaProcessamento : finalizados ? processado / finalizados : null,
    taxaExcecao: sourceTaxaExcecao !== null ? sourceTaxaExcecao : finalizados ? naoProcessado / finalizados : null,
  };
}
function unwrapProductivityPayload(value, depth = 0) {
  if (depth > 8) throw new Error("PRODUCTIVITY_CONTRACT_INVALID");
  if (typeof value === "string") {
    const text = value.trim();
    if (!text) throw new Error("PRODUCTIVITY_RESPONSE_EMPTY");
    try { return unwrapProductivityPayload(JSON.parse(text), depth + 1); }
    catch (error) {
      if (String(error?.message || "").startsWith("PRODUCTIVITY_")) throw error;
      throw new Error("PRODUCTIVITY_RESPONSE_INVALID_JSON");
    }
  }
  if (Array.isArray(value)) return { rows: value, meta: {} };
  if (!value || typeof value !== "object") throw new Error("PRODUCTIVITY_CONTRACT_INVALID");
  for (const key of ["data", "rows", "items", "value", "body", "result", "output"])
    if (value[key] !== undefined && value[key] !== null) {
      try {
        const nested = unwrapProductivityPayload(value[key], depth + 1);
        return { rows: nested.rows, meta: { ...value, ...nested.meta } };
      } catch (error) {
        if (["PRODUCTIVITY_CONTRACT_INVALID", "PRODUCTIVITY_RESPONSE_INVALID_JSON", "PRODUCTIVITY_RESPONSE_EMPTY"].includes(error?.message)) continue;
        throw error;
      }
    }
  throw new Error("PRODUCTIVITY_CONTRACT_INVALID");
}
function productivityResponseDate(meta) {
  const candidate = meta?.updatedAt ?? meta?.lastUpdated ?? meta?.timestamp ?? meta?.date ?? meta?.headers?.Date,
    date = candidate ? new Date(candidate) : null;
  return date && !Number.isNaN(date.getTime()) ? date.toISOString() : new Date().toISOString();
}
class ProductivityPowerAutomateProvider { constructor(config){this.config=config;} async list(){return {rows:DEMO_FIXTURES.productivity.map(normalizeProductivityRecord),updatedAt:"2026-12-10T10:00:00Z"};} }
class ProductivitySnapshotStore { load() {return null;} save() {} }
class ProductivityService {
  constructor(provider, store) {
    this.provider = provider; this.store = store;
    const cached = store.load();
    this.cachedRows = cached?.rows || []; this.cachedUpdate = cached?.updatedAt || "";
  }
  initial() { return structuredClone(this.cachedRows); }
  async refresh() {
    const result = await this.provider.list();
    if (!this.provider.config.allowEmpty && !result.rows.length) throw new Error("PRODUCTIVITY_DATA_EMPTY");
    this.store.save(result.rows, result.updatedAt);
    this.cachedRows = result.rows; this.cachedUpdate = result.updatedAt;
    return result;
  }
}
const PRODUCTIVITY_TEST_SNAPSHOT_RAW = DEMO_FIXTURES.productivity;
const productivityService = new ProductivityService(
  new ProductivityPowerAutomateProvider(PRODUCTIVITY_POWER_AUTOMATE_CONFIG),
  new ProductivitySnapshotStore(),
);
// Build de homologação: inicia sempre com a extração informada, sem depender de cache local.
let productivityDataMode = "test";
let productivityRows = PRODUCTIVITY_TEST_SNAPSHOT_RAW.map(normalizeProductivityRecord);

const DATA_SOURCE_DEFINITIONS = Object.freeze([
  PORTFOLIO_SOURCE_CONFIG,
  APPLICATION_SOURCE_CONFIG,
  PRODUCTIVITY_SOURCE_CONFIG,
  ...VM_SOURCE_CONFIGS,
  SUSTENTACAO_SOURCE_CONFIG,
  PROCESS_DATA_SOURCE_CONFIG,
  DOCUMENT_SOURCE_CONFIG,
]);
const VM_ALLOWED_FIELDS = [
  "id",
  "name",
  "userProfile",
  "status",
  "os",
  "ip",
  "environment",
];
const VM_BLOCKED_FIELDS = ["senha", "password", "login"];
const VM_SAFE_SNAPSHOTS = {"prod": [{"id": "1", "name": "DEMO-VM-01", "Usuário / Perfil": "Demonstração", "status": "Ativo", "os": "Linux Demo", "ip": "192.0.2.20"}, {"id": "2", "name": "DEMO-VM-02", "Usuário / Perfil": "Demonstração", "status": "Ativo", "os": "Windows 11", "ip": "192.0.2.21"}, {"id": "3", "name": "DEMO-VM-03", "Usuário / Perfil": "Demonstração", "status": "Ativo", "os": "Linux Demo", "ip": "192.0.2.22"}], "dev": [{"id": "4", "name": "DEMO-VM-04", "Usuário / Perfil": "Demonstração", "status": "Ativo", "os": "Windows 11", "ip": "192.0.2.23"}, {"id": "5", "name": "DEMO-VM-05", "Usuário / Perfil": "Demonstração", "status": "Em revisão", "os": "Linux Demo", "ip": "192.0.2.24"}]};
const POWER_AUTOMATE_CONFIG = Object.freeze({endpoint:null});
const VM_LAST_VALID_CACHE_KEY = "chapter-public-demo-vms";
const VM_LAST_UPDATE_KEY = "chapter-public-demo-vm-date";
function normalizeFieldName(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}
function safeText(value) {
  return String(value ?? "—").replace(
    /[&<>'"]/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[
        c
      ],
  );
}
const portalMemoryStorage = new Map();
function safeStorageGet(key) {
  return portalMemoryStorage.has(String(key))
    ? portalMemoryStorage.get(String(key))
    : "";
}
function safeStorageSet(key, value) {
  portalMemoryStorage.set(String(key), String(value));
}
function safeStorageRemove(key) {
  portalMemoryStorage.delete(String(key));
}
function safeJsonStorage(key, fallback) {
  try {
    const value = safeStorageGet(key);
    return value ? { ...fallback, ...JSON.parse(value) } : { ...fallback };
  } catch (_) {
    return { ...fallback };
  }
}
function vmSourceIdFromEnvironment(value) {
  const normalized = normalizeFieldName(value);
  if (normalized.startsWith("prod") || normalized === "prd") return "prod";
  if (
    normalized.startsWith("desenv") ||
    normalized.startsWith("develop") ||
    normalized === "dev"
  )
    return "dev";
  return "";
}
function vmText(value) {
  if (value === null || value === undefined) return "";
  if (typeof value === "object" && !Array.isArray(value))
    return String(
      value.displayName ?? value.name ?? value.value ?? value.title ?? "",
    ).trim();
  return String(value).trim();
}
function vmRecordValue(record, aliases) {
  if (!record || typeof record !== "object") return "";
  for (const alias of aliases)
    if (Object.prototype.hasOwnProperty.call(record, alias)) {
      const value = vmText(record[alias]);
      if (value) return value;
    }
  const wanted = new Set(aliases.map(normalizeFieldName));
  for (const [key, raw] of Object.entries(record))
    if (wanted.has(normalizeFieldName(key))) {
      const value = vmText(raw);
      if (value) return value;
    }
  return "";
}
function assertPowerAutomateRecord(record, index) {
  if (!record || typeof record !== "object" || Array.isArray(record))
    throw new Error(`VM_RECORD_${index}_INVALID`);
  const fields =
      record.fields &&
      typeof record.fields === "object" &&
      !Array.isArray(record.fields)
        ? record.fields
        : record,
    blocked = [...Object.keys(record), ...Object.keys(fields)].some((key) =>
      VM_BLOCKED_FIELDS.includes(normalizeFieldName(key)),
    );
  if (blocked) throw new Error(`VM_RECORD_${index}_BLOCKED_FIELD`);
}
function vmEnvelopeGroupSource(key) {
  const normalized = normalizeFieldName(key).replace(/[\s_-]+/g, "");
  if (
    [
      "producao",
      "production",
      "prod",
      "prd",
      "vmsproducao",
      "vmsproduction",
    ].includes(normalized)
  )
    return "prod";
  if (
    [
      "desenvolvimento",
      "development",
      "dev",
      "vmsdesenvolvimento",
      "vmsdevelopment",
    ].includes(normalized)
  )
    return "dev";
  return "";
}
function unwrapVirtualMachinePayload(value, depth = 0, environmentHint = "") {
  if (depth > 8) throw new Error("POWER_AUTOMATE_CONTRACT_INVALID");
  if (typeof value === "string") {
    const text = value.trim();
    if (!text) throw new Error("POWER_AUTOMATE_RESPONSE_EMPTY");
    try {
      return unwrapVirtualMachinePayload(
        JSON.parse(text),
        depth + 1,
        environmentHint,
      );
    } catch (error) {
      if (String(error?.message || "").startsWith("POWER_AUTOMATE_"))
        throw error;
      throw new Error("POWER_AUTOMATE_RESPONSE_INVALID_JSON");
    }
  }
  if (Array.isArray(value))
    return {
      items: value.map((record) => ({ record, environmentHint })),
      meta: {},
    };
  if (!value || typeof value !== "object")
    throw new Error("POWER_AUTOMATE_CONTRACT_INVALID");
  const grouped = [];
  for (const [key, nested] of Object.entries(value)) {
    const sourceId = vmEnvelopeGroupSource(key);
    if (!sourceId) continue;
    const result = unwrapVirtualMachinePayload(nested, depth + 1, sourceId);
    grouped.push(...result.items);
  }
  if (grouped.length) return { items: grouped, meta: value };
  for (const key of [
    "data",
    "rows",
    "items",
    "value",
    "body",
    "result",
    "output",
  ])
    if (value[key] !== undefined && value[key] !== null) {
      try {
        const nested = unwrapVirtualMachinePayload(
          value[key],
          depth + 1,
          environmentHint,
        );
        return { items: nested.items, meta: { ...value, ...nested.meta } };
      } catch (error) {
        if (
          [
            "POWER_AUTOMATE_CONTRACT_INVALID",
            "POWER_AUTOMATE_RESPONSE_INVALID_JSON",
            "POWER_AUTOMATE_RESPONSE_EMPTY",
          ].includes(error?.message)
        )
          continue;
        throw error;
      }
    }
  throw new Error("POWER_AUTOMATE_CONTRACT_INVALID");
}
function normalizePowerAutomateRecord(item, index) {
  const record = item?.record ?? item;
  assertPowerAutomateRecord(record, index);
  const fields =
      record.fields &&
      typeof record.fields === "object" &&
      !Array.isArray(record.fields)
        ? record.fields
        : record,
    explicitEnvironment = vmRecordValue(fields, [
      "ambiente",
      "Ambiente",
      "environment",
      "Environment",
    ]),
    sourceId =
      vmSourceIdFromEnvironment(explicitEnvironment) ||
      item?.environmentHint ||
      "";
  if (!sourceId) throw new Error(`VM_RECORD_${index}_ENVIRONMENT_INVALID`);
  const source = VM_SOURCE_CONFIGS.find((entry) => entry.id === sourceId),
    name = vmRecordValue(fields, [
      "nomeVM",
      "Nome VM",
      "nome vm",
      "name",
      "Name",
      "Title",
    ]),
    id = vmRecordValue(record, ["id", "ID", "Id"]) || `${sourceId}:${name}`;
  if (!name) throw new Error(`VM_RECORD_${index}_NAME_INVALID`);
  return {
    id,
    name,
    userProfile: vmRecordValue(fields, [
      "usuarioPerfil",
      "Usuário / Perfil",
      "Usuario / Perfil",
      "userProfile",
      "User Profile",
    ]),
    status: vmRecordValue(fields, [
      "situacao",
      "Situação",
      "Situacao",
      "status",
      "Status",
    ]),
    os: vmRecordValue(fields, [
      "os",
      "OS",
      "sistemaOperacional",
      "Sistema Operacional",
      "operatingSystem",
    ]),
    ip: vmRecordValue(fields, [
      "ip",
      "IP",
      "enderecoIP",
      "Endereço IP",
      "Endereco IP",
    ]),
    environment: source.environment,
    sourceId,
  };
}
function normalizeSnapshotVm(record) {
  if (!record || typeof record !== "object") return null;
  const sourceId = String(
      record.sourceId || vmSourceIdFromEnvironment(record.environment),
    ),
    source = VM_SOURCE_CONFIGS.find((item) => item.id === sourceId);
  if (!source) return null;
  const name = vmText(record.name);
  if (!name) return null;
  return {
    id: vmText(record.id) || `${sourceId}:${name}`,
    name,
    userProfile: vmText(record.userProfile),
    status: vmText(record.status),
    os: vmText(record.os),
    ip: vmText(record.ip),
    environment: source.environment,
    sourceId,
  };
}
function normalizeEmbeddedVm(record, source) {
  return normalizeSnapshotVm({
    id: record.id,
    name: record.name,
    userProfile: record[source.userField],
    status: record.status,
    os: record.os,
    ip: record.ip,
    environment: source.environment,
    sourceId: source.id,
  });
}
class EmbeddedVirtualMachineSnapshotProvider {
  list(source) {
    return structuredClone(
      (VM_SAFE_SNAPSHOTS[source.id] || [])
        .map((row) => normalizeEmbeddedVm(row, source))
        .filter(Boolean),
    );
  }
}
class LocalVirtualMachineSnapshotStore { load() {return null;} save() {} }
function vmSuccessfulResponseDate(meta) {
  const candidate =
      meta?.updatedAt ??
      meta?.lastUpdated ??
      meta?.timestamp ??
      meta?.dataConsulta ??
      meta?.date,
    date = candidate ? new Date(candidate) : null;
  return date && !Number.isNaN(date.getTime())
    ? date.toISOString()
    : new Date().toISOString();
}
class PowerAutomateProvider { constructor(config){this.config=config;} async list(){return {rows:DEMO_FIXTURES.vms.map(normalizeSnapshotVm).filter(Boolean),updatedAt:"2026-12-10T10:00:00Z"};} }
class VirtualMachineService {
  constructor(sources, provider, embedded, store) {
    this.sources = sources;
    this.provider = provider;
    this.embedded = embedded;
    this.store = store;
    this.cachedUpdate = "";
  }
  dedupe(rows) {
    const unique = new Map();
    for (const row of rows) {
      const key = `${row.sourceId}::${normalizeFieldName(row.name)}`;
      if (row.sourceId && normalizeFieldName(row.name) && !unique.has(key))
        unique.set(key, row);
    }
    return [...unique.values()].sort(
      (a, b) =>
        a.environment.localeCompare(b.environment, "pt-BR") ||
        a.name.localeCompare(b.name, "pt-BR"),
    );
  }
  status(rows, available) {
    return Object.fromEntries(
      this.sources.map((source) => {
        const count = rows.filter((vm) => vm.sourceId === source.id).length;
        return [
          source.id,
          {
            available,
            message: `${count} registros ${available ? "atualizados" : "preservados"}`,
          },
        ];
      }),
    );
  }
  initial() {
    const cached = this.store.load();
    if (cached?.rows?.length) {
      this.cachedUpdate = cached.updatedAt;
      return this.dedupe(cached.rows);
    }
    return this.dedupe(
      this.sources.flatMap((source) => this.embedded.list(source)),
    );
  }
  async refresh() {
    const result = await this.provider.list(),
      rows = this.dedupe(result.rows);
    if (!this.provider.config.allowEmpty && !rows.length)
      throw new Error("POWER_AUTOMATE_DATA_EMPTY");
    this.store.save(rows, result.updatedAt);
    this.cachedUpdate = result.updatedAt;
    return {
      rows,
      status: this.status(rows, true),
      updatedAt: result.updatedAt,
    };
  }
}
const virtualMachineService = new VirtualMachineService(
  VM_SOURCE_CONFIGS,
  new PowerAutomateProvider(POWER_AUTOMATE_CONFIG),
  new EmbeddedVirtualMachineSnapshotProvider(),
  new LocalVirtualMachineSnapshotStore(),
);
const DATA_SOURCE_RUNTIME_READERS = Object.freeze({
  portfolio: (source) => ({
    records: automations.length,
    status: state.portfolioSourceStatus,
    lastUpdated: state.portfolioLastSuccessfulUpdate,
  }),
  applications: (source) => ({
    records: applications.length,
    status: state.applicationSourceStatus,
    lastUpdated: state.applicationLastSuccessfulUpdate,
  }),
  productivity: (source) => ({
    records: productivityRows.length,
    status: state.productivitySourceStatus,
    lastUpdated: state.productivityLastSuccessfulUpdate,
  }),
  virtualMachines: (source) => ({
    records: virtualMachines.filter((vm) => vm.sourceId === source.id).length,
    status: state.vmSourceStatus[source.id] || {
      available: false,
      message: "Estado não informado",
    },
    lastUpdated: state.vmLastSuccessfulUpdate,
  }),
  sustentacao: (source) => ({
    records: supportTickets.length,
    status: state.supportSourceStatus,
    lastUpdated: state.supportLastSuccessfulUpdate,
  }),
  processData: (source) => ({
    records: processSourceRows.length,
    status: state.processSourceStatus,
    lastUpdated: state.processSourceLastSuccessfulUpdate,
  }),
  documents: (source) => ({
    records: automationDocuments.length,
    status: state.documentSourceStatus,
    lastUpdated: state.documentLastSuccessfulUpdate,
  }),
});
class DataSourceRegistryService {
  constructor(definitions, readers) {
    this.definitions = definitions;
    this.readers = readers;
  }
  list() {
    return this.definitions.map((source) => ({
      ...source,
      ...(this.readers[source.domain]?.(source) || {}),
    }));
  }
  get(id) {
    return this.list().find((source) => source.id === id) || null;
  }
}
const sourceRegistryService = new DataSourceRegistryService(
  DATA_SOURCE_DEFINITIONS,
  DATA_SOURCE_RUNTIME_READERS,
);
let virtualMachines = virtualMachineService.initial();
function supportStatusCategory(value) {
  const normalized = normalizeFieldName(value);
  if (
    /conclu|finaliz|resolvid|fechad|implementad|cancelad|reprovad/.test(
      normalized,
    )
  )
    return "Concluído";
  if (/andamento|atendimento|execucao|implementacao/.test(normalized))
    return "Em andamento";
  return "Pendências";
}
function supportString(value) {
  if (value === null || value === undefined) return "";
  if (typeof value === "object")
    return String(
      value.displayName ?? value.name ?? value.key ?? value.value ?? "",
    );
  return String(value);
}
function supportRealValue(value) {
  const text = supportString(value).trim();
  if (!text) return "";
  const normalized = normalizeFieldName(text)
    .replace(/[._]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return /^(?:-|—|n\/?a|na|none|null|undefined|nao informado|nao informada|nao atribuido|nao atribuida|sem informacao|sem dados|nao veio na consulta)$/.test(
    normalized,
  )
    ? ""
    : text;
}
function supportField(fields, aliases) {
  if (!fields || typeof fields !== "object") return "";
  for (const alias of aliases) {
    const value = supportRealValue(fields[alias]);
    if (value) return value;
  }
  const wanted = new Set(aliases.map(normalizeFieldName));
  for (const [key, raw] of Object.entries(fields)) {
    const value = supportRealValue(raw);
    if (wanted.has(normalizeFieldName(key)) && value) return value;
  }
  return "";
}
function normalizeSupportTicket(record, index) {
  if (!record || typeof record !== "object") return null;
  const fields =
      record.fields && typeof record.fields === "object"
        ? record.fields
        : record,
    key = supportString(
      record.key ??
        record.ticket ??
        record.chave ??
        fields.key ??
        fields.ticket,
    ),
    project = supportRealValue(fields.project ?? fields.projeto),
    type = supportRealValue(
      fields.issuetype ?? fields.issueType ?? fields.tipo,
    ),
    status = supportRealValue(fields.status),
    summary = supportRealValue(fields.summary ?? fields.resumo),
    assignee = supportRealValue(fields.assignee ?? fields.responsavel),
    requester = supportField(fields, [
      "requester",
      "reporter",
      "solicitante",
      "solicitante do chamado",
      "requestedBy",
    ]),
    priority = supportField(fields, ["priority", "prioridade"]),
    resolution = supportField(fields, ["resolution", "resolucao", "resolução"]),
    serviceCategory = supportField(fields, [
      "Categoria (Incidentes)",
      "Categoria (Requisição)",
      "categoriaIncidentes",
      "categoriaRequisicao",
      "categoria",
      "serviceCategory",
    ]),
    subcategory1 = supportField(fields, [
      "Subcategoria 1 (Incidentes)",
      "Subcategoria 1 (Requisição)",
      "subcategoria1",
      "subcategory1",
    ]),
    subcategory2 = supportField(fields, [
      "Subcategoria 2 (Incidentes)",
      "Subcategoria 2 (Requisição)",
      "subcategoria2",
      "subcategory2",
    ]),
    subcategory3 = supportField(fields, [
      "Subcategoria 3 (Incidentes)",
      "Subcategoria 3 (Requisição)",
      "subcategoria3",
      "subcategory3",
    ]),
    rawLabels = fields.labels ?? fields.etiquetas ?? [],
    labels = Array.isArray(rawLabels)
      ? rawLabels.map((value) => String(value).trim()).filter(Boolean)
      : String(rawLabels || "")
          .split(/[;,]/)
          .map((value) => value.trim())
          .filter(Boolean),
    automationCode =
      labels.find((label) => /^AT\d+$/i.test(label))?.toUpperCase() ||
      supportString(
        fields.automationCode ?? fields.automacaoRelacionada,
      ).toUpperCase();
  if (!key) return null;
  return {
    id: key,
    key,
    project,
    type,
    summary,
    status,
    category: supportStatusCategory(status),
    assignee,
    requester,
    priority,
    resolution,
    serviceCategory,
    subcategory1,
    subcategory2,
    subcategory3,
    labels,
    created: supportString(fields.created ?? fields.criadoEm),
    updated: supportString(fields.updated ?? fields.atualizadoEm),
    automationCode,
    source: record.source || "flow",
    index,
  };
}
class LocalSustentacaoSnapshotStore { load() {return null;} save() {} }
function unwrapSustentacaoPayload(value, depth = 0) {
  if (depth > 6) throw new Error("SUSTENTACAO_CONTRACT_INVALID");
  if (typeof value === "string") {
    const text = value.trim();
    if (!text) throw new Error("SUSTENTACAO_RESPONSE_EMPTY");
    try {
      return unwrapSustentacaoPayload(JSON.parse(text), depth + 1);
    } catch (error) {
      if (error?.message?.startsWith?.("SUSTENTACAO_")) throw error;
      throw new Error("SUSTENTACAO_RESPONSE_INVALID_JSON");
    }
  }
  if (Array.isArray(value)) return { raw: value, meta: {} };
  if (!value || typeof value !== "object")
    throw new Error("SUSTENTACAO_CONTRACT_INVALID");
  for (const key of ["Issues", "issues", "rows"])
    if (Array.isArray(value[key])) return { raw: value[key], meta: value };
  if (Array.isArray(value.data)) return { raw: value.data, meta: value };
  for (const key of ["body", "data", "result", "output", "value"])
    if (value[key] !== undefined && value[key] !== null) {
      try {
        const nested = unwrapSustentacaoPayload(value[key], depth + 1);
        return { raw: nested.raw, meta: { ...value, ...nested.meta } };
      } catch (error) {
        if (
          error?.message === "SUSTENTACAO_CONTRACT_INVALID" ||
          error?.message === "SUSTENTACAO_RESPONSE_INVALID_JSON" ||
          error?.message === "SUSTENTACAO_RESPONSE_EMPTY"
        )
          continue;
        throw error;
      }
    }
  throw new Error("SUSTENTACAO_CONTRACT_INVALID");
}
function sustentacaoResponseDate(meta) {
  const candidate =
    meta?.updatedAt ??
    meta?.DataConsulta ??
    meta?.dataConsulta ??
    meta?.timestamp ??
    meta?.date;
  const parsed = candidate ? new Date(candidate) : null;
  return parsed && !Number.isNaN(parsed.getTime())
    ? parsed.toISOString()
    : new Date().toISOString();
}
class SustentacaoPowerAutomateProvider { constructor(config){this.config=config;} async list(){return {rows:structuredClone(DEMO_FIXTURES.support),updatedAt:"2026-12-10T10:00:00Z"};} }
class SustentacaoService {
  constructor(provider, store) {
    this.provider = provider;
    this.store = store;
    const cached = store.load();
    this.cachedUpdate = cached?.updatedAt || SUSTENTACAO_SNAPSHOT_UPDATED_AT;
    this.cachedRows = cached?.rows || null;
  }
  initial() {
    return structuredClone(this.cachedRows || SUPPORT_DEMO_TICKETS);
  }
  async refresh() {
    const result = await this.provider.list();
    const keys = new Set(),
      rows = [];
    for (const row of result.rows) {
      if (!keys.has(row.key)) {
        keys.add(row.key);
        rows.push(row);
      }
    }
    this.store.save(rows, result.updatedAt);
    this.cachedUpdate = result.updatedAt;
    return { rows, updatedAt: result.updatedAt };
  }
}
const sustentacaoService = new SustentacaoService(
  new SustentacaoPowerAutomateProvider(SUSTENTACAO_POWER_AUTOMATE_CONFIG),
  new LocalSustentacaoSnapshotStore(),
);
let supportTickets = sustentacaoService.initial();
function sustentacaoSyncErrorMessage(error) {
  const code = String(error?.message || "");
  if (code === "SUSTENTACAO_ENDPOINT_NOT_CONFIGURED")
    return "Endpoint da Sustentação não configurado.";
  if (code === "SUSTENTACAO_TIMEOUT")
    return "A atualização excedeu 2 minutos. A última carga válida foi preservada.";
  if (code === "SUSTENTACAO_NETWORK_OR_CORS")
    return "Não foi possível recarregar a amostra local. Tente novamente.";
  if (code === "SUSTENTACAO_RESPONSE_EMPTY")
    return "O fluxo respondeu sem dados. Inclua uma ação Resposta com o JSON consolidado.";
  if (
    code === "SUSTENTACAO_RESPONSE_INVALID_JSON" ||
    code === "SUSTENTACAO_CONTRACT_INVALID"
  )
    return "O fluxo respondeu fora do contrato esperado (Issues ou data).";
  if (code === "SUSTENTACAO_DATA_EMPTY")
    return "O fluxo retornou uma coleção vazia; a carga anterior foi preservada.";
  if (code === "SUSTENTACAO_ROWS_INVALID")
    return "Parte dos registros retornados é inválida; a carga anterior foi preservada.";
  if (code.startsWith("SUSTENTACAO_HTTP_"))
    return `Dados simulados apresentaram erro HTTP ${code.split("_").pop()}.`;
  return "Não foi possível atualizar agora. O último conjunto válido permanece visível.";
}
async function syncSustentacao() {
  if (state.supportLoading) return;
  state.supportLoading = true;
  state.supportRefresh = {
    kind: "loading",
    message: "Recarregando tickets fictícios locais...",
  };
  render();
  try {
    const result = await sustentacaoService.refresh();
    supportTickets.splice(0, supportTickets.length, ...result.rows);
    reconcileSupportFilters();
    state.supportLastSuccessfulUpdate = result.updatedAt;
    safeStorageSet(SUSTENTACAO_LAST_UPDATE_KEY, result.updatedAt);
    state.supportSourceStatus = {
      available: true,
      message: `${supportTickets.length} registros atualizados`,
    };
    state.supportRefresh = {
      kind: "success",
      message: `Dados atualizados · ${supportTickets.length} registros`,
    };
    toast(
      "Sustentação atualizada. Operação, Incidentes e Requisições já refletem a mesma carga.",
    );
  } catch (error) {
    state.supportSourceStatus = {
      available: Boolean(supportTickets.length),
      message: `${supportTickets.length} registros preservados`,
    };
    state.supportRefresh = {
      kind: "warning",
      message: sustentacaoSyncErrorMessage(error),
    };
    toast(state.supportRefresh.message);
  } finally {
    state.supportLoading = false;
    render();
  }
}
function initialVmSourceStatus(){return Object.fromEntries(VM_SOURCE_CONFIGS.map(source=>[source.id,{available:true,message:`${virtualMachines.filter(vm=>vm.sourceId===source.id).length} registros fictícios locais`}]));}
function formatVmLastUpdate(value) {
  if (!value) return "Última atualização: ainda não realizada nesta sessão";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Última atualização: indisponível";
  return `Última atualização: ${date.toLocaleDateString("pt-BR")} às ${date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`;
}
function reconcileVmFilters() {
  const values = {
    environment: new Set(
      virtualMachines.map((x) => x.environment).filter(Boolean),
    ),
    status: new Set(virtualMachines.map((x) => x.status).filter(Boolean)),
    os: new Set(virtualMachines.map((x) => x.os).filter(Boolean)),
    profile: new Set(virtualMachines.map((x) => x.userProfile).filter(Boolean)),
  };
  for (const key of Object.keys(values)) {
    if (state.vmFilters[key] && !values[key].has(state.vmFilters[key]))
      state.vmFilters[key] = "";
  }
}
function vmSyncErrorMessage(error) {
  const code = String(error?.message || "");
  if (code === "POWER_AUTOMATE_TIMEOUT")
    return "A atualização excedeu o tempo de espera. O último conjunto válido permanece visível.";
  if (code === "POWER_AUTOMATE_NETWORK_OR_CORS")
    return "Não foi possível acessar o fluxo de Máquinas Virtuais. Verifique rede e CORS; o último conjunto válido permanece visível.";
  if (code === "POWER_AUTOMATE_RESPONSE_EMPTY")
    return "O fluxo respondeu sem dados. O último conjunto válido permanece visível.";
  if (code === "POWER_AUTOMATE_DATA_EMPTY")
    return "O fluxo retornou uma coleção vazia. O último conjunto válido permanece visível.";
  if (
    code.includes("INVALID") ||
    code.includes("MISSING") ||
    code.includes("BLOCKED") ||
    code.includes("CONTRACT")
  )
    return "O retorno do fluxo não corresponde ao contrato de Máquinas Virtuais. O último conjunto válido permanece visível.";
  if (code.startsWith("POWER_AUTOMATE_HTTP_"))
    return `O fluxo respondeu com erro HTTP ${code.split("_").pop()}. O último conjunto válido permanece visível.`;
  return "Não foi possível atualizar os dados agora. O último conjunto válido permanece visível.";
}
async function syncVirtualMachines() {
  if (state.vmLoading) return;
  state.vmLoading = true;
  state.vmRefresh = {
    kind: "loading",
    message: "Atualizando dados de Produção e Desenvolvimento...",
  };
  render();
  try {
    const result = await virtualMachineService.refresh();
    virtualMachines = result.rows;
    state.vmSourceStatus = result.status;
    reconcileVmFilters();
    state.vmLastSuccessfulUpdate = result.updatedAt;
    safeStorageSet(VM_LAST_UPDATE_KEY, result.updatedAt);
    state.vmRefresh = {
      kind: "success",
      message: `Dados atualizados: ${virtualMachines.length} máquinas carregadas.`,
    };
    toast("Dados de Máquinas Virtuais atualizados.");
  } catch (error) {
    state.vmSourceStatus = virtualMachineService.status(virtualMachines, false);
    state.vmRefresh = { kind: "warning", message: vmSyncErrorMessage(error) };
    toast("A atualização falhou; o último conjunto válido foi preservado.");
  } finally {
    state.vmLoading = false;
    render();
  }
}
function processSourceSyncErrorMessage(error) {
  const code = String(error?.message || "");
  if (code === "PROCESS_SOURCE_ENDPOINT_NOT_CONFIGURED")
    return "Endpoint da fonte de Processos não configurado.";
  if (code === "PROCESS_SOURCE_TIMEOUT")
    return "A atualização excedeu o tempo de espera.";
  if (code === "PROCESS_SOURCE_NETWORK_OR_CORS")
    return "Não foi possível acessar o fluxo. Tente novamente.";
  if (code === "PROCESS_SOURCE_CONTRACT_INVALID")
    return "O fluxo respondeu em um formato diferente do contrato de Processos.";
  if (code === "PROCESS_SOURCE_RESPONSE_EMPTY")
    return "O fluxo não retornou registros de Processos.";
  if (code.startsWith("PROCESS_SOURCE_HTTP_"))
    return `O fluxo respondeu com erro HTTP ${code.replace("PROCESS_SOURCE_HTTP_", "")}.`;
  return "A fonte de Processos não pôde ser atualizada.";
}
async function syncProcessSource() {
  if (state.processSourceLoading) return;
  state.processSourceLoading = true;
  state.processSourceRefresh = {
    kind: "loading",
    message: "Recarregando processos fictícios locais...",
  };
  render();
  try {
    const result = await processSourceService.refresh();
    processSourceRows = result.rows;
    state.processSourceLastSuccessfulUpdate = result.updatedAt;
    safeStorageSet(PROCESS_SOURCE_LAST_UPDATE_KEY, result.updatedAt);
    const recordLabel =
      processSourceRows.length === 1
        ? "registro de Processos"
        : "registros de Processos";
    state.processSourceStatus = {
      available: true,
      message: `${processSourceRows.length} ${recordLabel} carregado${processSourceRows.length === 1 ? "" : "s"}`,
    };
    state.processSourceRefresh = {
      kind: "success",
      message: `Consulta concluída: ${processSourceRows.length} ${recordLabel}.`,
    };
    toast("Fonte de Processos atualizada.");
  } catch (error) {
    state.processSourceStatus = {
      available: processSourceRows.length > 0,
      message: processSourceRows.length
        ? `${processSourceRows.length} ${processSourceRows.length === 1 ? "registro de Processos preservado" : "registros de Processos preservados"}`
        : "Consulta de Processos indisponível",
    };
    state.processSourceRefresh = {
      kind: "warning",
      message: processSourceSyncErrorMessage(error),
    };
    toast(
      processSourceRows.length
        ? "A atualização falhou; os registros atuais foram preservados."
        : "Não foi possível atualizar a fonte de Processos.",
    );
  } finally {
    state.processSourceLoading = false;
    render();
  }
}
function documentSyncErrorMessage(error) {
  const code = String(error?.message || "");
  if (code === "DOCUMENT_ENDPOINT_NOT_CONFIGURED")
    return "Endpoint da documentação não configurado.";
  if (code === "DOCUMENT_TIMEOUT")
    return "A atualização excedeu 2 minutos. A última estrutura válida foi preservada.";
  if (code === "DOCUMENT_NETWORK_OR_CORS")
    return "Não foi possível recarregar a amostra local. Tente novamente.";
  if (
    code === "DOCUMENT_RESPONSE_INVALID_JSON" ||
    code === "DOCUMENT_CONTRACT_INVALID"
  )
    return "O fluxo respondeu fora do contrato esperado de documentos.";
  if (code === "DOCUMENT_ROWS_INVALID")
    return "Parte dos registros não contém nome, caminho completo ou código AT válido.";
  if (code === "DOCUMENT_DATA_EMPTY")
    return "O fluxo retornou uma coleção vazia.";
  if (code.startsWith("DOCUMENT_HTTP_"))
    return `Dados simulados apresentaram erro HTTP ${code.split("_").pop()}.`;
  return "Não foi possível atualizar os documentos agora. A última estrutura válida permanece visível.";
}
async function syncDocuments() {
  if (state.documentLoading) return;
  state.documentLoading = true;
  state.documentRefresh = {
    kind: "loading",
    message: "Recarregando arquivos fictícios locais...",
  };
  render();
  try {
    const result = await documentService.refresh();
    automationDocuments = result.rows;
    state.documentLastSuccessfulUpdate = result.updatedAt;
    safeStorageSet(DOCUMENT_LAST_UPDATE_KEY, result.updatedAt);
    state.documentSourceStatus = {
      available: true,
      message: `${automationDocuments.length} registros atualizados`,
    };
    state.documentRefresh = {
      kind: "success",
      message: `Documentação atualizada · ${automationDocuments.length} registros`,
    };
    toast("Documentação das automações atualizada.");
  } catch (error) {
    state.documentSourceStatus = {
      available: documentService.hasSnapshot,
      message: documentService.hasSnapshot
        ? `${automationDocuments.length} registros preservados`
        : "Documentação indisponível",
    };
    state.documentRefresh = {
      kind: "warning",
      message: documentSyncErrorMessage(error),
    };
    toast(state.documentRefresh.message);
  } finally {
    state.documentLoading = false;
    render();
  }
}
const knowledge = [{id:"k1",kind:"FAQ",title:"Como explorar o ambiente?",category:"Demonstração",body:"Navegue pelos catálogos, abra uma automação AT e explore as três abas. Todos os itens são inventados."},{id:"k2",kind:"FAQ",title:"Os fluxos são executados?",category:"Demonstração",body:"Não. Os diagramas Mermaid apresentam etapas fictícias, sem executar tarefas reais."}];
class MockProvider {
  async list(collection) {
    await new Promise((r) => setTimeout(r, 40));
    return structuredClone(collection);
  }
  async get(collection, predicate) {
    await new Promise((r) => setTimeout(r, 30));
    return structuredClone(collection.find(predicate));
  }
}
function distinctPeopleFromAutomations(items, field) {
  const map = new Map();
  for (const automation of items) {
    for (const person of Array.isArray(automation[field])
      ? automation[field]
      : []) {
      const name = optionalString(person?.name),
        email = optionalString(person?.email),
        key = normalizeFieldName(email || name);
      if (key && !map.has(key)) map.set(key, { ...person, name, email });
    }
  }
  return [...map.values()];
}
class ProcessService {
  constructor(getAutomations) {
    this.getAutomations = getAutomations;
  }
  build() {
    const grouped = new Map();
    for (const automation of this.getAutomations()) {
      const name = optionalString(automation.processo ?? automation.process);
      if (!name) continue;
      if (!grouped.has(name)) grouped.set(name, []);
      grouped.get(name).push(automation);
    }
    return [...grouped.entries()]
      .map(([name, related], index) => {
        const values = (field) =>
            [
              ...new Set(
                related
                  .flatMap((item) =>
                    normalizePortfolioChoiceValues(item[field]),
                  )
                  .filter(Boolean),
              ),
            ].sort((a, b) => a.localeCompare(b, "pt-BR")),
          coordinators = distinctPeopleFromAutomations(
            related,
            "coordenadores",
          ),
          managers = distinctPeopleFromAutomations(related, "gerente"),
          macroProcesses = values("macroProcesso"),
          subprocesses = values("subprocesso");
        return {
          id: `process-${index + 1}`,
          name,
          solutions: values("solucao"),
          coordinators,
          coordinatorNames: coordinators
            .map((person) => person.name)
            .filter(Boolean),
          managers,
          managerNames: managers.map((person) => person.name).filter(Boolean),
          automations: related,
          automationKeys: related.map(automationKey),
          areas: values("area"),
          hierarchy: { macroProcesses, process: name, subprocesses },
          modifiedAt:
            related
              .map((item) => item.modificadoEm)
              .filter(Boolean)
              .sort()
              .at(-1) || null,
        };
      })
      .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }
  list() {
    return structuredClone(processes);
  }
  get(name) {
    return structuredClone(
      processes.find((item) => item.name === name) || null,
    );
  }
}
const processService = new ProcessService(() => automations);
class SystemService {
  constructor(p) {
    this.p = p;
  }
  list() {
    return this.p.list(systemCatalog);
  }
}
class AutomationSystemService {
  constructor(p) {
    this.p = p;
  }
  listByAutomation(automationId) {
    return this.p.list(
      automationSystems.filter((x) => x.automationId === automationId),
    );
  }
}
class BaseUserService {
  constructor(p) {
    this.p = p;
  }
  listByAutomation(automationId) {
    return this.p.list(
      automationBaseUsers.filter((x) => x.automationId === automationId),
    );
  }
}
class KnowledgeService {
  constructor(p) {
    this.p = p;
  }
  list() {
    return this.p.list(knowledge);
  }
}
const RESPONSIBLE_RELATION_FIELDS = Object.freeze([
  { field: "responsaveisFuncionais", type: "Responsável funcional" },
  { field: "coordenadores", type: "Coordenador" },
  { field: "gerente", type: "Gerente" },
  { field: "equipeTecnica", type: "Equipe técnica" },
  { field: "arquiteto", type: "Arquiteto" },
]);
const RESPONSIBLE_DATA_CONFIG = Object.freeze({
  mode: "portfolio-derived",
  provider: null,
  futureProvider: "MicrosoftListsResponsibleProvider",
  keyField: "email",
});
function reliablePersonRole(person) {
  return optionalString(
    person?.papel ??
      person?.role ??
      person?.jobTitle ??
      person?.cargo ??
      person?.tipoResponsabilidade,
  );
}
function reliablePersonDepartment(person) {
  return optionalString(
    person?.departamento ??
      person?.department ??
      person?.departmentName ??
      person?.area,
  );
}
class ResponsibleService {
  constructor(getAutomations, config = RESPONSIBLE_DATA_CONFIG) {
    this.getAutomations = getAutomations;
    this.config = config;
    this.provider = config.provider || null;
  }
  buildFromPortfolio() {
    const entities = new Map();
    let sequence = 0;
    for (const automation of this.getAutomations()) {
      for (const relation of RESPONSIBLE_RELATION_FIELDS) {
        const records = Array.isArray(automation[relation.field])
          ? automation[relation.field]
          : [];
        records.forEach((person, index) => {
          const name = optionalString(person?.name),
            email = optionalString(person?.email),
            emailKey = email ? normalizeFieldName(email) : null,
            key = emailKey
              ? `email:${emailKey}`
              : `occurrence:${automationKey(automation)}:${relation.field}:${index}:${++sequence}`;
          if (!entities.has(key))
            entities.set(key, {
              id: `responsible-${entities.size + 1}`,
              logicalKey: key,
              name,
              email,
              roles: [],
              responsibilityTypes: [],
              departments: [],
              solutions: [],
              processes: [],
              automations: [],
              sourceRecords: [],
              source: "portfolio-derived",
            });
          const entity = entities.get(key),
            role = reliablePersonRole(person),
            department = reliablePersonDepartment(person);
          if (!entity.name && name) entity.name = name;
          if (!entity.email && email) entity.email = email;
          if (role && !entity.roles.includes(role)) entity.roles.push(role);
          if (!entity.responsibilityTypes.includes(relation.type))
            entity.responsibilityTypes.push(relation.type);
          if (department && !entity.departments.includes(department))
            entity.departments.push(department);
          const solutions = automationSolutions(automation),
            process = optionalString(automation.processo ?? automation.process),
            aKey = automationKey(automation);
          for (const solution of solutions)
            if (!entity.solutions.includes(solution))
              entity.solutions.push(solution);
          if (process && !entity.processes.includes(process))
            entity.processes.push(process);
          if (!entity.automations.some((item) => item.key === aKey))
            entity.automations.push({
              key: aKey,
              code: automationDisplayCode(automation),
              name: automationTitle(automation),
            });
          entity.sourceRecords.push({
            ...person,
            relationType: relation.type,
            automationKey: aKey,
          });
        });
      }
    }
    return [...entities.values()]
      .map((entity) => ({
        ...entity,
        displayName: entity.name || entity.email || "Pessoa sem nome",
        filterRoles: [
          ...new Set([...entity.responsibilityTypes, ...entity.roles]),
        ].sort(),
        departments: entity.departments.sort(),
        solutions: entity.solutions.sort(),
        processes: entity.processes.sort(),
        automations: entity.automations.sort((a, b) =>
          a.code.localeCompare(b.code, "pt-BR"),
        ),
      }))
      .sort((a, b) => a.displayName.localeCompare(b.displayName, "pt-BR"));
  }
  build() {
    return this.provider && typeof this.provider.list === "function"
      ? this.provider.list()
      : this.buildFromPortfolio();
  }
  list() {
    return structuredClone(responsibles);
  }
  get(id) {
    return structuredClone(responsibles.find((item) => item.id === id) || null);
  }
}
const responsibleService = new ResponsibleService(() => automations);
class PeopleService {
  constructor(p) {
    this.p = p;
  }
  list() {
    return this.p.list(people);
  }
}
class GovernanceService {
  constructor(p) {
    this.p = p;
  }
  list() {
    return this.p.list(automationGovernance);
  }
  getByAutomation(automationId) {
    return this.p.get(
      automationGovernance,
      (x) => x.automationId === automationId,
    );
  }
}
class DependencyService {
  constructor(p) {
    this.p = p;
  }
  listByAutomation(automationId) {
    return this.p.list(
      automationDependencies.filter((x) => x.automationId === automationId),
    );
  }
  listConsumers(type, name) {
    return this.p.list(
      automationDependencies.filter((x) => x.type === type && x.name === name),
    );
  }
}
class ChangeHistoryService {
  constructor(p) {
    this.p = p;
  }
  listByAutomation(automationId) {
    return this.p.list(
      automationChanges.filter((x) => x.automationId === automationId),
    );
  }
  listRecent() {
    return this.p.list(
      [...automationChanges].sort((a, b) => b.iso.localeCompare(a.iso)),
    );
  }
}
class RelationshipService {
  constructor(p) {
    this.p = p;
  }
  getByAutomation(a) {
    return Promise.resolve({
      process: processes.find((x) => x.name === a.process),
      systems: automationSystems.filter((x) => x.automationId === a.id),
      people: people.filter((x) => (x.autos || []).includes(automationKey(a))),
      dependencies: automationDependencies.filter(
        (x) => x.automationId === a.id,
      ),
    });
  }
}
const provider = new MockProvider(),
  services = {
    automation: portfolioAutomationService,
    process: processService,
    system: new SystemService(provider),
    automationSystem: new AutomationSystemService(provider),
    baseUser: new BaseUserService(provider),
    knowledge: new KnowledgeService(provider),
    people: responsibleService,
    governance: new GovernanceService(provider),
    dependency: new DependencyService(provider),
    changeHistory: new ChangeHistoryService(provider),
    relationship: new RelationshipService(provider),
  };
const DIAGRAM_ZOOM_MIN = 50,
  DIAGRAM_ZOOM_MAX = 200,
  DIAGRAM_ZOOM_STEP = 10;
let mermaidInitialized = false,
  mermaidRenderSequence = 0,
  expandedMermaidAutomationKey = "",
  diagramZoomPercent = 100,
  diagramNaturalSize = { width: 0, height: 0 },
  diagramPanState = {
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    startScrollLeft: 0,
    startScrollTop: 0,
  };
function portfolioAutomationByKey(key) {
  return (
    automations.find((item) => automationKey(item) === String(key)) || null
  );
}
function normalizeAutomationReference(value) {
  return String(value ?? "")
    .trim()
    .toUpperCase();
}
function resolveAutomationReference(reference) {
  const raw = String(reference ?? "").trim();
  if (!raw) return null;
  const exactKey = automations.find(
    (item) => String(automationKey(item)).trim() === raw,
  );
  if (exactKey) return exactKey;
  const normalized = normalizeAutomationReference(raw);
  if (!/^AT\d+$/.test(normalized)) return null;
  const matches = automations.filter((item) => {
    const display = normalizeAutomationReference(automationDisplayCode(item)),
      stored = normalizeAutomationReference(item?.code);
    return display === normalized || stored === normalized;
  });
  return matches.length === 1 ? matches[0] : null;
}
function automationReferenceControl(
  reference,
  label = reference,
  { className = "relation-link", icon = true, ariaLabel = "" } = {},
) {
  const automation = resolveAutomationReference(reference),
    text = String(label ?? reference ?? "").trim();
  if (!text) return "";
  return automation
    ? `<button type="button" class="${safeText(className)}" data-automation-ref="${safeText(automationDisplayCode(automation))}" aria-label="${safeText(ariaLabel || `Abrir automação ${automationDisplayCode(automation)}`)}">${icon ? I("bot") : ""}${safeText(text)}</button>`
    : `<span class="badge" title="Código sem correspondência única no catálogo carregado">${safeText(text)}</span>`;
}
function mermaidCodeForAutomation(key) {
  const value = portfolioAutomationByKey(key)?.fluxoMermaid;
  return value === null || value === undefined ? null : String(value);
}
function normalizedMermaidCodeForAutomation(key) {
  return normalizeMermaidSource(portfolioAutomationByKey(key)?.fluxoMermaid);
}
function validateMermaidFlow(code) {
  const normalized = normalizeMermaidSource(code);
  if (!normalized)
    return { valid: false, empty: true, code: "", reason: "empty" };
  const first =
    normalized
      .split("\n")
      .find((line) => line.trim() && !line.trim().startsWith("%%")) || "";
  if (/<br\s*\/?\s*>/i.test(normalized))
    return {
      valid: false,
      empty: false,
      code: normalized,
      reason: "line-break-context",
    };
  if (!/^\s*(flowchart|graph)\s+(TB|TD|BT|RL|LR)\b/i.test(first))
    return {
      valid: false,
      empty: false,
      code: normalized,
      reason: "unsupported-diagram",
    };
  if (
    /%%\s*\{|^\s*click\s+|javascript\s*:|<\/?[a-z][^>]*>|\bon\w+\s*=|@\{|url\s*\(|@import/im.test(
      normalized,
    )
  )
    return {
      valid: false,
      empty: false,
      code: normalized,
      reason: "unsafe-content",
    };
  return { valid: true, empty: false, code: normalized, reason: "" };
}
function mermaidDiagnostic(reason) {
  return (
    {
      "line-break-context":
        "Uma quebra de linha do label não pôde ser preparada com segurança.",
      "unsupported-diagram":
        "Use um diagrama Mermaid do tipo flowchart ou graph.",
      "unsafe-content":
        "O código contém uma instrução não permitida na visualização segura.",
      "render-error":
        "O Mermaid não conseguiu interpretar o código após a preparação segura.",
    }[reason] || "Revise o código Mermaid cadastrado."
  );
}
function safeMermaidSvg(svg) {
  const parser = new DOMParser(),
    doc = parser.parseFromString(String(svg), "image/svg+xml"),
    root = doc.documentElement;
  if (
    root.nodeName.toLowerCase() === "parsererror" ||
    root.querySelector("parsererror")
  )
    throw new Error("MERMAID_SVG_INVALID");
  root
    .querySelectorAll("script,foreignObject,iframe,object,embed,a,image")
    .forEach((node) => node.remove());
  root.querySelectorAll("*").forEach((node) => {
    [...node.attributes].forEach((attr) => {
      const name = attr.name.toLowerCase(),
        value = String(attr.value || "");
      if (
        name.startsWith("on") ||
        (name === "style" && /(javascript:|expression\s*\()/i.test(value)) ||
        ((name === "href" || name === "xlink:href") && !value.startsWith("#"))
      )
        node.removeAttribute(attr.name);
    });
  });
  return document.importNode(root, true);
}
function mermaidErrorMarkup(key, reason = "render-error") {
  return `<div class="mermaid-state error"><strong>Não foi possível renderizar o fluxo cadastrado.</strong><div class="meta" style="margin-top:7px">${safeText(mermaidDiagnostic(reason))}</div><div class="inline-actions" style="justify-content:center;margin-top:12px"><button class="btn small" data-action="view-mermaid-code" data-automation-key="${safeText(key)}">Ver código</button></div></div>`;
}
async function renderMermaidInto(container, code, key) {
  if (!container) return;
  const validation = validateMermaidFlow(code);
  if (validation.empty) {
    container.innerHTML =
      '<div class="mermaid-state">Fluxo ainda não cadastrado.</div>';
    return false;
  }
  if (!validation.valid) {
    container.innerHTML = mermaidErrorMarkup(key, validation.reason);
    return false;
  }
  if (!window.mermaid && window.__mermaidReady) await window.__mermaidReady;
  if (!window.mermaid) {
    container.innerHTML = mermaidErrorMarkup(key, "render-error");
    return false;
  }
  try {
    if (!mermaidInitialized) {
      window.mermaid.initialize({
        startOnLoad: false,
        securityLevel: "strict",
        htmlLabels: false,
        suppressErrorRendering: true,
        theme:
          document.documentElement.dataset.theme === "dark"
            ? "dark"
            : "default",
      });
      mermaidInitialized = true;
    }
    const id = `portal-mermaid-${++mermaidRenderSequence}`,
      result = await window.mermaid.render(id, validation.code);
    container.replaceChildren(safeMermaidSvg(result.svg));
    container.setAttribute("data-rendered", "true");
    return true;
  } catch (_) {
    container.innerHTML = mermaidErrorMarkup(key, "render-error");
    return false;
  }
}
function renderMermaidDiagrams() {
  if (state.route !== "automation" || state.tab !== "process") return;
  document.querySelectorAll("[data-mermaid-key]").forEach((container) => {
    if (container.dataset.renderStarted) return;
    container.dataset.renderStarted = "true";
    const key = container.dataset.mermaidKey;
    renderMermaidInto(container, normalizedMermaidCodeForAutomation(key), key);
  });
}
function isDiagramPanInteractiveTarget(target) {
  return Boolean(
    target?.closest?.('button,a,input,select,textarea,summary,[role="button"]'),
  );
}
function startDiagramPan(event) {
  const viewport = document.getElementById("diagramViewport");
  if (
    !viewport ||
    !document.getElementById("diagramModal").classList.contains("open") ||
    isDiagramPanInteractiveTarget(event.target)
  )
    return;
  if (event.pointerType !== "touch" && event.button !== 0) return;
  if (diagramPanState.active && diagramPanState.pointerId !== event.pointerId)
    return;
  diagramPanState = {
    active: true,
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    startScrollLeft: viewport.scrollLeft,
    startScrollTop: viewport.scrollTop,
  };
  viewport.classList.add("is-panning");
  viewport.setPointerCapture?.(event.pointerId);
  event.preventDefault();
}
function moveDiagramPan(event) {
  const viewport = document.getElementById("diagramViewport");
  if (
    !viewport ||
    !diagramPanState.active ||
    diagramPanState.pointerId !== event.pointerId
  )
    return;
  viewport.scrollLeft =
    diagramPanState.startScrollLeft - (event.clientX - diagramPanState.startX);
  viewport.scrollTop =
    diagramPanState.startScrollTop - (event.clientY - diagramPanState.startY);
  event.preventDefault();
}
function endDiagramPan(event) {
  const viewport = document.getElementById("diagramViewport");
  if (
    !viewport ||
    !diagramPanState.active ||
    (event?.pointerId !== undefined &&
      diagramPanState.pointerId !== event.pointerId)
  )
    return;
  const pointerId = diagramPanState.pointerId;
  diagramPanState = {
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    startScrollLeft: 0,
    startScrollTop: 0,
  };
  viewport.classList.remove("is-panning");
  try {
    if (pointerId !== null && viewport.hasPointerCapture?.(pointerId))
      viewport.releasePointerCapture(pointerId);
  } catch (_) {}
}
function bindDiagramPan() {
  const viewport = document.getElementById("diagramViewport");
  if (!viewport || viewport.dataset.panBound) return;
  viewport.dataset.panBound = "true";
  viewport.addEventListener("pointerdown", startDiagramPan);
  viewport.addEventListener("pointermove", moveDiagramPan);
  viewport.addEventListener("pointerup", endDiagramPan);
  viewport.addEventListener("pointercancel", endDiagramPan);
  viewport.addEventListener("lostpointercapture", endDiagramPan);
}
function clampDiagramZoom(value) {
  return Math.min(
    DIAGRAM_ZOOM_MAX,
    Math.max(
      DIAGRAM_ZOOM_MIN,
      Math.round(Number(value) / DIAGRAM_ZOOM_STEP) * DIAGRAM_ZOOM_STEP,
    ),
  );
}
function captureDiagramNaturalSize() {
  const svg = document.querySelector("#diagramModalBody svg");
  if (!svg) return false;
  const viewBox = svg.viewBox?.baseVal,
    width =
      viewBox?.width ||
      parseFloat(svg.getAttribute("width")) ||
      svg.getBoundingClientRect?.().width ||
      0,
    height =
      viewBox?.height ||
      parseFloat(svg.getAttribute("height")) ||
      svg.getBoundingClientRect?.().height ||
      0;
  if (!width || !height) return false;
  diagramNaturalSize = { width, height };
  svg.style.width = `${width}px`;
  svg.style.height = `${height}px`;
  return true;
}
function updateDiagramZoomControls() {
  const readout = document.getElementById("diagramZoomReadout"),
    modal = document.getElementById("diagramModal");
  if (readout) readout.textContent = `${diagramZoomPercent}%`;
  modal
    ?.querySelector('[data-action="diagram-zoom-out"]')
    ?.toggleAttribute("disabled", diagramZoomPercent <= DIAGRAM_ZOOM_MIN);
  modal
    ?.querySelector('[data-action="diagram-zoom-in"]')
    ?.toggleAttribute("disabled", diagramZoomPercent >= DIAGRAM_ZOOM_MAX);
}
function applyDiagramZoom(value, { preserveCenter = true } = {}) {
  const viewport = document.getElementById("diagramViewport"),
    canvas = document.getElementById("diagramCanvas"),
    body = document.getElementById("diagramModalBody");
  if (!viewport || !canvas || !body) return;
  const oldWidth = canvas.scrollWidth || viewport.clientWidth,
    oldHeight = canvas.scrollHeight || viewport.clientHeight,
    centerX = viewport.scrollLeft + viewport.clientWidth / 2,
    centerY = viewport.scrollTop + viewport.clientHeight / 2;
  diagramZoomPercent = clampDiagramZoom(value);
  const scale = diagramZoomPercent / 100;
  if (!diagramNaturalSize.width) captureDiagramNaturalSize();
  const width = Math.max(
      viewport.clientWidth,
      diagramNaturalSize.width * scale + 48,
    ),
    height = Math.max(
      viewport.clientHeight,
      diagramNaturalSize.height * scale + 48,
    );
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  body.style.transform = `scale(${scale})`;
  body.style.width = `${diagramNaturalSize.width}px`;
  body.style.height = `${diagramNaturalSize.height}px`;
  updateDiagramZoomControls();
  if (preserveCenter && oldWidth && oldHeight) {
    requestAnimationFrame(() => {
      viewport.scrollLeft = Math.max(
        0,
        centerX * (width / oldWidth) - viewport.clientWidth / 2,
      );
      viewport.scrollTop = Math.max(
        0,
        centerY * (height / oldHeight) - viewport.clientHeight / 2,
      );
    });
  }
}
function resetDiagramZoom() {
  applyDiagramZoom(100, { preserveCenter: false });
  const viewport = document.getElementById("diagramViewport");
  if (viewport) {
    viewport.scrollLeft = 0;
    viewport.scrollTop = 0;
  }
}
function fitDiagramZoom() {
  const viewport = document.getElementById("diagramViewport");
  if (!viewport || (!diagramNaturalSize.width && !captureDiagramNaturalSize()))
    return;
  const availableWidth = Math.max(1, viewport.clientWidth - 48),
    availableHeight = Math.max(1, viewport.clientHeight - 48),
    fit =
      Math.min(
        availableWidth / diagramNaturalSize.width,
        availableHeight / diagramNaturalSize.height,
      ) * 100;
  applyDiagramZoom(clampDiagramZoom(fit), { preserveCenter: false });
  viewport.scrollLeft = 0;
  viewport.scrollTop = 0;
}
function initializeExpandedDiagramZoom() {
  if (!captureDiagramNaturalSize()) return;
  diagramZoomPercent = 100;
  resetDiagramZoom();
}
function openMermaidModal(key) {
  const automation = portfolioAutomationByKey(key);
  if (!automation) return;
  expandedMermaidAutomationKey = String(key);
  document.getElementById("diagramModalTitle").textContent =
    `${automationDisplayCode(automation)} · ${automationTitle(automation)}`;
  const modal = document.getElementById("diagramModal"),
    body = document.getElementById("diagramModalBody");
  body.replaceChildren();
  diagramNaturalSize = { width: 0, height: 0 };
  diagramZoomPercent = 100;
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
  bindDiagramPan();
  updateDiagramZoomControls();
  renderMermaidInto(
    body,
    normalizeMermaidSource(automation.fluxoMermaid),
    key,
  ).then((rendered) => {
    if (rendered) initializeExpandedDiagramZoom();
  });
  document.getElementById("diagramModalClose").focus();
}
function closeMermaidModal() {
  endDiagramPan();
  document.getElementById("diagramModal").classList.remove("open");
  document.getElementById("diagramModalBody").replaceChildren();
  document.getElementById("diagramCanvas").removeAttribute("style");
  document.body.style.overflow = "";
  expandedMermaidAutomationKey = "";
  diagramZoomPercent = 100;
  diagramNaturalSize = { width: 0, height: 0 };
}
function openMermaidCodeDrawer(key) {
  closeMermaidModal();
  openDrawer("mermaid-code", key);
}
const state = {
  route: "home",
  automation: automationKey(automations[0]),
  tab: "overview",
  catalogView: "cards",
  catalogSearch: "",
  filters: { solution: [], area: [], tech: [], status: [], progress: [] },
  activeCatalogFilter: null,
  agentView: "cards",
  agentSearch: "",
  agentFilters: { solution: [], area: [], tech: [], status: [], progress: [] },
  activeAgentFilter: null,
  processSearch: "",
  processView: "cards",
  processFilters: { solution: [], process: [], coordinator: [], manager: [] },
  activeProcessFilter: null,
  responsibleSearch: "",
  responsibleFilters: {
    role: [],
    department: [],
    solution: [],
    process: [],
    automation: [],
  },
  activeResponsibleFilter: null,
  listSorts: {
    automations: { key: "code", dir: "asc" },
    agents: { key: "code", dir: "asc" },
    processes: { key: "name", dir: "asc" },
    responsibles: { key: "name", dir: "asc" },
    vms: { key: "name", dir: "asc" },
    systems: { key: "name", dir: "asc" },
    applications: { key: "Nome", dir: "asc" },
    sources: { key: "label", dir: "asc" },
    support: { key: "created", dir: "desc" },
  },
  monitoring: {
    filters: { at: "", month: "", period: "30", area: "", solution: "", manager: "", coordinator: "" },
    compare: true,
    trendMode: "volume",
    rankSort: "exceptions",
  },
  productivityLoading: false,
  productivityLastSuccessfulUpdate:
    safeStorageGet(PRODUCTIVITY_LAST_UPDATE_KEY) || productivityService.cachedUpdate || "",
  productivityRefresh: { kind: "idle", message: "" },
  productivitySourceStatus: {
    available: Boolean(productivityRows.length),
    message: productivityRows.length
      ? `${productivityRows.length} registros da extração de teste`
      : "Aguardando primeira atualização",
  },
  indicators: {
    view: "strategic",
    area: "",
    solution: "",
    tech: "",
    status: "",
    progress: "",
    search: "",
    sortKey: "code",
    sortDir: "asc",
  },
  knowledgeFilter: "Todos",
  faqSearch: "",
  promptSearch: "",
  globalRefreshLoading: false,
  globalRefresh: { kind: "idle", message: "Atualizar todas as fontes" },
  portfolioLoading: false,
  portfolioLastSuccessfulUpdate:
    safeStorageGet(PORTFOLIO_LAST_UPDATE_KEY) ||
    portfolioAutomationService.cachedUpdate ||
    "",
  portfolioRefresh: { kind: "idle", message: "" },
  portfolioSourceStatus: {
    available: portfolioAutomationService.hasRealData,
    message: portfolioAutomationService.hasRealData
      ? `${automations.length} registros carregados`
      : `${automations.length} registros demonstrativos preservados`,
  },
  automationOrigin: null,
  applicationSearch: "",
  applicationFilters: { status: "", type: "", deployment: "" },
  applicationLoading: false,
  applicationLastSuccessfulUpdate:
    safeStorageGet(APPLICATION_LAST_UPDATE_KEY) ||
    applicationService.cachedUpdate ||
    "",
  applicationRefresh: { kind: "idle", message: "" },
  applicationSourceStatus: {
    available: Boolean(applications.length),
    message: applications.length
      ? `${applications.length} registros preservados`
      : "Aguardando primeira atualização",
  },
  vmSearch: "",
  vmFilters: { environment: "", status: "", os: "", profile: "Demonstração" },
  vmLoading: false,
  vmSourceStatus: initialVmSourceStatus(),
  vmLastSuccessfulUpdate:
    safeStorageGet(VM_LAST_UPDATE_KEY) ||
    virtualMachineService.cachedUpdate ||
    "",
  vmRefresh: { kind: "idle", message: "" },
  supportSearch: "",
  supportFilters: {
    period: "30",
    project: "",
    type: "",
    status: "",
    assignee: "",
    automation: "",
  },
  supportView: "kanban",
  supportLoading: false,
  supportLastSuccessfulUpdate:
    safeStorageGet(SUSTENTACAO_LAST_UPDATE_KEY) ||
    sustentacaoService.cachedUpdate ||
    SUSTENTACAO_SNAPSHOT_UPDATED_AT,
  supportRefresh: { kind: "idle", message: "" },
  supportSourceStatus: {
    available: Boolean(sustentacaoService.cachedRows),
    message: sustentacaoService.cachedRows
      ? `${supportTickets.length} registros preservados`
      : `${supportTickets.length} registros da amostra fictícia local`,
  },
  processSourceLoading: false,
  processSourceLastSuccessfulUpdate:
    safeStorageGet(PROCESS_SOURCE_LAST_UPDATE_KEY) || "2026-12-01T13:43:34Z",
  processSourceRefresh: { kind: "idle", message: "" },
  processSourceStatus: {
    available: true,
    message: `${processSourceRows.length} registros da última carga válida`,
  },
  documentLoading: false,
  documentLastSuccessfulUpdate:
    safeStorageGet(DOCUMENT_LAST_UPDATE_KEY) ||
    documentService.cachedUpdate ||
    "",
  documentRefresh: { kind: "idle", message: "" },
  documentSourceStatus: {
    available: documentService.hasSnapshot,
    message: documentService.hasSnapshot
      ? `${automationDocuments.length} registros preservados`
      : "Aguardando primeira atualização",
  },
  valueSystemSearch: "",
  valueSystemFilters: { macro: "", process: "", leader: "" },
  valueSystemView: "architecture",
  valueSystemConcept: "macroprocesso",
  valueSystemConceptOpen: false,
  valueSystemExpandedMacros: [],
  valueSystemExpandedProcesses: [],
  valueSystemSideExpanded: { processes: false, leaders: false },
  sidebarCollapsed: safeStorageGet("chapter-demo-sidebar-collapsed") === "true",
  navOpen: {
    portfolio: true,
    support: true,
    infrastructure: true,
    management: false,
  },
  recent: JSON.parse(
    safeStorageGet("chapter-demo-recent") ||
      JSON.stringify(automations.slice(0, 3).map(automationKey)),
  ),
};
const nav = [
  { id: "home", label: "Visão Geral", icon: "home", route: "home" },
  {
    id: "portfolio",
    label: "Portfólio",
    icon: "portfolio",
    items: [
      ["automations", "bot", "Automações"],
      ["processes", "flow", "Processos"],
      ["agents", "agent", "Agentes"],
    ],
  },
  {
    id: "support",
    label: "Sustentação",
    icon: "support",
    items: [
      ["support-operation", "operation", "Operação"],
      ["support-incidents", "incident", "Incidentes"],
      ["support-requests", "request", "Requisições"],
    ],
  },
  {
    id: "infrastructure",
    label: "Infraestrutura",
    icon: "infrastructure",
    items: [
      ["vms", "server", "Máquinas Virtuais"],
      ["applications", "grid", "Aplicações"],
    ],
  },
  {
    id: "management",
    label: "Gestão (beta)",
    icon: "management",
    items: [
      ["monitoring", "monitoring", "Monitoramento"],
      ["indicators", "indicators", "Indicadores"],
      ["governance", "governance", "Governança"],
      ["value-system", "valueSystem", "Sistema de valor"],
      ["people", "responsible", "Responsáveis"],
    ],
  },
];
let responsibles = [];
function rebuildPortfolioDerivedCollections() {
  processes = processService.build();
  if (portfolioAutomationService.hasRealData) {
    systems = [];
    systemCatalog = [];
    responsibles = responsibleService.buildFromPortfolio();
    people = responsibles.map((item) => ({
      name: item.displayName,
      email: item.email,
      group: item.responsibilityTypes.join(", "),
      role: item.roles.join(", "),
      area: item.departments.join(", "),
      duty: null,
      channel: null,
      autos: item.automations.map((automation) => automation.key),
    }));
    automationSystems = [];
    automationBaseUsers = [];
    automationGovernance = [];
    automationDependencies = [];
    automationChanges = automations
      .filter((a) => a.modificadoEm)
      .map((a, index) => {
        const date = new Date(a.modificadoEm);
        return {
          id: `portfolio-change-${index}`,
          automationId: a.id,
          date: formatSourceDate(a.modificadoEm) || String(a.modificadoEm),
          iso: Number.isNaN(date.getTime())
            ? ""
            : date.toISOString().slice(0, 10),
          type: "Atualização da fonte",
          summary: "Cadastro atualizado na amostra local",
          detail: a.etapa
            ? `Etapa registrada: ${a.etapa}`
            : "Registro alterado na amostra local.",
        };
      });
  } else {
    systemCatalog = [
      ...new Set([
        ...automations.map((a) => a.system).filter(Boolean),
        ...automationSystems.map((r) => r.name),
      ]),
    ].map((name) => {
      const related = automations.filter(
        (a) =>
          a.system === name ||
          automationSystems.some(
            (r) => r.automationId === a.id && r.name === name,
          ),
      );
      return {
        name,
        type:
          name === "ERP Exemplo"
            ? "ERP"
            : name.includes("biblioteca fictícia")
              ? "Colaboração"
              : "Aplicação",
        owner: related[0]?.owner || null,
        criticality: [
          "ERP Exemplo",
          "Núcleo Aurora",
          "Portal Aurora",
          "Sistema Interno",
        ].includes(name)
          ? "Alta"
          : "Média",
        automations: related,
      };
    });
    systems = [...systemCatalog];
    responsibles = responsibleService.buildFromPortfolio();
    if (!responsibles.length)
      responsibles = people.map((person, index) => ({
        id: `legacy-responsible-${index + 1}`,
        logicalKey: `legacy:${index}`,
        name: person.name,
        email: person.email || null,
        displayName: person.name,
        roles: [person.role].filter(Boolean),
        responsibilityTypes: [person.group].filter(Boolean),
        filterRoles: [person.group, person.role].filter(Boolean),
        departments: [person.area].filter(Boolean),
        solutions: [],
        processes: [],
        automations: (person.autos || []).map((code) => {
          const automation = automations.find(
            (item) =>
              automationDisplayCode(item) === code || item.code === code,
          );
          return automation
            ? {
                key: automationKey(automation),
                code: automationDisplayCode(automation),
                name: automationTitle(automation),
              }
            : { key: code, code, name: code };
        }),
        sourceRecords: [],
        source: "legacy-fallback",
      }));
  }
}
function reconcilePortfolioFilters() {
  for (const key of Object.keys(state.filters)) {
    const available = new Set(catalogFilterValues(key).map(String));
    state.filters[key] = (
      Array.isArray(state.filters[key]) ? state.filters[key] : []
    ).filter((value) => available.has(String(value)));
  }
  for (const key of Object.keys(state.agentFilters)) {
    const available = new Set(agentFilterValues(key).map(String));
    state.agentFilters[key] = (
      Array.isArray(state.agentFilters[key]) ? state.agentFilters[key] : []
    ).filter((value) => available.has(String(value)));
  }
  if (
    state.automation &&
    !automations.some(
      (item) => automationKey(item) === String(state.automation),
    )
  )
    state.automation = automationKey(automations[0]);
}
function reconcileProcessFilters() {
  for (const key of Object.keys(state.processFilters)) {
    const available = new Set(processFilterValues(key).map(String));
    state.processFilters[key] = (
      Array.isArray(state.processFilters[key]) ? state.processFilters[key] : []
    ).filter((value) => available.has(String(value)));
  }
}
function reconcileResponsibleFilters() {
  for (const key of Object.keys(state.responsibleFilters)) {
    const available = new Set(responsibleFilterValues(key).map(String));
    state.responsibleFilters[key] = (
      Array.isArray(state.responsibleFilters[key])
        ? state.responsibleFilters[key]
        : []
    ).filter((value) => available.has(String(value)));
  }
}
async function syncPortfolio() {
  if (state.portfolioLoading) return;
  state.portfolioLoading = true;
  state.portfolioRefresh = { kind: "loading", message: "Atualizando..." };
  render();
  try {
    const result = await portfolioAutomationService.refresh(automations);
    if (result.complete) {
      automations.splice(0, automations.length, ...result.rows);
      rebuildPortfolioDerivedCollections();
      reconcilePortfolioFilters();
      reconcileProcessFilters();
      reconcileResponsibleFilters();
      state.portfolioLastSuccessfulUpdate = result.updatedAt;
      safeStorageSet(PORTFOLIO_LAST_UPDATE_KEY, result.updatedAt);
      const solutionWarning = (result.warnings || []).find(
        (item) => item.code === "PORTFOLIO_SOLUTION_STRINGIFIED",
      );
      state.portfolioSourceStatus = {
        available: true,
        message: `${automations.length} registros atualizados`,
      };
      state.portfolioRefresh = solutionWarning
        ? {
            kind: "warning",
            message: `Dados atualizados, mas ${solutionWarning.count} registro${solutionWarning.count === 1 ? "" : "s"} chegaram com Solução serializada como [object Object]. Corrija os dados locais para preservar o array de objetos Value.`,
          }
        : { kind: "success", message: "Dados atualizados" };
      toast(
        solutionWarning
          ? "Catálogo atualizado com alerta no campo Solução."
          : "Catálogo de automações atualizado.",
      );
    } else {
      state.portfolioSourceStatus = {
        available: false,
        message: `${automations.length} registros preservados`,
      };
      state.portfolioRefresh = {
        kind: "warning",
        message:
          "Não foi possível atualizar o catálogo agora. O último conjunto válido permanece visível.",
      };
      toast("Não foi possível atualizar o catálogo neste momento.");
    }
  } finally {
    state.portfolioLoading = false;
    render();
  }
}
async function syncApplications() {
  if (state.applicationLoading) return;
  state.applicationLoading = true;
  state.applicationRefresh = { kind: "loading", message: "Atualizando..." };
  render();
  try {
    const result = await applicationService.refresh();
    applications.splice(0, applications.length, ...result.rows);
    state.applicationLastSuccessfulUpdate = result.updatedAt;
    safeStorageSet(APPLICATION_LAST_UPDATE_KEY, result.updatedAt);
    state.applicationSourceStatus = {
      available: true,
      message: `${applications.length} registros atualizados`,
    };
    state.applicationRefresh = {
      kind: "success",
      message: "Aplicações atualizadas",
    };
  } catch (_) {
    state.applicationSourceStatus = {
      available: false,
      message: applications.length
        ? `${applications.length} registros preservados`
        : "Aguardando primeira atualização",
    };
    state.applicationRefresh = {
      kind: "warning",
      message:
        "Não foi possível atualizar as aplicações agora. O último conjunto válido permanece visível.",
    };
  } finally {
    state.applicationLoading = false;
    render();
  }
}


async function syncProductivity() {
  if (state.productivityLoading) return;
  state.productivityLoading = true;
  state.productivityRefresh = { kind: "loading", message: "Atualizando produtividade..." };
  render();
  try {
    const result = await productivityService.refresh();
    productivityRows.splice(0, productivityRows.length, ...result.rows);
    productivityDataMode = "live";
    state.productivityLastSuccessfulUpdate = result.updatedAt;
    safeStorageSet(PRODUCTIVITY_LAST_UPDATE_KEY, result.updatedAt);
    state.productivitySourceStatus = { available: true, message: `${productivityRows.length} registros atualizados` };
    state.productivityRefresh = { kind: "success", message: "Produtividade atualizada" };
  } catch (_) {
    state.productivitySourceStatus = {
      available: false,
      message: productivityRows.length
        ? `${productivityRows.length} registros ${productivityDataMode === "test" ? "de teste" : "preservados"}`
        : "Aguardando primeira atualização",
    };
    state.productivityRefresh = {
      kind: "warning",
      message: productivityDataMode === "test"
        ? "A integração não respondeu. A extração de teste permanece visível."
        : "Não foi possível atualizar a produtividade agora. O último conjunto válido permanece visível.",
    };
  } finally {
    state.productivityLoading = false;
    render();
  }
}

async function syncAllDataSources() {
  if (state.globalRefreshLoading) return;
  if (
    state.portfolioLoading ||
    state.applicationLoading ||
    state.productivityLoading ||
    state.vmLoading ||
    state.supportLoading ||
    state.processSourceLoading ||
    state.documentLoading
  ) {
    toast("Uma atualização já está em andamento.");
    return;
  }
  state.globalRefreshLoading = true;
  state.globalRefresh = {
    kind: "loading",
    message: "Atualizando todas as fontes de dados...",
  };
  render();
  try {
    await Promise.allSettled([
      syncPortfolio(),
      syncApplications(),
      syncProductivity(),
      syncVirtualMachines(),
      syncSustentacao(),
      syncProcessSource(),
      syncDocuments(),
    ]);
    const results = [
        ["Portfólio", state.portfolioRefresh],
        ["Aplicações", state.applicationRefresh],
        ["Produtividade", state.productivityRefresh],
        ["Máquinas Virtuais", state.vmRefresh],
        ["Sustentação", state.supportRefresh],
        ["Processos", state.processSourceRefresh],
        ["Documentação", state.documentRefresh],
      ],
      alerts = results
        .filter(([, result]) => result?.kind === "warning")
        .map(([label]) => label);
    state.globalRefresh = alerts.length
      ? {
          kind: "warning",
          message: `Atualização concluída com alerta em: ${alerts.join(", ")}.`,
        }
      : {
          kind: "success",
          message: "Todas as amostras fictícias foram recarregadas.",
        };
  } catch (_) {
    state.globalRefresh = {
      kind: "warning",
      message:
        "A atualização global foi concluída com falhas. Os últimos conjuntos válidos foram preservados.",
    };
  } finally {
    state.globalRefreshLoading = false;
    render();
    toast(state.globalRefresh.message);
  }
}
rebuildPortfolioDerivedCollections();
function formatRegistryDate(value) {
  if (!value) return "Não informada";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? String(value)
    : `${date.toLocaleDateString("pt-BR")} às ${date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`;
}
function sidebar() {
  const items = nav
    .map((group) => {
      if (group.route)
        return `<button class="nav-item nav-direct ${state.route === group.route ? "active" : ""}" data-route="${group.route}" title="${group.label}">${I(group.icon)}<span>${group.label}</span></button>`;
      const active = group.items.some(([route]) => state.route === route),
        open = Boolean(state.navOpen[group.id]);
      return `<div class="nav-group ${open ? "open" : ""} ${active ? "active-group" : ""}"><button class="nav-group-toggle" data-action="toggle-nav-group" data-nav-group="${group.id}" aria-expanded="${open}" title="${group.label}">${I(group.icon)}<span>${group.label}</span><span class="nav-chevron">${I("chev")}</span></button><div class="nav-submenu" aria-label="${group.label}">${group.items.map(([route, icon, label]) => `<button class="nav-item ${state.route === route ? "active" : ""}" data-route="${route}" title="${label}">${I(icon)}<span>${label}</span></button>`).join("")}</div></div>`;
    })
    .join("");
  return (
    items +
    `<div class="sidebar-foot"><small class="sidebar-version">Chapter Processos &amp; automação v${VERSION.portal} · Prompt v${VERSION.prompt}</small><button class="sidebar-source-link ${state.route === "sources" ? "active" : ""}" data-route="sources" aria-label="Abrir Fontes de Dados">${I("database")}<span>Fontes de Dados</span></button><div class="sidebar-utility"><button data-route="about">Sobre</button><button data-route="changelog">Changelog</button><button data-route="prompt">Prompt</button></div></div>`
  );
}
function badge(status) {
  const cls =
    status === "Produção" || status === "Vigente"
      ? "success"
      : status === "Piloto"
        ? "info"
        : status === "Manutenção"
          ? "warning"
          : status === "Planejada"
            ? ""
            : "info";
  return `<span class="badge ${cls}"><i class="dot"></i>${status}</span>`;
}
function personCard(p) {
  const name = safeText(p.name || "Pessoa sem nome"),
    role = safeText(
      [p.role, p.area].filter(Boolean).join(" · ") ||
        "Informação não cadastrada",
    );
  return `<div class="person"><div class="person-avatar">${name
    .split(" ")
    .map((x) => x[0])
    .slice(0, 2)
    .join(
      "",
    )}</div><div><strong>${name}</strong><span>${role}</span></div><button class="icon-btn" style="margin-left:auto" data-drawer="person" data-name="${name}" aria-label="Ver ${name}">${I("external")}</button></div>`;
}
function responsibilityPerson(p) {const name=safeText(p.name||"Pessoa fictícia");return `<div class="responsible-name"><span class="person-avatar">${name.slice(0,1)}</span><strong>${name}</strong><button class="icon-btn" data-drawer="person" data-name="${name}" aria-label="Ver ${name}">${I("external")}</button></div>`;}
function autoCard(a) {
  const code = automationDisplayCode(a),
    name = safeText(automationTitle(a)),
    desc = a.desc ? `<p>${safeText(a.desc)}</p>` : "",
    meta = [
      a.status ? badge(safeText(a.status)) : "",
      a.tech ? `<span class="badge info">${safeText(a.tech)}</span>` : "",
    ].join(""),
    rows = [
      ["Área", a.area],
      ["Solução", automationSolutionsText(a)],
      ["Processo", a.process],
      ["Progresso", a.progress],
      ["Modificado", formatSourceDate(a.modificadoEm || a.review)],
    ].filter(
      ([, value]) => value !== null && value !== undefined && value !== "",
    );
  return `<article class="card hover automation-card"><div><span class="code">${safeText(code)}</span></div><h3>${name}</h3>${desc}${meta ? `<div class="badges">${meta}</div>` : ""}${rows.length ? `<dl>${rows.map(([label, value]) => `<div><dt>${label}</dt><dd>${safeText(value)}</dd></div>`).join("")}</dl>` : ""}${automationReferenceControl(code, "Ver automação →", { className: "card-link", icon: false, ariaLabel: `Ver automação ${automationTitle(a)}` })}</article>`;
}
const MANAGEMENT_ROUTES = new Set(["monitoring", "indicators", "governance", "value-system", "people"]);
function managementConstructionNotice() {
  return `<div class="management-construction-notice" role="note" aria-label="Funcionalidade beta em construção"><strong class="management-construction-label">EM CONSTRUÇÃO</strong><span class="management-construction-message">Esta funcionalidade está em desenvolvimento e validação. As informações apresentadas podem sofrer alterações.</span><span class="management-construction-badge">BETA</span></div>`;
}
function pageHead(eyebrow, title, sub, actions = "") {
  const header = `<header class="page-head"><div><div class="eyebrow">${eyebrow}</div><h1 class="page-title">${title}</h1><p class="page-sub">${sub}</p></div>${actions ? `<div class="head-actions">${actions}</div>` : ""}</header>`;
  return MANAGEMENT_ROUTES.has(state.route) ? header + managementConstructionNotice() : header;
}
function governanceFor(a) {
  if (a?.source === "portfolio-flow")
    return {
      quality: null,
      pending: [],
      lastReview: formatSourceDate(a.modificadoEm),
      nextReview: null,
      reviewedBy: portfolioOwner(a),
      reviewRule: null,
      reviewState: null,
      hasContingency: null,
      hasDocumentation: Boolean(a.linkRelacionado || a.arquivoReferenciaDemo),
      hasResponsible: automationPeople(a).length > 0,
    };
  return (
    automationGovernance.find((g) => g.automationId === a.id) || {
      quality: "Necessita revisão",
      pending: ["Governança não cadastrada"],
      lastReview: "—",
      nextReview: "—",
      reviewedBy: "—",
      reviewRule: "—",
      reviewState: "Aguardando revisão",
      hasContingency: false,
      hasDocumentation: false,
      hasResponsible: false,
    }
  );
}
function qualityBadge(value) {
  const cls =
    value === "Completo"
      ? "success"
      : value === "Parcial"
        ? "warning"
        : "danger";
  return `<span class="badge ${cls}"><i class="dot"></i>${value}</span>`;
}
function dependencyAction(d) {
  if (d.type === "Automação") return automationReferenceControl(d.name, d.name);
  if (d.type === "Sistema") {
    const system = resolveSystemReference(d.name);
    return system
      ? `<button class="relation-link" data-system-name="${safeText(system.name)}">${I("server")}${safeText(d.name)}</button>`
      : `<span class="badge">${I("server")}${safeText(d.name)}</span>`;
  }
  if (d.type === "Processo") {
    const process = resolveProcessReference(d.name);
    return process
      ? `<button class="relation-link" data-process-name="${safeText(process.name)}">${I("flow")}${safeText(d.name)}</button>`
      : `<span class="badge">${I("flow")}${safeText(d.name)}</span>`;
  }
  return `<span class="badge">${I("file")}${safeText(d.name)}</span>`;
}
function home() {
  const recent = state.recent
    .map((key) => automations.find((a) => automationKey(a) === String(key)))
    .filter(Boolean)
    .slice(0, 3);
  const updated = [...automations]
    .filter((a) => a.modificadoEm || a.review)
    .sort((a, b) =>
      String(b.modificadoEm || b.review).localeCompare(
        String(a.modificadoEm || a.review),
      ),
    )
    .slice(0, 3);
  return `<section class="hero"><div class="eyebrow">VISÃO DAS AUTOMAÇÕES · RESPONSABILIDADES CLARAS</div><h1>Chapter Processos &amp; automação</h1><p>Visão centralizada sobre o que cada automação faz, como funciona e quem responde por seus resultados, decisões e sustentação.</p><div class="hero-search">${I("search")}<input id="heroSearch" placeholder="Busque por automação, código, processo, solução ou área..." aria-label="Pesquisar no portal"><button data-action="hero-search" aria-label="Pesquisar">→</button></div></section><div class="grid cols-4 quick">${[
    ["automations", "bot", "Automações", "Catálogo centralizado"],
    ["processes", "flow", "Processos", "Jornadas relacionadas"],
    [
      "support-operation",
      "history",
      "Sustentação",
      "Operação, incidentes e requisições",
    ],
    ["indicators", "grid", "Indicadores", "Gestão e portfólio"],
  ]
    .map(
      (x) =>
        `<button class="card hover" data-route="${x[0]}" style="text-align:left;border:1px solid var(--border)"><span class="q-icon">${I(x[1])}</span><strong>${x[2]}</strong><div class="meta">${x[3]}</div></button>`,
    )
    .join(
      "",
    )}</div><section class="section"><div class="section-head"><div><div class="kicker">CONTINUE DE ONDE PAROU</div><h2>Acessados recentemente</h2></div><button class="btn ghost small" data-route="automations">Ver catálogo →</button></div><div class="grid cols-3">${recent.length ? recent.map(autoCard).join("") : '<div class="card empty">Nenhum acesso recente no conjunto atual.</div>'}</div></section><section class="section"><div class="section-head"><div><div class="kicker">NOVIDADES DO PORTFÓLIO</div><h2>Atualizados recentemente</h2></div><button class="btn ghost small" data-route="automations">Ver todas →</button></div><div class="grid cols-3">${updated.length ? updated.map((a) => `<article class="card hover"><div class="eyebrow">${safeText(automationDisplayCode(a))}</div><h3>${safeText(automationTitle(a))}</h3>${a.etapa ? `<p><strong>${safeText(a.etapa)}</strong></p>` : ""}<div class="meta">Atualizado em ${safeText(formatSourceDate(a.modificadoEm || a.review) || "Data não informada")}</div><button class="btn small" style="margin-top:18px" data-automation-ref="${safeText(automationDisplayCode(a))}">Acessar automação →</button></article>`).join("") : '<div class="card empty">Nenhuma data de atualização disponível.</div>'}</div></section>`;
}
const CATALOG_FILTER_DEFS = Object.freeze([
  { key: "solution", label: "Solução", allLabel: "Todas as soluções" },
  { key: "area", label: "Área", allLabel: "Todas as áreas" },
  { key: "tech", label: "Tipo de automação", allLabel: "Todos os tipos" },
  { key: "status", label: "Status", allLabel: "Todos os status" },
  { key: "progress", label: "Progresso", allLabel: "Todos os progressos" },
]);
function catalogItemValues(item, key) {
  return key === "solution"
    ? automationSolutions(item)
    : normalizePortfolioChoiceValues(item?.[key]);
}
function catalogFilterValues(key) {
  return [
    ...new Set(
      automationCatalogItems()
        .flatMap((item) => catalogItemValues(item, key))
        .filter(
          (value) => value !== null && value !== undefined && value !== "",
        ),
    ),
  ].sort((a, b) => String(a).localeCompare(String(b), "pt-BR"));
}
function catalogSelectedValues(key) {
  return Array.isArray(state.filters[key]) ? state.filters[key] : [];
}
function multiFilterControl(def) {
  const values = catalogFilterValues(def.key),
    selected = catalogSelectedValues(def.key),
    open = state.activeCatalogFilter === def.key,
    summary = selected.length
      ? `${selected.length} selecionado${selected.length > 1 ? "s" : ""}`
      : def.allLabel;
  return `<details class="multi-filter" data-multi-filter="${def.key}" ${open ? "open" : ""}><summary aria-label="${safeText(def.label)}: ${safeText(summary)}"><span>${safeText(def.label)}</span><span class="multi-filter-count ${selected.length ? "active" : ""}">${selected.length || "0"}</span></summary><div class="multi-filter-panel" role="group" aria-label="Opções de ${safeText(def.label)}">${values.length > 7 ? `<input class="multi-filter-search" type="search" data-filter-search="${def.key}" placeholder="Buscar em ${safeText(def.label)}..." aria-label="Buscar opções de ${safeText(def.label)}">` : ""}<div class="multi-filter-options">${
    values.length
      ? values
          .map((value, index) => {
            const checked = selected.some(
                (item) => String(item) === String(value),
              ),
              id = `mf-${def.key}-${index}`;
            return `<label class="multi-option" data-filter-option-row data-search-value="${safeText(normalizeFieldName(value))}" for="${id}"><input id="${id}" type="checkbox" data-filter-option="${def.key}" value="${safeText(value)}" ${checked ? "checked" : ""}><span>${safeText(value)}</span></label>`;
          })
          .join("")
      : '<span class="filter-empty-note">Nenhuma opção disponível.</span>'
  }</div>${selected.length ? `<div class="multi-filter-foot"><button class="btn ghost small" data-action="clear-filter-key" data-filter-key="${def.key}">Limpar filtro</button></div>` : ""}</div></details>`;
}
function activeCatalogFilterCount() {
  return Object.values(state.filters).reduce(
    (total, values) => total + (Array.isArray(values) ? values.length : 0),
    0,
  );
}
function catalogFilterChips() {
  const chips = CATALOG_FILTER_DEFS.flatMap((def) =>
    catalogSelectedValues(def.key).map(
      (value) =>
        `<span class="filter-chip"><span class="filter-chip-label">${safeText(def.label)}:</span><span>${safeText(value)}</span><button type="button" data-action="remove-filter-value" data-filter-key="${def.key}" data-filter-value="${safeText(value)}" aria-label="Remover ${safeText(value)} do filtro ${safeText(def.label)}">${I("close")}</button></span>`,
    ),
  );
  return chips.length
    ? `<div class="catalog-filter-chips" aria-label="Filtros selecionados">${chips.join("")}</div>`
    : "";
}
function listSortState(scope) {
  return state.listSorts[scope] || { key: "name", dir: "asc" };
}
function compareListValues(a, b, direction = "asc") {
  const empty = (value) =>
      value === null || value === undefined || value === "",
    aEmpty = empty(a),
    bEmpty = empty(b);
  if (aEmpty && bEmpty) return 0;
  if (aEmpty) return 1;
  if (bEmpty) return -1;
  const factor = direction === "desc" ? -1 : 1;
  if (typeof a === "number" && typeof b === "number") return (a - b) * factor;
  return (
    String(a).localeCompare(String(b), "pt-BR", {
      numeric: true,
      sensitivity: "base",
    }) * factor
  );
}
function sortedListRows(rows, scope, valueFor) {
  const sort = listSortState(scope);
  return [...rows].sort((a, b) =>
    compareListValues(valueFor(a, sort.key), valueFor(b, sort.key), sort.dir),
  );
}
function listSortArrow(scope, key) {
  const sort = listSortState(scope);
  return sort.key === key ? (sort.dir === "asc" ? "↑" : "↓") : "";
}
function columnSortButton(label, scope, key) {
  const sort = listSortState(scope),
    active = sort.key === key,
    arrow = listSortArrow(scope, key),
    next = active && sort.dir === "asc" ? "decrescente" : "crescente";
  return `<button class="column-sort-button" data-action="column-sort" data-sort-scope="${safeText(scope)}" data-sort-key="${safeText(key)}" aria-label="Ordenar ${safeText(label)} em ordem ${next}">${safeText(label)}${arrow ? ` <span class="sort-arrow" aria-hidden="true">${arrow}</span>` : ""}</button>`;
}
function sortableColumnHeader(label, scope, key) {
  const sort = listSortState(scope),
    aria =
      sort.key === key
        ? sort.dir === "asc"
          ? "ascending"
          : "descending"
        : "none";
  return `<th class="sortable-column" aria-sort="${aria}">${columnSortButton(label, scope, key)}</th>`;
}
function sortableListHeader(label, scope, key) {
  const sort = listSortState(scope),
    aria =
      sort.key === key
        ? sort.dir === "asc"
          ? "ascending"
          : "descending"
        : "none";
  return `<span role="columnheader" aria-sort="${aria}">${columnSortButton(label, scope, key)}</span>`;
}
function toggleListSort(scope, key) {
  const sort = state.listSorts[scope];
  if (!sort) return;
  if (sort.key === key) sort.dir = sort.dir === "asc" ? "desc" : "asc";
  else {
    sort.key = key;
    sort.dir = "asc";
  }
}
function getFilteredAutomations() {
  const filtered = automationCatalogItems().filter((item) => {
    const query = normalizeFieldName(state.catalogSearch),
      haystack = [
        automationDisplayCode(item),
        item.codigo,
        item.nomeDev,
        item.name,
        item.desc,
        item.area,
        ...automationSolutions(item),
        item.process,
        item.status,
        item.progress,
        item.stage,
        item.tech,
        item.empresa,
        ...normalizePortfolioVmReferences(item.vm).map(
          (reference) => reference.name,
        ),
        ...automationPeople(item).flatMap((person) => [
          person.name,
          person.email,
        ]),
      ]
        .filter((value) => value !== null && value !== undefined)
        .join(" ");
    if (query && !normalizeFieldName(haystack).includes(query)) return false;
    return CATALOG_FILTER_DEFS.every((def) => {
      const selected = catalogSelectedValues(def.key),
        itemValues = catalogItemValues(item, def.key);
      return (
        !selected.length ||
        selected.some((value) =>
          itemValues.some((itemValue) => String(itemValue) === String(value)),
        )
      );
    });
  });
  return sortedListRows(
    filtered,
    "automations",
    (item, key) =>
      ({
        code: automationDisplayCode(item),
        name: automationTitle(item),
        area: item.area,
        tech: item.tech,
        status: item.status,
      })[key] ?? "",
  );
}
function automationsPage() {
  const rows = getFilteredAutomations(),
    total = automationCatalogItems().length,
    activeCount = activeCatalogFilterCount(),
    body =
      state.catalogView === "cards"
        ? `<div class="grid cols-3">${rows.map(autoCard).join("")}</div>`
        : `<div class="list-view automation-list" role="table" aria-label="Automações filtradas"><div class="automation-list-head" role="row">${sortableListHeader("Código", "automations", "code")}${sortableListHeader("Automação", "automations", "name")}${sortableListHeader("Área", "automations", "area")}${sortableListHeader("Tipo", "automations", "tech")}${sortableListHeader("Status", "automations", "status")}<span aria-hidden="true"></span></div>${rows.map((item) => `<div class="list-row" role="row"><strong role="cell" style="color:var(--blue)">${safeText(automationDisplayCode(item))}</strong><div role="cell"><strong>${safeText(automationTitle(item))}</strong><div class="meta">${safeText(item.process || "Processo não informado")}</div></div><span role="cell">${safeText(item.area || "—")}</span><span role="cell">${safeText(item.tech || "—")}</span><span role="cell">${item.status ? badge(safeText(item.status)) : "—"}</span><span role="cell"><button class="btn small" data-automation-ref="${safeText(automationDisplayCode(item))}">Abrir</button></span></div>`).join("")}</div>`;
  return (
    pageHead(
      "PORTFÓLIO",
      "Automações",
      "Consulte os registros fictícios do catálogo, suas relações e responsáveis.",
      `<div class="vm-head-actions"><div class="vm-action-row"><button class="btn" data-export="automations">${I("file")} Exportar dados</button></div><span class="vm-last-update">${safeText(formatVmLastUpdate(state.portfolioLastSuccessfulUpdate))}</span></div>`,
    ) +
    `${state.portfolioRefresh.message ? `<div class="vm-refresh-state ${state.portfolioRefresh.kind}" role="status" aria-live="polite">${safeText(state.portfolioRefresh.message)}</div>` : ""}<div class="catalog-filterbar"><div class="catalog-filter-row"><div class="field search">${I("search")}<input id="catalogSearch" value="${safeText(state.catalogSearch)}" placeholder="Buscar no catálogo..." aria-label="Buscar automações"></div>${CATALOG_FILTER_DEFS.map(multiFilterControl).join("")}<div class="catalog-filter-actions"><span class="meta">${activeCount} ${activeCount === 1 ? "seleção" : "seleções"}</span><button class="btn small" data-action="clear-filters" ${!activeCount && !state.catalogSearch ? "disabled" : ""}>Limpar tudo</button><div class="view-toggle" aria-label="Modo de exibição"><button data-view="cards" class="${state.catalogView === "cards" ? "active" : ""}" aria-label="Cards">${I("grid")}</button><button data-view="list" class="${state.catalogView === "list" ? "active" : ""}" aria-label="Lista">${I("list")}</button></div></div></div>${catalogFilterChips()}</div><div class="meta" style="margin:0 0 14px" aria-live="polite">${rows.length} de ${total} automações</div>${rows.length ? body : `<div class="card empty"><h3>Nenhuma automação encontrada</h3><p>Revise a busca ou remova uma seleção.</p><button class="btn" data-action="clear-filters">Limpar tudo</button></div>`}`
  );
}
function agentFilterValues(key) {
  return [
    ...new Set(
      agentCatalogItems()
        .flatMap((item) => catalogItemValues(item, key))
        .filter(
          (value) => value !== null && value !== undefined && value !== "",
        ),
    ),
  ].sort((a, b) => String(a).localeCompare(String(b), "pt-BR"));
}
function agentSelectedValues(key) {
  return Array.isArray(state.agentFilters[key]) ? state.agentFilters[key] : [];
}
function agentMultiFilterControl(def) {
  const values = agentFilterValues(def.key),
    selected = agentSelectedValues(def.key),
    open = state.activeAgentFilter === def.key,
    summary = selected.length
      ? `${selected.length} selecionado${selected.length > 1 ? "s" : ""}`
      : def.allLabel;
  return `<details class="multi-filter" data-agent-multi-filter="${def.key}" ${open ? "open" : ""}><summary aria-label="${safeText(def.label)}: ${safeText(summary)}"><span>${safeText(def.label)}</span><span class="multi-filter-count ${selected.length ? "active" : ""}">${selected.length || "0"}</span></summary><div class="multi-filter-panel" role="group" aria-label="Opções de ${safeText(def.label)}">${values.length > 7 ? `<input class="multi-filter-search" type="search" data-agent-filter-search="${def.key}" placeholder="Buscar em ${safeText(def.label)}..." aria-label="Buscar opções de ${safeText(def.label)}">` : ""}<div class="multi-filter-options">${
    values.length
      ? values
          .map((value, index) => {
            const checked = selected.some(
                (item) => String(item) === String(value),
              ),
              id = `af-${def.key}-${index}`;
            return `<label class="multi-option" data-agent-filter-option-row data-search-value="${safeText(normalizeFieldName(value))}" for="${id}"><input id="${id}" type="checkbox" data-agent-filter-option="${def.key}" value="${safeText(value)}" ${checked ? "checked" : ""}><span>${safeText(value)}</span></label>`;
          })
          .join("")
      : '<span class="filter-empty-note">Nenhuma opção disponível.</span>'
  }</div>${selected.length ? `<div class="multi-filter-foot"><button class="btn ghost small" data-action="clear-agent-filter-key" data-filter-key="${def.key}">Limpar filtro</button></div>` : ""}</div></details>`;
}
function activeAgentFilterCount() {
  return Object.values(state.agentFilters).reduce(
    (total, values) => total + (Array.isArray(values) ? values.length : 0),
    0,
  );
}
function agentFilterChips() {
  const chips = CATALOG_FILTER_DEFS.flatMap((def) =>
    agentSelectedValues(def.key).map(
      (value) =>
        `<span class="filter-chip"><span class="filter-chip-label">${safeText(def.label)}:</span><span>${safeText(value)}</span><button type="button" data-action="remove-agent-filter-value" data-filter-key="${def.key}" data-filter-value="${safeText(value)}" aria-label="Remover ${safeText(value)} do filtro ${safeText(def.label)}">${I("close")}</button></span>`,
    ),
  );
  return chips.length
    ? `<div class="catalog-filter-chips" aria-label="Filtros selecionados">${chips.join("")}</div>`
    : "";
}
function getFilteredAgents() {
  const filtered = agentCatalogItems().filter((item) => {
    const query = normalizeFieldName(state.agentSearch),
      haystack = [
        automationDisplayCode(item),
        item.codigo,
        item.nomeDev,
        item.name,
        item.desc,
        item.area,
        ...automationSolutions(item),
        item.process,
        item.status,
        item.progress,
        item.stage,
        item.tech,
        item.empresa,
        ...normalizePortfolioVmReferences(item.vm).map(
          (reference) => reference.name,
        ),
        ...automationPeople(item).flatMap((person) => [
          person.name,
          person.email,
        ]),
      ]
        .filter((value) => value !== null && value !== undefined)
        .join(" ");
    if (query && !normalizeFieldName(haystack).includes(query)) return false;
    return CATALOG_FILTER_DEFS.every((def) => {
      const selected = agentSelectedValues(def.key),
        itemValues = catalogItemValues(item, def.key);
      return (
        !selected.length ||
        selected.some((value) =>
          itemValues.some((itemValue) => String(itemValue) === String(value)),
        )
      );
    });
  });
  return sortedListRows(
    filtered,
    "agents",
    (item, key) =>
      ({
        code: automationDisplayCode(item),
        name: automationTitle(item),
        area: item.area,
        tech: item.tech,
        status: item.status,
      })[key] ?? "",
  );
}
function agentsPage() {
  const rows = getFilteredAgents(),
    total = agentCatalogItems().length,
    activeCount = activeAgentFilterCount(),
    body =
      state.agentView === "cards"
        ? `<div class="grid cols-3">${rows.map(autoCard).join("")}</div>`
        : `<div class="list-view automation-list" role="table" aria-label="Agentes filtrados"><div class="automation-list-head" role="row">${sortableListHeader("Código", "agents", "code")}${sortableListHeader("Agente", "agents", "name")}${sortableListHeader("Área", "agents", "area")}${sortableListHeader("Tipo", "agents", "tech")}${sortableListHeader("Status", "agents", "status")}<span aria-hidden="true"></span></div>${rows.map((item) => `<div class="list-row" role="row"><strong role="cell" style="color:var(--blue)">${safeText(automationDisplayCode(item))}</strong><div role="cell"><strong>${safeText(automationTitle(item))}</strong><div class="meta">${safeText(item.process || "Processo não informado")}</div></div><span role="cell">${safeText(item.area || "—")}</span><span role="cell">${safeText(item.tech || "—")}</span><span role="cell">${item.status ? badge(safeText(item.status)) : "—"}</span><span role="cell"><button class="btn small" data-automation-ref="${safeText(automationDisplayCode(item))}">Abrir</button></span></div>`).join("")}</div>`;
  return (
    pageHead(
      "PORTFÓLIO",
      "Agentes",
      "Consulte as iniciativas do catálogo classificadas como IA, com suas relações e responsáveis.",
      `<div class="vm-head-actions"><div class="vm-action-row"><button class="btn" data-export="agents">${I("file")} Exportar dados</button></div><span class="vm-last-update">${safeText(formatVmLastUpdate(state.portfolioLastSuccessfulUpdate))}</span></div>`,
    ) +
    `${state.portfolioRefresh.message ? `<div class="vm-refresh-state ${state.portfolioRefresh.kind}" role="status" aria-live="polite">${safeText(state.portfolioRefresh.message)}</div>` : ""}<div class="catalog-filterbar"><div class="catalog-filter-row"><div class="field search">${I("search")}<input id="agentSearch" value="${safeText(state.agentSearch)}" placeholder="Buscar agentes..." aria-label="Buscar agentes"></div>${CATALOG_FILTER_DEFS.map(agentMultiFilterControl).join("")}<div class="catalog-filter-actions"><span class="meta">${activeCount} ${activeCount === 1 ? "seleção" : "seleções"}</span><button class="btn small" data-action="clear-agent-filters" ${!activeCount && !state.agentSearch ? "disabled" : ""}>Limpar tudo</button><div class="view-toggle" aria-label="Modo de exibição"><button data-agent-view="cards" class="${state.agentView === "cards" ? "active" : ""}" aria-label="Cards">${I("grid")}</button><button data-agent-view="list" class="${state.agentView === "list" ? "active" : ""}" aria-label="Lista">${I("list")}</button></div></div></div>${agentFilterChips()}</div><div class="meta" style="margin:0 0 14px" aria-live="polite">${rows.length} de ${total} agentes</div>${rows.length ? body : `<div class="card empty"><h3>Nenhum agente encontrado</h3><p>${total ? "Revise a busca ou remova uma seleção." : 'A página exibirá somente registros cujo campo "Tipo de automação" seja igual a "IA".'}</p>${total ? '<button class="btn" data-action="clear-agent-filters">Limpar tudo</button>' : ""}</div>`}`
  );
}
const DEMO_ACTION_URLS = Object.freeze({portal:"",request:"",incident:""});
function jiraActionLink(label,url,key){return `<button class="btn" type="button" disabled title="Ação indisponível em demonstração">${safeText(label)} · Simulação</button>`;}
function jiraChoice(title, description, label, url, key) {
  return `<div class="jira-choice"><strong>${safeText(title)}</strong><p>${safeText(description)}</p>${jiraActionLink(label, url, key)}</div>`;
}
function jiraAction() {return `<div class="callout">Ambiente demonstrativo: abertura de chamados desativada. Explore os tickets simulados em Sustentação.</div>`;}
function detailPage() {
  const a = resolveAutomationReference(state.automation);
  if (!a)
    return '<div class="card empty">Automação não encontrada no catálogo carregado.</div>';
  const requested = state.tab === "operation" ? "automation" : state.tab,
    activeTab = ["overview", "process", "automation"].includes(requested)
      ? requested
      : "overview";
  if (state.tab !== activeTab) state.tab = activeTab;
  return `<div class="automation-return"><button class="btn ghost small" data-action="automation-back">← Voltar</button></div><div class="detail-hero"><div class="detail-top"><div><div class="eyebrow">${safeText(automationDisplayCode(a))}</div><h1 class="detail-title">${safeText(automationTitle(a))}</h1>${a.desc ? `<p class="detail-desc">${safeText(a.desc)}</p>` : '<p class="detail-desc">Descrição não informada na fonte.</p>'}</div><div class="head-actions">${jiraAction(a)}</div></div><nav class="tabs" aria-label="Detalhes da automação">${[
    ["overview", "Visão Geral"],
    ["process", "Processo"],
    ["automation", "Automação"],
  ]
    .map(
      ([id, label]) =>
        `<button class="tab ${activeTab === id ? "active" : ""}" data-tab="${id}" aria-selected="${activeTab === id}">${label}</button>`,
    )
    .join(
      "",
    )}</nav></div><div class="tab-panel">${detailTab(a, activeTab)}</div>`;
}
function detailTab(a, activeTab = state.tab) {
  if (activeTab === "process") return processTab(a);
  if (activeTab === "automation") return automationTab(a);
  return overviewTab(a);
}
function detailInfoRows(rows, emptyMessage = "Nenhuma informação cadastrada.") {
  const available = rows.filter(
    ([, value]) => value !== null && value !== undefined && value !== "",
  );
  return available.length
    ? `<div class="info-list">${available.map(([label, value]) => `<div class="info-row"><span>${safeText(label)}</span><strong>${safeText(value)}</strong></div>`).join("")}</div>`
    : `<p class="muted">${safeText(emptyMessage)}</p>`;
}
function detailPeople(a, group) {
  return automationPeople(a).filter((person) => person.group === group);
}
function overviewTab(a) {
  if (a.source !== "portfolio-flow") return mockOverviewTab(a);
  const general = [
    ["Progresso", a.progresso],
    ["Área", a.area],
    ["Solução", automationSolutionsText(a)],
    ["Fornecedor", a.empresa],
    ["Complexidade", a.complexidade],
    ["Criado em", formatSourceDate(a.criadoEm || a.dataCriacaoAutomacao)],
    ["Modificado em", formatSourceDate(a.modificadoEm)],
  ];
  return `<section class="card"><div class="section-head"><div><div class="kicker">VISÃO GERAL</div><h2>Contexto e situação da iniciativa</h2><p class="muted">O Progresso representa a situação geral da iniciativa e permanece independente do Status e da Etapa da automação.</p></div>${a.progresso ? `<span class="badge info">${safeText(a.progresso)}</span>` : ""}</div>${detailInfoRows(general, "Nenhuma informação geral adicional cadastrada na fonte.")}</section>`;
}
function mockOverviewTab(a){return overviewTab({...a,source:"portfolio-flow"});}
const stages = [{name:"Receber amostra",sys:"Caderno Nuvem",input:"Formulário ilustrativo",rule:"Campos básicos presentes",output:"Dados de exemplo",exceptions:"Informação ausente"},{name:"Validar",sys:"Painel Prisma",input:"Dados de exemplo",rule:"Regras simuladas",output:"Amostra conferida",exceptions:"Dado inválido"},{name:"Finalizar",sys:"Agenda Aurora",input:"Amostra conferida",rule:"Confirmação local",output:"Registro demonstrativo",exceptions:"Revisão manual"}];
function processTab(a) {
  if (a?.source !== "portfolio-flow") return mockProcessTab(a);
  const processFields = [
      ["Processo", a.processo],
      ["Macroprocesso", a.macroProcesso],
      ["Subprocesso", a.subprocesso],
      ["Frequência", a.frequencia],
      ["Tempo de execução (min)", a.tempoExecucao],
      ["Volume de transações (mensal)", a.volumeTransacoes],
      ["Duração da tarefa", a.duracaoTarefa],
    ].filter(
      ([, value]) => value !== null && value !== undefined && value !== "",
    ),
    functional = detailPeople(a, "Funcional"),
    key = automationKey(a),
    flow = validateMermaidFlow(normalizeMermaidSource(a.fluxoMermaid)),
    actions = flow.empty
      ? ""
      : `<div class="mermaid-actions"><button class="btn small" data-action="expand-mermaid" data-automation-key="${safeText(key)}">Expandir</button><button class="btn ghost small" data-action="view-mermaid-code" data-automation-key="${safeText(key)}">Ver código</button></div>`;
  return `<div class="grid cols-2"><section class="card"><div class="kicker">CONTEXTO FUNCIONAL</div><h2>Processo, demanda e esforço</h2>${detailInfoRows(processFields, "Nenhuma informação funcional adicional cadastrada.")}</section><section class="card"><div class="section-head"><div><div class="kicker">RESPONSABILIDADE FUNCIONAL</div><h2>Negócio e lideranças</h2></div><span class="badge info">${functional.length}</span></div><div class="responsible-names">${functional.length ? functional.map(responsibilityPerson).join("") : '<div class="relation-empty">Nenhum responsável funcional informado.</div>'}</div></section></div>${automationDocumentsSection(a, "functional")}<section class="card section"><div class="section-head"><div><div class="kicker">FLUXO DO PROCESSO</div><h2>Como o processo funciona</h2></div>${actions}</div><div class="mermaid-card" data-mermaid-key="${safeText(key)}" aria-label="Fluxo cadastrado do processo" aria-live="polite"><div class="mermaid-state">${flow.empty ? "Fluxo ainda não cadastrado." : "Carregando fluxo cadastrado…"}</div></div></section>`;
}
function mockProcessTab(a){return processTab({...a,source:"portfolio-flow"});}

function documentRelativePath(record, code) {
  const normalized = record.caminhoCompleto.replace(/\\/g, "/"),
    marker = new RegExp(`(?:^|/)${code}(?:/|$)`, "i"),
    match = marker.exec(normalized);
  return match
    ? normalized.slice(match.index + match[0].length).replace(/^\/+|\/+$/g, "")
    : "";
}
function documentDateLabel(value) {
  if (!value) return "Atualização não informada";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : `Atualizado em ${date.toLocaleDateString("pt-BR")}`;
}
function documentsForAutomation(a) {
  const code = automationDisplayCode(a).toUpperCase();
  return automationDocuments.filter((item) => item.codigo === code);
}
function documentFileRow(item){const section=documentTopCategory(item,item.codigo),kind=section==="documentacao funcional"?"functional":section==="documentacao tecnica"?"technical":section==="sustentacao"?"support":"";const url=kind?`docs/${item.codigo}/${kind}.md`:"";const action=url ? `<a class="btn small" href="${safeText(url)}" target="_blank" rel="noopener noreferrer">Abrir ${I("external")}</a>` : `<span class="meta">Indisponível</span>`;return `<div class="automation-document-row"><span class="doc-icon">${I("file")}</span><span class="automation-document-name"><strong>${safeText(item.nome)}</strong><small>${safeText(documentDateLabel(item.ultimaAtualizacao))}</small></span>${action}</div>`;}
const DOCUMENT_SECTION_SCOPES = Object.freeze({functional:{categories:["documentacao funcional"],kicker:"DOCUMENTAÇÃO FUNCIONAL",title:"Pastas e arquivos funcionais",description:"Documentação simulada, associada ao processo pelo código AT.",empty:"Nenhuma documentação funcional simulada."},automation:{categories:["documentacao tecnica","sustentacao"],kicker:"DOCUMENTAÇÃO TÉCNICA & SUSTENTAÇÃO",title:"Referências para executar e suportar a automação",description:"Arquivos fictícios, sem acesso a sistemas externos.",empty:"Nenhuma documentação técnica simulada."}});
function documentTopCategory(record, code) {
  const relative = documentRelativePath(record, code),
    category = relative.split("/").filter(Boolean)[0] || "";
  return normalizeFieldName(category);
}
function automationDocumentsSection(a, scopeKey = "automation") {
  const scope =
      DOCUMENT_SECTION_SCOPES[scopeKey] || DOCUMENT_SECTION_SCOPES.automation,
    code = automationDisplayCode(a).toUpperCase(),
    allRecords = documentsForAutomation(a),
    root = allRecords.find(
      (item) => item.ehPasta && !documentRelativePath(item, code),
    ),
    records = allRecords.filter(
      (item) =>
        item !== root &&
        scope.categories.includes(documentTopCategory(item, code)),
    ),
    folders = records.filter((item) => item.ehPasta),
    files = records.filter((item) => !item.ehPasta),
    status = state.documentRefresh.message
      ? `<div class="vm-refresh-state ${state.documentRefresh.kind}" role="status" aria-live="polite">${safeText(state.documentRefresh.message)}</div>`
      : "",
    lastUpdate = `<span class="vm-last-update">${safeText(formatVmLastUpdate(state.documentLastSuccessfulUpdate))}</span>`,
    folderMarkup = folders
      .map((folder) => {
        const relative = documentRelativePath(folder, code),
          folderPrefix = `${folder.caminhoCompleto.replace(/\/+$/, "")}/`,
          directFiles = files.filter(
            (file) =>
              file.caminhoCompleto.startsWith(folderPrefix) &&
              !file.caminhoCompleto.slice(folderPrefix.length).includes("/"),
          ),
          directFolders = folders.filter(
            (candidate) =>
              candidate !== folder &&
              candidate.caminhoCompleto.startsWith(folderPrefix) &&
              !candidate.caminhoCompleto
                .slice(folderPrefix.length)
                .includes("/"),
          ),
          count = directFiles.length + directFolders.length;
        return `<div class="automation-document-folder"><div class="automation-document-folder-head"><span class="automation-folder-icon">${I("folder")}</span><span><strong>${safeText(relative || folder.nome)}</strong><small>${count ? `${count} item${count === 1 ? "" : "s"}` : "Pasta vazia"}</small></span></div>${directFiles.length ? `<div class="automation-document-files">${directFiles.map(documentFileRow).join("")}</div>` : '<div class="automation-document-empty">Pasta vazia</div>'}</div>`;
      })
      .join(""),
    hasStructure = Boolean(folders.length || files.length),
    content =
      !state.documentSourceStatus.available &&
      !state.documentLastSuccessfulUpdate
        ? '<div class="relation-empty">Atualize a fonte de documentos para carregar a estrutura do biblioteca fictícia.</div>'
        : !allRecords.length
          ? '<div class="relation-empty">Diretório de documentos não encontrado.</div>'
          : !hasStructure
            ? `<div class="relation-empty">${safeText(scope.empty)}</div>`
            : folderMarkup;
  return `<section class="card section automation-documents" data-document-scope="${safeText(scopeKey)}"><div class="section-head"><div><div class="kicker">${safeText(scope.kicker)}</div><h2>${safeText(scope.title)}</h2><p class="muted">${safeText(scope.description)} Código ${safeText(code)}.</p></div><div class="vm-head-actions"><div class="vm-action-row"><span class="badge info">${files.length} arquivo${files.length === 1 ? "" : "s"}</span></div>${lastUpdate}</div></div>${status}<div class="automation-document-tree">${content}</div></section>`;
}
function automationVmReferences(a) {
  return normalizePortfolioVmReferences(a?.vm ?? a?.VM);
}
function automationVmLookupKey(value) {
  return normalizeFieldName(vmText(value)).replace(/\s+/g, "");
}
function virtualMachinesForAutomation(a) {
  const officialByName = new Map();
  for (const vm of virtualMachines) {
    const key = automationVmLookupKey(vm.name);
    if (key && !officialByName.has(key)) officialByName.set(key, vm);
  }
  return automationVmReferences(a).map((reference) => {
    const official = officialByName.get(automationVmLookupKey(reference.name));
    return official
      ? { ...official, referenceId: reference.id, found: true }
      : {
          id: `portfolio-vm:${automationVmLookupKey(reference.name)}`,
          referenceId: reference.id,
          name: reference.name,
          userProfile: "",
          status: "",
          os: "",
          ip: "",
          environment: "",
          sourceId: "",
          found: false,
        };
  });
}
function automationVmCard(vm) {
  const source = vm.found
      ? `<span class="badge ${vm.environment === "Produção" ? "success" : "info"}">${safeText(vm.environment || "Ambiente não informado")}</span>`
      : '<span class="badge warning">Não localizada na amostra local</span>',
    details = [
      ["Situação", vm.found ? vm.status : ""],
      ["IP", vm.found ? vm.ip : ""],
      ["OS", vm.found ? vm.os : ""],
      ["Usuário / Perfil", vm.found ? vm.userProfile : ""],
    ];
  return `<article class="automation-vm-card ${vm.found ? "" : "missing"}"><div class="automation-vm-card-head"><span class="automation-vm-icon">${I("server")}</span><div><strong>${safeText(vm.name)}</strong><small>${vm.found ? "Dados da amostra local de Máquinas Virtuais" : "Vínculo recebido do Portfólio"}</small></div>${source}</div>${vm.found ? `<dl class="automation-vm-details">${details.map(([label, value]) => `<div><dt>${safeText(label)}</dt><dd>${label === "Situação" && value ? vmStatusBadge(value) : safeText(value || "Não informado")}</dd></div>`).join("")}</dl>` : '<p class="automation-vm-missing-note">A VM está vinculada à automação, mas o nome não foi encontrado no inventário de VMs carregado nesta sessão.</p>'}</article>`;
}
function automationVirtualMachinesSection(a) {
  const linked = virtualMachinesForAutomation(a),
    found = linked.filter((vm) => vm.found).length,
    missing = linked.length - found,
    sourceState = state.vmRefresh.message
      ? `<div class="vm-refresh-state ${state.vmRefresh.kind}" role="status" aria-live="polite">${safeText(state.vmRefresh.message)}</div>`
      : "",
    actions = `<div class="vm-head-actions"><div class="vm-action-row"><button class="btn ghost small" data-route="vms">${I("server")} Abrir inventário</button></div><span class="vm-last-update">${safeText(formatVmLastUpdate(state.vmLastSuccessfulUpdate))}</span></div>`,
    content = !linked.length
      ? '<div class="relation-empty">Nenhuma máquina virtual vinculada a esta automação no Portfólio.</div>'
      : `<div class="automation-vm-summary"><span class="badge ${missing ? "warning" : "success"}">${found} de ${linked.length} localizada${linked.length === 1 ? "" : "s"} na amostra local</span>${missing ? `<span class="meta">${missing} vínculo${missing === 1 ? "" : "s"} sem correspondência pelo nome</span>` : '<span class="meta">Vínculos relacionados pelo nome da VM, sem duplicidades.</span>'}</div><div class="automation-vm-list">${linked.map(automationVmCard).join("")}</div>`;
  return `<section class="card section automation-vm-section"><div class="section-head"><div><div class="kicker">INFRAESTRUTURA DE EXECUÇÃO</div><h2>Máquinas virtuais vinculadas</h2><p class="muted">Vínculos do Portfólio enriquecidos com os dados disponíveis na amostra local de VMs.</p></div>${actions}</div>${sourceState}${content}</section>`;
}
function automationTab(a) {
  if (a?.source !== "portfolio-flow") return mockAutomationTab(a);
  const execution = [
      ["Status", a.status],
      ["Etapa", a.etapa],
      ["Tipo de automação", a.tipoAutomacao],
      ["Quantidade de bots", a.qtdBots],
      ["Acesso necessário", a.acessoNecessario],
    ],
    technical = detailPeople(a, "Técnico");
  return `<div class="grid cols-2"><section class="card"><div class="kicker">EXECUÇÃO DA AUTOMAÇÃO</div><h2>Status, etapa e capacidade técnica</h2>${detailInfoRows(execution, "Nenhuma informação de execução cadastrada na fonte.")}</section><section class="card"><div class="section-head"><div><div class="kicker">EQUIPE TÉCNICA</div><h2>Automação e arquitetura</h2></div><span class="badge info">${technical.length}</span></div><div class="responsible-names">${technical.length ? technical.map(responsibilityPerson).join("") : '<div class="relation-empty">Nenhum responsável técnico informado.</div>'}</div></section></div><div class="automation-linked-grid">${automationApplicationsSection(a)}${automationVirtualMachinesSection(a)}</div>${automationDocumentsSection(a, "automation")}`;
}
function mockAutomationTab(a){return automationTab({...a,source:"portfolio-flow"});}
function knowledgeTab(embedded = false) {
  const a = embedded
      ? automations.find(
          (x) => automationKey(x) === String(state.automation),
        ) || automations[0]
      : null,
    q = state.faqSearch.toLowerCase();
  const scoped = knowledge
    .filter((k) => !a || !k.automationId || k.automationId === a.id)
    .filter(
      (k) =>
        !q || [k.title, k.body, k.category].join(" ").toLowerCase().includes(q),
    );
  const faqs = scoped.filter((x) => x.kind === "FAQ"),
    docs = scoped.filter((x) => x.kind === "Documento"),
    hist = a
      ? automationChanges
          .filter((x) => x.automationId === a.id)
          .sort((x, y) => y.iso.localeCompare(x.iso))
      : automationChanges.slice().sort((x, y) => y.iso.localeCompare(x.iso));
  return `${embedded ? "" : pageHead("CONHECIMENTO", "FAQ & Guias", "FAQ, documentação e histórico em uma experiência consultiva simples.")}<div class="field search faq-search">${I("search")}<input id="faqSearch" value="${state.faqSearch}" placeholder="Pesquisar em FAQ e documentação..." aria-label="Pesquisar conhecimento"></div><section><div class="section-head"><div><div class="kicker">01 · FAQ</div><h2>Perguntas frequentes</h2></div><span class="badge">${faqs.length}</span></div>${faqs.length ? faqs.map((f) => `<div class="accordion"><button data-action="accordion"><span><span class="badge info" style="margin-right:8px">${f.category}</span>${f.title}</span><span class="chev">${I("chev")}</span></button><div class="acc-body"><p>${f.body}</p><div class="inline-actions"><span class="meta">Esta informação foi útil?</span><button class="btn small" data-action="feedback">Sim</button><button class="btn small" data-action="feedback">Não</button></div></div></div>`).join("") : '<div class="relation-empty">Nenhuma FAQ cadastrada</div>'}</section><section class="card section"><div class="section-head"><div><div class="kicker">02 · DOCUMENTAÇÃO</div><h2>Documentos</h2></div><span class="badge">${docs.length}</span></div>${docs.length ? docs.map((d) => `<div class="doc-row"><div style="display:flex;align-items:center;gap:11px"><span class="doc-icon">${I("file")}</span><div><strong>${d.title}</strong><div class="meta">${d.category} · ${d.owner}</div></div></div><span>v${d.version}</span><span>${d.date}</span>${badge(d.status)}<button class="btn small" data-drawer="document" data-name="${d.title}">Detalhes</button></div>`).join("") : '<div class="relation-empty">Nenhum documento cadastrado</div>'}</section><section class="section"><div class="section-head"><div><div class="kicker">03 · HISTÓRICO</div><h2>Alterações do cadastro</h2></div><span class="badge">${hist.length}</span></div>${
    hist.length
      ? hist
          .map((h) => {
            const ha = automations.find((x) => x.id === h.automationId);
            return `<div class="history-row"><button data-action="history"><span class="meta">${h.date}</span><span class="badge info">${h.type}</span><strong>${a ? "" : ha.code + " · "}${h.summary}</strong><span class="chev">${I("chev")}</span></button><div class="history-detail">${h.detail}</div></div>`;
          })
          .join("")
      : '<div class="relation-empty">Nenhuma alteração registrada</div>'
  }</section>`;
}
const PROCESS_FILTER_DEFS = Object.freeze([
  { key: "solution", label: "Solução", allLabel: "Todas as soluções" },
  { key: "process", label: "Processo", allLabel: "Todos os processos" },
  {
    key: "coordinator",
    label: "Coordenador",
    allLabel: "Todos os coordenadores",
  },
  { key: "manager", label: "Gerente", allLabel: "Todos os gerentes" },
]);
function processItemValues(item, key) {
  return (
    {
      solution: item.solutions,
      process: [item.name],
      coordinator: item.coordinatorNames,
      manager: item.managerNames,
    }[key] || []
  );
}
function processFilterValues(key) {
  return [
    ...new Set(
      processes.flatMap((item) => processItemValues(item, key)).filter(Boolean),
    ),
  ].sort((a, b) => String(a).localeCompare(String(b), "pt-BR"));
}
function processSelectedValues(key) {
  return Array.isArray(state.processFilters[key])
    ? state.processFilters[key]
    : [];
}
function processMultiFilterControl(def) {
  const values = processFilterValues(def.key),
    selected = processSelectedValues(def.key),
    open = state.activeProcessFilter === def.key,
    summary = selected.length
      ? `${selected.length} selecionado${selected.length > 1 ? "s" : ""}`
      : def.allLabel;
  return `<details class="multi-filter" data-process-multi-filter="${def.key}" ${open ? "open" : ""}><summary aria-label="${safeText(def.label)}: ${safeText(summary)}"><span>${safeText(def.label)}</span><span class="multi-filter-count ${selected.length ? "active" : ""}">${selected.length || "0"}</span></summary><div class="multi-filter-panel" role="group" aria-label="Opções de ${safeText(def.label)}">${values.length > 7 ? `<input class="multi-filter-search" type="search" data-process-filter-search="${def.key}" placeholder="Buscar em ${safeText(def.label)}..." aria-label="Buscar opções de ${safeText(def.label)}">` : ""}<div class="multi-filter-options">${
    values.length
      ? values
          .map((value, index) => {
            const checked = selected.some(
                (item) => String(item) === String(value),
              ),
              id = `pf-${def.key}-${index}`;
            return `<label class="multi-option" data-process-filter-option-row data-search-value="${safeText(normalizeFieldName(value))}" for="${id}"><input id="${id}" type="checkbox" data-process-filter-option="${def.key}" value="${safeText(value)}" ${checked ? "checked" : ""}><span>${safeText(value)}</span></label>`;
          })
          .join("")
      : '<span class="filter-empty-note">Nenhuma opção disponível.</span>'
  }</div>${selected.length ? `<div class="multi-filter-foot"><button class="btn ghost small" data-action="clear-process-filter-key" data-filter-key="${def.key}">Limpar filtro</button></div>` : ""}</div></details>`;
}
function activeProcessFilterCount() {
  return Object.values(state.processFilters).reduce(
    (total, values) => total + (Array.isArray(values) ? values.length : 0),
    0,
  );
}
function processFilterChips() {
  const chips = PROCESS_FILTER_DEFS.flatMap((def) =>
    processSelectedValues(def.key).map(
      (value) =>
        `<span class="filter-chip"><span class="filter-chip-label">${safeText(def.label)}:</span><span>${safeText(value)}</span><button type="button" data-action="remove-process-filter-value" data-filter-key="${def.key}" data-filter-value="${safeText(value)}" aria-label="Remover ${safeText(value)} do filtro ${safeText(def.label)}">${I("close")}</button></span>`,
    ),
  );
  return chips.length
    ? `<div class="catalog-filter-chips" aria-label="Filtros de Processos selecionados">${chips.join("")}</div>`
    : "";
}
function getFilteredProcesses() {
  const query = normalizeFieldName(state.processSearch),
    filtered = processes.filter((item) => {
      const haystack = [
        item.name,
        ...item.solutions,
        ...item.coordinatorNames,
        ...item.managerNames,
        ...item.areas,
        ...item.automations.flatMap((automation) => [
          automationDisplayCode(automation),
          automationTitle(automation),
        ]),
      ]
        .filter(Boolean)
        .join(" ");
      if (query && !normalizeFieldName(haystack).includes(query)) return false;
      return PROCESS_FILTER_DEFS.every((def) => {
        const selected = processSelectedValues(def.key),
          values = processItemValues(item, def.key).map(String);
        return (
          !selected.length ||
          selected.some((value) => values.includes(String(value)))
        );
      });
    });
  return sortedListRows(
    filtered,
    "processes",
    (item, key) =>
      ({
        name: item.name,
        coordinator: item.coordinatorNames.join(", "),
        manager: item.managerNames.join(", "),
        area: item.areas.join(", "),
        automations: item.automations.length,
      })[key] ?? "",
  );
}
function processPersonLinks(peopleList) {
  return peopleList.length
    ? peopleList
        .map((person) =>
          responsibilityPerson({
            ...person,
            group: "Funcional",
            role: null,
            area: null,
          }),
        )
        .join("")
    : '<span class="meta">Não informado</span>';
}
function processHierarchyMarkup(item) {
  const parts = [];
  if (item.hierarchy.macroProcesses.length)
    parts.push(
      `<span class="badge">Macro Processo: ${safeText(item.hierarchy.macroProcesses.join(", "))}</span>`,
    );
  parts.push(
    `<span class="badge info">Processo: ${safeText(item.name)}</span>`,
  );
  if (item.hierarchy.subprocesses.length)
    parts.push(
      `<span class="badge">Subprocesso: ${safeText(item.hierarchy.subprocesses.join(", "))}</span>`,
    );
  return `<div class="process-hierarchy" aria-label="Hierarquia do processo">${parts.join("")}</div>`;
}
function processCard(item) {
  return `<article class="card hover process-card"><div class="kicker">PROCESSO</div><h3>${safeText(item.name)}</h3>${processHierarchyMarkup(item)}<div class="process-count">${item.automations.length}</div><div class="meta">automaç${item.automations.length === 1 ? "ão" : "ões"} relacionada${item.automations.length === 1 ? "" : "s"}</div>${item.solutions.length ? `<div class="process-people">${item.solutions.map((value) => `<span class="badge">${safeText(value)}</span>`).join("")}</div>` : ""}<div class="info-list" style="margin-top:12px"><div class="info-row"><span>Coordenador</span><strong>${safeText(item.coordinatorNames.join(", ") || "Não informado")}</strong></div><div class="info-row"><span>Gerente</span><strong>${safeText(item.managerNames.join(", ") || "Não informado")}</strong></div></div><h4>Automações relacionadas</h4><div class="process-related">${item.automations.map((automation) => `<button class="relation-link" data-automation-ref="${safeText(automationDisplayCode(automation))}">${safeText(automationDisplayCode(automation))}</button>`).join("")}</div></article>`;
}
function processVisibleInsights(rows) {
  const automationKeys = new Set(rows.flatMap((item) => item.automationKeys)),
    solutions = new Set(rows.flatMap((item) => item.solutions)),
    coordinators = new Set(rows.flatMap((item) => item.coordinatorNames));
  return `<section class="process-insights" aria-label="Indicadores dos processos filtrados" aria-live="polite"><article class="process-insight"><span>Processos visíveis</span><strong>${rows.length}</strong></article><article class="process-insight"><span>Automações relacionadas</span><strong>${automationKeys.size}</strong></article><article class="process-insight"><span>Soluções</span><strong>${solutions.size}</strong></article><article class="process-insight"><span>Coordenadores</span><strong>${coordinators.size}</strong></article></section>`;
}
function resolveProcessReference(name) {
  const normalized = normalizeFieldName(String(name ?? "").trim());
  if (!normalized) return null;
  const matches = processes.filter(
    (item) => normalizeFieldName(item.name) === normalized,
  );
  return matches.length === 1 ? matches[0] : null;
}
function openProcess(name) {
  const process = resolveProcessReference(name);
  if (!process) {
    toast("Processo não encontrado no catálogo carregado.");
    return false;
  }
  state.processFilters = Object.fromEntries(
    PROCESS_FILTER_DEFS.map((def) => [
      def.key,
      def.key === "process" ? [process.name] : [],
    ]),
  );
  state.processSearch = "";
  state.route = "processes";
  state.activeProcessFilter = null;
  closeAll();
  render(true);
  scrollTo({ top: 0, behavior: "smooth" });
  return true;
}
function openProcessByName(name) {
  return openProcess(name);
}
function processPage() {
  const rows = getFilteredProcesses(),
    activeCount = activeProcessFilterCount(),
    body =
      state.processView === "cards"
        ? `<div class="grid cols-3">${rows.map(processCard).join("")}</div>`
        : `<div class="list-view process-list" role="table" aria-label="Processos filtrados"><div class="process-list-head" role="row">${sortableListHeader("Processo", "processes", "name")}${sortableListHeader("Coordenador", "processes", "coordinator")}${sortableListHeader("Gerente", "processes", "manager")}${sortableListHeader("Área", "processes", "area")}${sortableListHeader("Automações", "processes", "automations")}<span role="columnheader">Relacionadas</span></div>${rows.map((item) => `<div class="process-list-row" role="row"><div role="cell"><strong>${safeText(item.name)}</strong><div class="meta">${safeText(item.solutions.join(", ") || "Solução não informada")}</div></div><span role="cell">${safeText(item.coordinatorNames.join(", ") || "—")}</span><span role="cell">${safeText(item.managerNames.join(", ") || "—")}</span><span role="cell">${safeText(item.areas.join(", ") || "—")}</span><strong role="cell">${item.automations.length}</strong><div class="process-related" role="cell">${item.automations.map((automation) => `<button class="btn small" data-automation-ref="${safeText(automationDisplayCode(automation))}">${safeText(automationDisplayCode(automation))}</button>`).join("")}</div></div>`).join("")}</div>`;
  return (
    pageHead(
      "PORTFÓLIO",
      "Processos",
      "Explore processos consolidados a partir das automações reais e navegue entre as entidades relacionadas.",
      `<div class="vm-head-actions"><div class="vm-action-row"><button class="btn" data-export="processes">${I("file")} Exportar dados</button></div><span class="vm-last-update">${safeText(formatVmLastUpdate(state.portfolioLastSuccessfulUpdate))}</span></div>`,
    ) +
    `${state.portfolioRefresh.message ? `<div class="vm-refresh-state ${state.portfolioRefresh.kind}" role="status" aria-live="polite">${safeText(state.portfolioRefresh.message)}</div>` : ""}<div class="catalog-filterbar"><div class="catalog-filter-row"><div class="field search">${I("search")}<input id="processSearch" value="${safeText(state.processSearch)}" placeholder="Buscar processo, solução, responsável ou automação..." aria-label="Buscar processos"></div>${PROCESS_FILTER_DEFS.map(processMultiFilterControl).join("")}<div class="catalog-filter-actions"><span class="meta">${activeCount} ${activeCount === 1 ? "seleção" : "seleções"}</span><button class="btn small" data-action="clear-process-filters" ${!activeCount && !state.processSearch ? "disabled" : ""}>Limpar tudo</button><div class="view-toggle" aria-label="Modo de exibição de processos"><button data-process-view="cards" class="${state.processView === "cards" ? "active" : ""}" aria-label="Cards">${I("grid")}</button><button data-process-view="list" class="${state.processView === "list" ? "active" : ""}" aria-label="Lista">${I("list")}</button></div></div></div>${processFilterChips()}</div><div class="meta" style="margin:0 0 14px" aria-live="polite">${rows.length} de ${processes.length} processos</div>${processVisibleInsights(rows)}${rows.length ? body : `<div class="card empty"><h3>Nenhum processo encontrado</h3><p>Revise a busca ou remova uma seleção.</p><button class="btn" data-action="clear-process-filters">Limpar tudo</button></div>`}`
  );
}

const VALUE_SYSTEM_FIELDS = Object.freeze({
  id: "ID",
  macroId: "ID Macroprocesso",
  macro: "Macroprocesso",
  macroLeader: "Líder do Macroprocesso",
  processId: "ID Processo",
  process: "Processo",
  processLeader: "Líder do Processo",
  subprocessId: "ID Subprocesso",
  subprocess: "Subprocesso",
  subprocessLeader: "Líder do Subprocesso",
  updatedAt: "Última atualização",
  link: "Link do item",
});
function valueSystemField(row, key) {
  return processSourceValue(row?.[VALUE_SYSTEM_FIELDS[key]] ?? "");
}
function valueSystemDistinct(key, rows = processSourceRows) {
  return [
    ...new Set(rows.map((row) => valueSystemField(row, key)).filter(Boolean)),
  ].sort((a, b) => a.localeCompare(b, "pt-BR"));
}
function getFilteredValueSystemRows() {
  const query = normalizeFieldName(state.valueSystemSearch),
    filters = state.valueSystemFilters;
  return processSourceRows.filter((row) => {
    const values = {
      macro: valueSystemField(row, "macro"),
      process: valueSystemField(row, "process"),
      leader: valueSystemField(row, "subprocessLeader"),
    };
    if (filters.macro && values.macro !== filters.macro) return false;
    if (filters.process && values.process !== filters.process) return false;
    if (filters.leader && values.leader !== filters.leader) return false;
    if (!query) return true;
    return normalizeFieldName(
      [
        valueSystemField(row, "id"),
        valueSystemField(row, "macroId"),
        values.macro,
        valueSystemField(row, "macroLeader"),
        valueSystemField(row, "processId"),
        values.process,
        valueSystemField(row, "processLeader"),
        valueSystemField(row, "subprocessId"),
        valueSystemField(row, "subprocess"),
        values.leader,
      ].join(" "),
    ).includes(query);
  });
}
function valueSystemCounts(rows) {
  return {
    macros: valueSystemDistinct("macro", rows).length,
    processes: valueSystemDistinct("process", rows).length,
    subprocesses: new Set(
      rows.map((row) => valueSystemField(row, "subprocess")).filter(Boolean),
    ).size,
    leaders: new Set(
      rows
        .flatMap((row) => [
          valueSystemField(row, "macroLeader"),
          valueSystemField(row, "processLeader"),
          valueSystemField(row, "subprocessLeader"),
        ])
        .filter(Boolean),
    ).size,
    identified: rows.filter((row) => valueSystemField(row, "subprocessId"))
      .length,
  };
}
function valueSystemFrequency(rows, key) {
  const counts = new Map();
  for (const row of rows) {
    const value = valueSystemField(row, key) || "Não informado";
    counts.set(value, (counts.get(value) || 0) + 1);
  }
  return [...counts.entries()].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "pt-BR"),
  );
}
function valueSystemBars(
  entries,
  empty = "Sem dados para o recorte atual.",
  options = {},
) {
  if (!entries.length) return `<div class="meta">${safeText(empty)}</div>`;
  const limit = Number(options.limit) || entries.length,
    expanded = Boolean(options.expanded),
    visible = expanded ? entries : entries.slice(0, limit),
    max = Math.max(...entries.map(([, count]) => count), 1),
    remaining = Math.max(0, entries.length - limit);
  return `<div class="value-bars">${visible.map(([label, count]) => `<div class="value-bar-row" title="${safeText(label)}: ${count}"><span class="value-bar-label">${safeText(label)}</span><span class="value-bar-track"><i class="value-bar-fill" style="width:${Math.max(6, Math.round((count / max) * 100))}%"></i></span><span class="value-bar-value">${count}</span></div>`).join("")}</div>${entries.length > limit ? `<div class="value-side-toggle"><button type="button" class="btn ghost small ${expanded ? "expanded" : ""}" data-action="toggle-value-side" data-value-side="${safeText(options.key || "")}" aria-expanded="${expanded}">${expanded ? "Exibir menos" : `Ver todos (${entries.length})`}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg></button></div>` : ""}`;
}
function valueSystemSelect(key, label, field) {
  const options = valueSystemDistinct(field),
    current = state.valueSystemFilters[key] || "";
  return `<label class="field"><span>${safeText(label)}</span><select data-value-filter="${key}" aria-label="Filtrar por ${safeText(label)}"><option value="">Todos</option>${options.map((option) => `<option value="${safeText(option)}" ${option === current ? "selected" : ""}>${safeText(option)}</option>`).join("")}</select></label>`;
}
function valueSystemHierarchyKeys(rows) {
  const macros = [],
    processes = [];
  for (const row of rows) {
    const macro =
        valueSystemField(row, "macro") || "Macroprocesso não informado",
      process = valueSystemField(row, "process") || "Processo não informado",
      processKey = `${macro}|||${process}`;
    if (!macros.includes(macro)) macros.push(macro);
    if (!processes.includes(processKey)) processes.push(processKey);
  }
  return { macros, processes };
}
function valueSystemHierarchy(rows) {
  const macros = new Map();
  for (const row of rows) {
    const macro =
        valueSystemField(row, "macro") || "Macroprocesso não informado",
      process = valueSystemField(row, "process") || "Processo não informado";
    if (!macros.has(macro))
      macros.set(macro, {
        leader: valueSystemField(row, "macroLeader"),
        id: valueSystemField(row, "macroId"),
        processes: new Map(),
      });
    const macroNode = macros.get(macro);
    if (!macroNode.processes.has(process))
      macroNode.processes.set(process, {
        leader: valueSystemField(row, "processLeader"),
        id: valueSystemField(row, "processId"),
        rows: [],
      });
    macroNode.processes.get(process).rows.push(row);
  }
  if (!macros.size)
    return `<div class="value-empty"><h3>Nenhum registro encontrado</h3><p class="meta">Revise os filtros ou atualize a fonte de Processos.</p></div>`;
  return `<div class="value-tree">${[...macros.entries()]
    .map(([macro, node]) => {
      const macroOpen = state.valueSystemExpandedMacros.includes(macro);
      return `<article class="value-macro"><button type="button" class="value-macro-head value-macro-toggle" data-action="toggle-value-macro" data-value-macro="${safeText(macro)}" aria-expanded="${macroOpen}" aria-label="${macroOpen ? "Consolidar" : "Expandir"} macroprocesso ${safeText(macro)}"><div class="value-macro-title"><span class="value-node-icon">${I("grid")}</span><span><strong>${safeText(macro)}</strong><small>${safeText([node.id, node.leader].filter(Boolean).join(" · ") || "Liderança não informada")}</small></span></div><span class="value-macro-summary"><span class="badge info">${node.processes.size} processo${node.processes.size === 1 ? "" : "s"}</span><span class="value-toggle-chevron ${macroOpen ? "open" : ""}" aria-hidden="true">${I("chev")}</span></span></button>${
        macroOpen
          ? `<div class="value-process-list">${[...node.processes.entries()]
              .map(([process, item]) => {
                const processKey = `${macro}|||${process}`,
                  processOpen =
                    state.valueSystemExpandedProcesses.includes(processKey);
                return `<section class="value-process-node"><button type="button" class="value-process-title value-process-toggle" data-action="toggle-value-process" data-value-process="${safeText(processKey)}" aria-expanded="${processOpen}" aria-label="${processOpen ? "Consolidar" : "Expandir"} processo ${safeText(process)}"><div><h3>${safeText(process)}</h3><span class="meta">${safeText([item.id, item.leader].filter(Boolean).join(" · ") || "Liderança não informada")}</span></div><span class="value-process-summary"><span class="badge">${item.rows.length} subprocesso${item.rows.length === 1 ? "" : "s"}</span><span class="value-toggle-chevron ${processOpen ? "open" : ""}" aria-hidden="true">${I("chev")}</span></span></button>${
                  processOpen
                    ? `<div class="value-subprocess-list">${item.rows
                        .sort((a, b) =>
                          valueSystemField(a, "subprocess").localeCompare(
                            valueSystemField(b, "subprocess"),
                            "pt-BR",
                          ),
                        )
                        .map(
                          (row) =>
                            `<div class="value-subprocess"><strong>${safeText(valueSystemField(row, "subprocess") || "Subprocesso não informado")}</strong><span>${safeText(valueSystemField(row, "subprocessLeader") || "Líder não informado")}${valueSystemField(row, "subprocessId") ? ` · ${safeText(valueSystemField(row, "subprocessId"))}` : " · sem ID"}</span></div>`,
                        )
                        .join("")}</div>`
                    : ""
                }</section>`;
              })
              .join("")}</div>`
          : `<div class="value-collapsed-note">Conteúdo consolidado. Selecione o macroprocesso ou use “Expandir tudo”.</div>`
      }</article>`;
    })
    .join("")}</div>`;
}
function valueSystemArchitecture(rows) {
  const counts = valueSystemCounts(rows),
    idPct = rows.length
      ? Math.round((counts.identified / rows.length) * 100)
      : 0,
    processDistribution = valueSystemFrequency(rows, "process"),
    leaderDistribution = valueSystemFrequency(rows, "subprocessLeader"),
    processesExpanded = Boolean(state.valueSystemSideExpanded.processes),
    leadersExpanded = Boolean(state.valueSystemSideExpanded.leaders);
  return `<div class="value-grid"><section class="value-panel"><div class="value-panel-head value-architecture-head"><div><div class="kicker">ARQUITETURA DE VALOR</div><h2>Macroprocesso → Processo → Subprocesso</h2></div><div class="value-hierarchy-actions"><span class="badge info">${rows.length} registros</span><button type="button" class="value-icon-action" data-action="collapse-value-system" aria-label="Consolidar toda a hierarquia" title="Consolidar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5-5 5 5M7 16l5-5 5 5"/></svg></button><button type="button" class="value-icon-action primary" data-action="expand-value-system" aria-label="Expandir toda a hierarquia" title="Expandir"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 8 5 5 5-5M7 14l5 5 5-5"/></svg></button></div></div><div class="value-panel-body">${valueSystemHierarchy(rows)}</div></section><aside style="display:grid;gap:16px;align-content:start"><section class="value-panel"><div class="value-panel-head"><div><div class="kicker">CONCENTRAÇÃO</div><h3>Subprocessos por processo</h3></div></div><div class="value-panel-body">${valueSystemBars(processDistribution, "Sem processos para o recorte atual.", { limit: 5, expanded: processesExpanded, key: "processes" })}</div></section><section class="value-panel"><div class="value-panel-head"><div><div class="kicker">LIDERANÇA</div><h3>Responsabilidade no último nível</h3></div></div><div class="value-panel-body">${valueSystemBars(leaderDistribution, "Sem lideranças para o recorte atual.", { limit: 5, expanded: leadersExpanded, key: "leaders" })}</div></section><section class="value-panel"><div class="value-panel-head"><div><div class="kicker">QUALIDADE DA BASE</div><h3>Completude estrutural</h3></div></div><div class="value-panel-body value-quality"><div class="value-quality-row"><span>ID de subprocesso preenchido</span><strong>${idPct}%</strong><div class="value-quality-meter"><i style="width:${idPct}%"></i></div></div><div class="value-quality-row"><span>Registros sem ID de subprocesso</span><strong>${rows.length - counts.identified}</strong></div><div class="value-quality-row"><span>Registros com liderança de subprocesso</span><strong>${rows.filter((row) => valueSystemField(row, "subprocessLeader")).length}/${rows.length}</strong></div></div></section></aside></div>`;
}
const VALUE_ARCHITECTURE_CONCEPTS = Object.freeze([
  {
    key: "cadeia-valor",
    level: "strategic",
    levelLabel: "Estratégico",
    name: "Cadeia de Valor",
    short: "Como a organização entrega valor.",
    description:
      "Visão ponta a ponta das capacidades que, em conjunto, transformam necessidades em valor para clientes e demais partes interessadas.",
    portal:
      "Funciona como contexto superior do Sistema de valor. Não é uma coluna da base atual; orienta como os macroprocessos devem ser lidos em conjunto.",
    status: "context",
    statusLabel: "Contexto conceitual",
  },
  {
    key: "arquitetura-processos",
    level: "strategic",
    levelLabel: "Estratégico",
    name: "Arquitetura de Processos",
    short: "Organização estrutural dos processos.",
    description:
      "Modelo que organiza e relaciona níveis de processos fictícios, estabelecendo linguagem, hierarquia e responsabilidades comuns.",
    portal:
      "É a lógica de organização da página. Conecta a visão de valor aos níveis cadastrados e prepara a evolução para riscos, controles e automações.",
    status: "context",
    statusLabel: "Estrutura do portal",
  },
  {
    key: "macroprocesso",
    level: "strategic",
    levelLabel: "Estratégico",
    name: "Macroprocesso",
    short: "Grandes capacidades e agrupamentos.",
    description:
      "Agrupa processos com propósito comum e oferece uma visão gerencial das grandes capacidades organizacionais.",
    portal:
      "É o primeiro nível efetivamente disponível na fonte de Processos, com identificador, nome e liderança.",
    status: "current",
    statusLabel: "Disponível na base",
  },
  {
    key: "processo",
    level: "tactical",
    levelLabel: "Tático",
    name: "Processo",
    short: "Fluxos de negócio dentro do macroprocesso.",
    description:
      "Organiza um fluxo de negócio que transforma entradas em resultados e contribui para a entrega de valor do macroprocesso.",
    portal:
      "É o segundo nível disponível. Na visão Arquitetura, cada processo consolida os subprocessos relacionados.",
    status: "current",
    statusLabel: "Disponível na base",
  },
  {
    key: "subprocesso",
    level: "tactical",
    levelLabel: "Tático",
    name: "Subprocesso",
    short: "Decomposição de um processo.",
    description:
      "Detalha partes coerentes de um processo, aproximando a arquitetura da execução e de seus responsáveis.",
    portal:
      "É o nível mais detalhado disponível na carga atual e o ponto natural para relacionar futuramente automações, riscos e controles.",
    status: "current",
    statusLabel: "Disponível na base",
  },
  {
    key: "atividade",
    level: "operational",
    levelLabel: "Operacional",
    name: "Atividade",
    short: "Conjunto de ações executadas.",
    description:
      "Bloco de trabalho realizado dentro de um processo ou subprocesso para produzir uma entrega intermediária ou final.",
    portal:
      "Ainda não existe no contrato da fonte. Deve ser incluída somente quando houver cadastro governado, identificador e vínculo explícito com o subprocesso.",
    status: "future",
    statusLabel: "Próxima evolução",
  },
  {
    key: "tarefa",
    level: "operational",
    levelLabel: "Operacional",
    name: "Tarefa",
    short: "Unidade específica de execução.",
    description:
      "Unidade de trabalho atribuível e observável que compõe uma atividade, normalmente associada a um executor, regra ou sistema.",
    portal:
      "Será útil para detalhar o trabalho humano e sistêmico, mas não deve ser inferida a partir do nome do subprocesso.",
    status: "future",
    statusLabel: "Próxima evolução",
  },
  {
    key: "acao",
    level: "operational",
    levelLabel: "Operacional",
    name: "Ação",
    short: "Menor nível executável.",
    description:
      "Passo elementar de execução, adequado para instruções, regras, eventos ou comandos específicos.",
    portal:
      "É o nível mais granular e deverá ser apresentado sob demanda, para não tornar a arquitetura principal excessivamente operacional.",
    status: "future",
    statusLabel: "Próxima evolução",
  },
]);
function valueSystemConceptCard(item, index) {
  const active = state.valueSystemConcept === item.key;
  return `<button type="button" class="value-concept-card ${active ? "active" : ""}" data-action="select-value-concept" data-value-concept="${safeText(item.key)}" aria-pressed="${active}"><span class="value-concept-seq">${String(index + 1).padStart(2, "0")}</span><strong>${safeText(item.name)}</strong><small>${safeText(item.short)}</small><span class="value-concept-status ${item.status}">${safeText(item.statusLabel)}</span></button>`;
}
function valueSystemConcepts() {
  const selected =
      VALUE_ARCHITECTURE_CONCEPTS.find(
        (item) => item.key === state.valueSystemConcept,
      ) || VALUE_ARCHITECTURE_CONCEPTS[2],
    levels = [
      [
        "strategic",
        "Estratégico",
        "Direciona a visão de valor e a organização das capacidades.",
      ],
      [
        "tactical",
        "Tático",
        "Estrutura os fluxos de negócio e sua decomposição.",
      ],
      [
        "operational",
        "Operacional",
        "Detalha a execução e deve aparecer progressivamente.",
      ],
    ];
  return `<section class="value-concept-hero"><div class="value-concept-hero-main"><div class="kicker">CONTEÚDO ORIENTADOR</div><h2>Entenda a Arquitetura de Processos</h2><p>Uma linguagem comum para conectar estratégia, estrutura de processos e execução. Selecione cada elemento para entender seu papel e como ele será representado no Portal.</p></div><aside class="value-concept-legend"><h3>Cobertura no Portal</h3><div class="value-legend-row"><i class="value-legend-dot context"></i><span>Contexto conceitual ou estrutural</span></div><div class="value-legend-row"><i class="value-legend-dot current"></i><span>Disponível na fonte de Processos</span></div><div class="value-legend-row"><i class="value-legend-dot future"></i><span>Previsto para evolução futura</span></div></aside></section><div class="value-concept-layout"><div class="value-level-stack">${levels
    .map(([level, label, description]) => {
      const items = VALUE_ARCHITECTURE_CONCEPTS.filter(
        (item) => item.level === level,
      );
      return `<section class="value-level ${level}"><div class="value-level-head"><strong>Nível ${label}</strong><span>${safeText(description)}</span></div><div class="value-level-items">${items.map((item, index) => valueSystemConceptCard(item, VALUE_ARCHITECTURE_CONCEPTS.indexOf(item))).join("")}</div></section>`;
    })
    .join(
      "",
    )}</div><aside class="value-concept-detail" aria-live="polite"><div class="value-concept-detail-top"><span class="badge info">Nível ${safeText(selected.levelLabel)}</span><span class="value-concept-status ${selected.status}">${safeText(selected.statusLabel)}</span></div><h2>${safeText(selected.name)}</h2><p>${safeText(selected.description)}</p><div class="value-concept-detail-block"><strong>Interpretação no Portal</strong><span>${safeText(selected.portal)}</span></div><div class="value-concept-path" aria-label="Sequência da arquitetura">${VALUE_ARCHITECTURE_CONCEPTS.map((item, index) => `${index ? "<i>→</i>" : ""}<span>${safeText(item.name)}</span>`).join("")}</div></aside></div><div class="value-concept-note"><strong>Princípio de implementação:</strong> a página mantém a arquitetura baseada apenas nos níveis realmente cadastrados. Os níveis conceituais contextualizam a leitura; os níveis futuros não são inventados nem derivados automaticamente.</div>`;
}

function valueSystemLeadership(rows) {
  const levels = [
    ["Líderes de macroprocesso", "macroLeader"],
    ["Líderes de processo", "processLeader"],
    ["Líderes de subprocesso", "subprocessLeader"],
  ];
  return `<div class="value-leader-grid">${levels.map(([label, key]) => `<section class="value-leader-card"><h3>${label}</h3><p>Distribuição de registros no recorte atual.</p>${valueSystemBars(valueSystemFrequency(rows, key))}</section>`).join("")}</div><div class="value-note"><strong>Leitura recomendada:</strong> a contagem representa registros associados a cada liderança, não capacidade, desempenho ou carga de trabalho. A base atual ainda não contém métricas operacionais para esse tipo de conclusão.</div>`;
}
function valueSystemRecords(rows) {
  if (!rows.length)
    return `<div class="value-panel value-empty"><h3>Nenhum registro encontrado</h3><p class="meta">Revise os filtros ou atualize a fonte.</p></div>`;
  return `<div class="value-table-wrap"><table class="value-table"><thead><tr><th>Macroprocesso</th><th>Processo</th><th>Subprocesso</th><th>Liderança</th><th>Identificadores</th><th>Atualização</th></tr></thead><tbody>${rows
    .map((row) => {
      return `<tr><td><strong>${safeText(valueSystemField(row, "macro") || "—")}</strong><div class="meta">${safeText(valueSystemField(row, "macroLeader") || "—")}</div></td><td><strong>${safeText(valueSystemField(row, "process") || "—")}</strong><div class="meta">${safeText(valueSystemField(row, "processLeader") || "—")}</div></td><td><strong>${safeText(valueSystemField(row, "subprocess") || "—")}</strong><div class="meta">${safeText(valueSystemField(row, "subprocessLeader") || "—")}</div></td><td>${safeText([valueSystemField(row, "macroLeader"), valueSystemField(row, "processLeader"), valueSystemField(row, "subprocessLeader")].filter(Boolean).join(" → ") || "—")}</td><td><span class="meta">${safeText(valueSystemField(row, "macroId") || "—")} / ${safeText(valueSystemField(row, "processId") || "—")} / ${safeText(valueSystemField(row, "subprocessId") || "sem ID")}</span></td><td>${safeText(formatSourceDate(valueSystemField(row, "updatedAt")) || valueSystemField(row, "updatedAt") || "—")}</td></tr>`;
    })
    .join("")}</tbody></table></div>`;
}
function valueSystemPage() {
  const rows = getFilteredValueSystemRows(),
    counts = valueSystemCounts(rows),
    idPct = rows.length
      ? Math.round((counts.identified / rows.length) * 100)
      : 0,
    activeFilters =
      Object.values(state.valueSystemFilters).filter(Boolean).length +
      (state.valueSystemSearch ? 1 : 0),
    lastUpdate = formatVmLastUpdate(state.processSourceLastSuccessfulUpdate),
    views = {
      architecture: valueSystemArchitecture,
      leadership: valueSystemLeadership,
      records: valueSystemRecords,
    },
    content = (views[state.valueSystemView] || valueSystemArchitecture)(rows);
  return (
    pageHead(
      "PORTFÓLIO",
      "Sistema de valor",
      "Uma leitura ilustrativa da arquitetura de valor da organização fictícia a partir da hierarquia de processos.",
      `<div class="vm-head-actions"><div class="vm-action-row"><button class="btn" data-export="value-system">${I("file")} Exportar dados</button></div><span class="vm-last-update">${safeText(lastUpdate)}</span></div>`,
    ) +
    `${state.processSourceRefresh.message ? `<div class="vm-refresh-state ${state.processSourceRefresh.kind}" role="status" aria-live="polite">${safeText(state.processSourceRefresh.message)}</div>` : ""}<section class="value-intro"><div class="value-intro-main"><div class="kicker">MODELO DE NEGÓCIO ORIENTADO A PROCESSOS</div><h2>A base organiza o valor em três níveis navegáveis</h2><p>Macroprocessos estruturam grandes capacidades; processos agrupam entregas; subprocessos detalham a execução. Nesta fase, o portal demonstra cobertura, concentração e liderança. A relação com automações será incorporada posteriormente.</p><div class="value-concept-entry"><span><strong>Entenda a Arquitetura de Processos</strong><small>Conheça os níveis Estratégico, Tático e Operacional.</small></span><button type="button" class="btn small primary ${state.valueSystemConceptOpen ? "expanded" : ""}" data-action="toggle-value-concepts" aria-expanded="${state.valueSystemConceptOpen}" aria-controls="valueConceptInline">${state.valueSystemConceptOpen ? "Fechar conceitos" : "Explorar conceitos"}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg></button></div>${state.valueSystemConceptOpen ? `<div class="value-concept-inline" id="valueConceptInline">${valueSystemConcepts()}</div>` : ""}</div></section><div class="value-toolbar"><label class="field search"><span>Buscar</span>${I("search")}<input id="valueSystemSearch" type="search" value="${safeText(state.valueSystemSearch)}" placeholder="Processo, subprocesso, líder ou ID…"></label>${valueSystemSelect("macro", "Macroprocesso", "macro")}${valueSystemSelect("process", "Processo", "process")}${valueSystemSelect("leader", "Líder do subprocesso", "subprocessLeader")}<div class="value-filter-actions"><button class="btn small" data-action="clear-value-system" ${!activeFilters ? "disabled" : ""}>Limpar</button></div></div><section class="value-kpis" aria-label="Indicadores do sistema de valor"><article class="value-kpi"><span>Macroprocessos</span><strong>${counts.macros}</strong><small>nível estratégico</small></article><article class="value-kpi aqua"><span>Processos</span><strong>${counts.processes}</strong><small>capacidades agrupadas</small></article><article class="value-kpi violet"><span>Subprocessos</span><strong>${counts.subprocesses}</strong><small>entregas detalhadas</small></article><article class="value-kpi green"><span>Lideranças</span><strong>${counts.leaders}</strong><small>nomes distintos nos 3 níveis</small></article><article class="value-kpi amber"><span>IDs completos</span><strong>${idPct}%</strong><small>${counts.identified} de ${rows.length || 0} subprocessos</small></article></section><nav class="value-tabs" aria-label="Visões do Sistema de valor"><button data-action="value-system-view" data-value-view="architecture" class="${state.valueSystemView === "architecture" ? "active" : ""}">Arquitetura</button><button data-action="value-system-view" data-value-view="leadership" class="${state.valueSystemView === "leadership" ? "active" : ""}">Lideranças</button><button data-action="value-system-view" data-value-view="records" class="${state.valueSystemView === "records" ? "active" : ""}">Registros</button></nav><div class="meta" style="margin:0 0 12px">${rows.length} de ${processSourceRows.length} registros no recorte atual</div>${content}`
  );
}

function vmStatusBadge(value) {
  if (!vmText(value)) return "";
  const normalized = normalizeFieldName(value),
    cls =
      normalized === "ativo"
        ? "success"
        : normalized.includes("desativ")
          ? "warning"
          : "info";
  return `<span class="badge ${cls}"><i class="dot"></i>${safeText(value)}</span>`;
}
function getFilteredVirtualMachines() {
  const q = normalizeFieldName(state.vmSearch),
    filtered = virtualMachines.filter(
      (vm) =>
        (!q ||
          normalizeFieldName(
            [
              vm.name,
              vm.userProfile,
              vm.status,
              vm.os,
              vm.ip,
              vm.modified,
              vm.environment,
            ].join(" "),
          ).includes(q)) &&
        (!state.vmFilters.environment ||
          vm.environment === state.vmFilters.environment) &&
        (!state.vmFilters.status || vm.status === state.vmFilters.status) &&
        (!state.vmFilters.os || vm.os === state.vmFilters.os) &&
        (!state.vmFilters.profile ||
          vm.userProfile === state.vmFilters.profile),
    );
  return sortedListRows(
    filtered,
    "vms",
    (vm, key) =>
      ({
        name: vm.name,
        environment: vm.environment,
        os: vm.os,
        status: vm.status,
        ip: vm.ip,
        profile: vm.userProfile,
      })[key] ?? "",
  );
}
function vmDistribution(rows, key) {
  const counts = new Map();
  for (const row of rows) {
    const value = vmText(row[key]);
    if (!value) continue;
    counts.set(value, (counts.get(value) || 0) + 1);
  }
  return [...counts.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort(
      (a, b) => b.count - a.count || a.label.localeCompare(b.label, "pt-BR"),
    );
}
function compactVmDistribution(title, rows, key) {
  const data = vmDistribution(rows, key),
    max = Math.max(1, ...data.map((x) => x.count));
  return `<article class="vm-insight"><span class="insight-label">${safeText(title)}</span><div class="compact-dist">${data.length ? data.map((x) => `<div class="compact-row"><span class="compact-name" title="${safeText(x.label)}">${safeText(x.label)}</span><span class="compact-count">${x.count}</span><span class="compact-track" role="img" aria-label="${safeText(x.label)}: ${x.count} de ${rows.length}"><span class="compact-fill" style="width:${Math.round((x.count / max) * 100)}%"></span></span></div>`).join("") : '<span class="meta">Sem resultados</span>'}</div></article>`;
}
function vmVisibleInsights(rows) {
  return `<section class="vm-insights" aria-label="Indicadores dos registros visíveis" aria-live="polite"><article class="vm-insight total"><span class="insight-label">Total de VMs visíveis</span><strong class="insight-value">${rows.length}</strong><span class="meta">de ${virtualMachines.length} cadastradas</span></article>${compactVmDistribution("Situação", rows, "status")}${compactVmDistribution("Ambiente", rows, "environment")}${compactVmDistribution("Sistema operacional", rows, "os")}</section>`;
}
function virtualMachinesPage() {
  const rows = getFilteredVirtualMachines(),
    environments = [
      ...new Set(virtualMachines.map((x) => x.environment).filter(Boolean)),
    ].sort(),
    statuses = [
      ...new Set(virtualMachines.map((x) => x.status).filter(Boolean)),
    ].sort(),
    oses = [
      ...new Set(virtualMachines.map((x) => x.os).filter(Boolean)),
    ].sort(),
    profiles = [
      ...new Set(virtualMachines.map((x) => x.userProfile).filter(Boolean)),
    ].sort();
  return (
    pageHead(
      "CONSULTAS",
      "Máquinas Virtuais",
      "Consulte em uma visão unificada as máquinas de produção e desenvolvimento.",
      `<div class="vm-head-actions"><div class="vm-action-row"><button class="btn" data-export="vms">${I("file")} Exportar dados</button></div><span class="vm-last-update">${safeText(formatVmLastUpdate(state.vmLastSuccessfulUpdate))}</span></div>`,
    ) +
    `${state.vmRefresh.message ? `<div class="vm-refresh-state ${state.vmRefresh.kind}" role="status" aria-live="polite">${safeText(state.vmRefresh.message)}</div>` : ""}<div class="toolbar"><div class="field search">${I("search")}<input id="vmSearch" value="${safeText(state.vmSearch)}" placeholder="Buscar por VM, IP ou usuário/perfil..." aria-label="Buscar máquinas virtuais"></div><div class="field"><select data-vm-filter="environment" aria-label="Filtrar por ambiente"><option value="">Todos os ambientes</option>${environments.map((x) => `<option ${state.vmFilters.environment === x ? "selected" : ""}>${safeText(x)}</option>`).join("")}</select></div><div class="field"><select data-vm-filter="status" aria-label="Filtrar por situação"><option value="">Todas as situações</option>${statuses.map((x) => `<option ${state.vmFilters.status === x ? "selected" : ""}>${safeText(x)}</option>`).join("")}</select></div><div class="field"><select data-vm-filter="profile" aria-label="Filtrar por Usuário / Perfil"><option value="">Todos os perfis</option>${profiles.map((x) => `<option ${state.vmFilters.profile === x ? "selected" : ""}>${safeText(x)}</option>`).join("")}</select></div><div class="field"><select data-vm-filter="os" aria-label="Filtrar por sistema operacional"><option value="">Todos os sistemas operacionais</option>${oses.map((x) => `<option ${state.vmFilters.os === x ? "selected" : ""}>${safeText(x)}</option>`).join("")}</select></div></div>${vmVisibleInsights(rows)}${rows.length ? `<div class="table-wrap vm-table"><table><thead><tr>${sortableColumnHeader("Máquina virtual", "vms", "name")}${sortableColumnHeader("Ambiente", "vms", "environment")}${sortableColumnHeader("OS", "vms", "os")}${sortableColumnHeader("Situação", "vms", "status")}${sortableColumnHeader("IP", "vms", "ip")}${sortableColumnHeader("Usuário / Perfil", "vms", "profile")}<th aria-label="Ações"></th></tr></thead><tbody>${rows.map((vm) => `<tr><td><strong>${safeText(vm.name)}</strong></td><td><span class="badge ${vm.environment === "Produção" ? "success" : "info"}">${safeText(vm.environment)}</span></td><td>${vm.os ? `<span class="badge info">${safeText(vm.os)}</span>` : ""}</td><td>${vmStatusBadge(vm.status)}</td><td>${safeText(vm.ip)}</td><td>${safeText(vm.userProfile)}</td><td><button class="btn small" data-vm-source="${safeText(vm.sourceId)}" data-vm-id="${safeText(vm.id)}">Detalhes</button></td></tr>`).join("")}</tbody></table></div>` : '<div class="empty card">Nenhuma máquina virtual corresponde aos filtros aplicados.</div>'}`
  );
}
function automationApplicationNames(a) {
  return applicationChoiceValues(
    a?.aplicacoes ?? a?.sistemasUtilizados ?? a?.SistemasUtilizados,
  );
}
function applicationLookupKey(value) {
  return normalizeFieldName(value).replace(/\s+/g, "");
}
function resolveApplicationReference(reference) {
  const key = applicationLookupKey(reference);
  if (!key) return null;
  const matches = applications.filter(
    (item) =>
      applicationLookupKey(item.id) === key ||
      applicationLookupKey(item.IdAplicacao) === key ||
      applicationLookupKey(item.Nome) === key,
  );
  return matches.length === 1 ? matches[0] : null;
}
function applicationsForAutomation(a) {
  return automationApplicationNames(a).map((name) => {
    const official = resolveApplicationReference(name);
    return official
      ? { ...official, relationName: name, found: true }
      : {
          id: `portfolio-application:${applicationLookupKey(name)}`,
          Nome: name,
          relationName: name,
          found: false,
        };
  });
}
function automationsForApplication(application) {
  const keys = new Set(
    [application?.Nome, application?.IdAplicacao]
      .map(applicationLookupKey)
      .filter(Boolean),
  );
  if (!keys.size) return [];
  return automations.filter((automation) =>
    automationApplicationNames(automation).some((name) =>
      keys.has(applicationLookupKey(name)),
    ),
  );
}
function applicationValueList(application, key) {
  const value = application?.[key];
  if (key === "LiderTI" || key === "LiderNegocio")
    return (Array.isArray(value) ? value : [])
      .map((person) => person?.name)
      .filter(Boolean);
  if (Array.isArray(value)) return value.filter(Boolean).map(String);
  return value === null || value === undefined || value === ""
    ? []
    : [String(value)];
}
function applicationValuesText(application, key, separator = ", ") {
  return applicationValueList(application, key).join(separator);
}
function applicationFilterOptions(key) {
  return [
    ...new Set(
      applications.flatMap((application) => applicationValueList(application, key)),
    ),
  ].sort((a, b) => a.localeCompare(b, "pt-BR"));
}
function getFilteredApplications() {
  const q = normalizeFieldName(state.applicationSearch),
    filtered = applications.filter((application) => {
      const related = automationsForApplication(application);
      return (
        (!q ||
          normalizeFieldName(
            [
              application.IdAplicacao,
              application.Nome,
              application.Descricao,
              application.Status,
              application.TipoAplicacao,
              application.TipoImplantacao,
              application.Fabricante,
              ...applicationValueList(application, "LiderTI"),
              ...applicationValueList(application, "LiderNegocio"),
              ...applicationValueList(application, "Macroprocesso"),
              ...applicationValueList(application, "ProcessoNegocio"),
              ...applicationValueList(application, "ProvedorSuporte"),
              ...related.flatMap((a) => [automationDisplayCode(a), automationTitle(a)]),
            ]
              .filter(Boolean)
              .join(" "),
          ).includes(q)) &&
        (!state.applicationFilters.status ||
          applicationValueList(application, "Status").includes(
            state.applicationFilters.status,
          )) &&
        (!state.applicationFilters.type ||
          applicationValueList(application, "TipoAplicacao").includes(
            state.applicationFilters.type,
          )) &&
        (!state.applicationFilters.deployment ||
          applicationValueList(application, "TipoImplantacao").includes(
            state.applicationFilters.deployment,
          ))
      );
    });
  return sortedListRows(
    filtered,
    "applications",
    (application, key) =>
      ({
        IdAplicacao: application.IdAplicacao,
        Nome: application.Nome,
        Status: applicationValuesText(application, "Status"),
        TipoAplicacao: applicationValuesText(application, "TipoAplicacao"),
        TipoImplantacao: applicationValuesText(application, "TipoImplantacao"),
        Macroprocesso: applicationValuesText(application, "Macroprocesso"),
        automations: automationsForApplication(application).length,
      })[key] ?? "",
  );
}
function applicationDistribution(rows, key) {
  const counts = new Map();
  for (const row of rows) {
    const values = [...new Set(applicationValueList(row, key))],
      counted = values.length ? values : ["Não informado"];
    for (const value of counted) counts.set(value, (counts.get(value) || 0) + 1);
  }
  return [...counts.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort(
      (a, b) => b.count - a.count || a.label.localeCompare(b.label, "pt-BR"),
    );
}
function compactApplicationDistribution(title, rows, key) {
  const data = applicationDistribution(rows, key),
    max = Math.max(1, ...data.map((item) => item.count));
  return `<article class="vm-insight"><span class="insight-label">${safeText(title)}</span><div class="compact-dist">${
    data.length
      ? data
          .map(
            (item) =>
              `<div class="compact-row"><span class="compact-name" title="${safeText(item.label)}">${safeText(item.label)}</span><span class="compact-count">${item.count}</span><span class="compact-track" role="img" aria-label="${safeText(item.label)}: ${item.count}"><span class="compact-fill" style="width:${Math.round((item.count / max) * 100)}%"></span></span></div>`,
          )
          .join("")
      : '<span class="meta">Sem resultados</span>'
  }</div></article>`;
}
function applicationVisibleInsights(rows) {
  return `<section class="vm-insights" aria-label="Indicadores das aplicações visíveis" aria-live="polite"><article class="vm-insight total"><span class="insight-label">Total de aplicações</span><strong class="insight-value">${rows.length}</strong><span class="meta">de ${applications.length} cadastradas</span></article>${compactApplicationDistribution("Situação", rows, "Status")}${compactApplicationDistribution("Tipo de aplicação", rows, "TipoAplicacao")}${compactApplicationDistribution("Implantação", rows, "TipoImplantacao")}</section>`;
}
function applicationStatusBadge(value) {
  const text = applicationScalar(value);
  if (!text) return '<span class="badge">Não informado</span>';
  const normalized = normalizeFieldName(text),
    cls = /produt|ativ|operacion/.test(normalized)
      ? "success"
      : /desativ|inativ|retir|cancel/.test(normalized)
        ? "warning"
        : "info";
  return `<span class="badge ${cls}"><i class="dot"></i>${safeText(text)}</span>`;
}
function applicationsPage() {
  const rows = getFilteredApplications(),
    statuses = applicationFilterOptions("Status"),
    types = applicationFilterOptions("TipoAplicacao"),
    deployments = applicationFilterOptions("TipoImplantacao"),
    lastUpdate = formatVmLastUpdate(state.applicationLastSuccessfulUpdate);
  return (
    pageHead(
      "CONSULTAS",
      "Aplicações",
      "Consulte o inventário de aplicações e suas correlações com as automações do Portfólio.",
      `<div class="vm-head-actions"><div class="vm-action-row"><button class="btn" data-export="applications">${I("file")} Exportar dados</button></div><span class="vm-last-update">${safeText(lastUpdate)}</span></div>`,
    ) +
    `${state.applicationRefresh.message ? `<div class="vm-refresh-state ${state.applicationRefresh.kind}" role="status" aria-live="polite">${safeText(state.applicationRefresh.message)}</div>` : ""}<div class="toolbar"><div class="field search">${I("search")}<input id="applicationSearch" value="${safeText(state.applicationSearch)}" placeholder="Buscar aplicação, responsável, processo ou automação..." aria-label="Buscar aplicações"></div><div class="field"><select data-application-filter="status" aria-label="Filtrar por situação"><option value="">Todas as situações</option>${statuses.map((value) => `<option value="${safeText(value)}" ${state.applicationFilters.status === value ? "selected" : ""}>${safeText(value)}</option>`).join("")}</select></div><div class="field"><select data-application-filter="type" aria-label="Filtrar por tipo de aplicação"><option value="">Todos os tipos</option>${types.map((value) => `<option value="${safeText(value)}" ${state.applicationFilters.type === value ? "selected" : ""}>${safeText(value)}</option>`).join("")}</select></div><div class="field"><select data-application-filter="deployment" aria-label="Filtrar por tipo de implantação"><option value="">Todas as implantações</option>${deployments.map((value) => `<option value="${safeText(value)}" ${state.applicationFilters.deployment === value ? "selected" : ""}>${safeText(value)}</option>`).join("")}</select></div></div>${applicationVisibleInsights(rows)}${rows.length ? `<div class="table-wrap"><table><thead><tr>${sortableColumnHeader("ID", "applications", "IdAplicacao")}${sortableColumnHeader("Aplicação", "applications", "Nome")}${sortableColumnHeader("Situação", "applications", "Status")}${sortableColumnHeader("Tipo", "applications", "TipoAplicacao")}${sortableColumnHeader("Implantação", "applications", "TipoImplantacao")}${sortableColumnHeader("Macroprocesso", "applications", "Macroprocesso")}${sortableColumnHeader("Automações", "applications", "automations")}<th aria-label="Ações"></th></tr></thead><tbody>${rows.map((application) => { const related = automationsForApplication(application); return `<tr><td>${safeText(application.IdAplicacao || "—")}</td><td><strong>${safeText(application.Nome || "Aplicação sem nome")}</strong><div class="meta">${safeText(application.Descricao || "Descrição não informada")}</div></td><td>${applicationStatusBadge(application.Status)}</td><td>${safeText(application.TipoAplicacao || "—")}</td><td>${safeText(application.TipoImplantacao || "—")}</td><td>${safeText(applicationValuesText(application, "Macroprocesso") || "—")}</td><td>${related.length ? related.map((automation) => `<button class="relation-link" data-automation-ref="${safeText(automationDisplayCode(automation))}">${safeText(automationDisplayCode(automation))}</button>`).join("") : '<span class="meta">Nenhuma</span>'}</td><td><button class="btn small" data-application-id="${safeText(application.id)}">Detalhes</button></td></tr>`; }).join("")}</tbody></table></div>` : `<div class="card empty">${applications.length ? "Nenhuma aplicação corresponde aos filtros aplicados." : "Nenhuma aplicação foi carregada. Use a atualização global para consultar a fonte."}</div>`}`
  );
}
function automationApplicationListItem(application) {
  if (application.found) {
    return `<article class="automation-application-row" role="listitem"><div class="automation-application-name"><span class="automation-application-mobile-label">Nome</span><strong>${safeText(application.Nome || "Aplicação sem nome")}</strong></div><div class="automation-application-status"><span class="automation-application-mobile-label">Situação</span>${applicationStatusBadge(application.Status)}</div><div class="automation-application-access"><span class="automation-application-mobile-label">Acesso</span><button class="btn small" data-application-id="${safeText(application.id)}">Ver detalhes</button></div></article>`;
  }
  return `<article class="automation-application-row missing" role="listitem"><div class="automation-application-name"><span class="automation-application-mobile-label">Nome</span><strong>${safeText(application.Nome || "Aplicação sem nome")}</strong><span class="meta">Vínculo do Portfólio</span></div><div class="automation-application-status"><span class="automation-application-mobile-label">Situação</span><span class="badge warning">Não localizada</span></div><div class="automation-application-access"><span class="automation-application-mobile-label">Acesso</span><span class="meta">Sem detalhes</span></div></article>`;
}
function automationApplicationsSection(a) {
  const linked = applicationsForAutomation(a),
    found = linked.filter((application) => application.found).length,
    missing = linked.length - found,
    content = !linked.length
      ? '<div class="relation-empty">Nenhuma aplicação vinculada a esta automação no Portfólio.</div>'
      : `<div class="automation-vm-summary"><span class="badge ${missing ? "warning" : "success"}">${found} de ${linked.length} localizada${linked.length === 1 ? "" : "s"} no inventário</span>${missing ? `<span class="meta">${missing} vínculo${missing === 1 ? "" : "s"} sem correspondência exata pelo nome</span>` : '<span class="meta">Correlação exata pelo nome informado em Sistemas utilizados.</span>'}</div><div class="automation-application-list"><div class="automation-application-list-head" aria-hidden="true"><span>Nome</span><span>Situação</span><span>Acesso</span></div><div class="automation-application-list-body" role="list">${linked.map(automationApplicationListItem).join("")}</div></div>`;
  return `<section class="card section automation-application-section"><div class="section-head"><div><div class="kicker">APLICAÇÕES CORRELACIONADAS</div><h2>Aplicações utilizadas</h2><p class="muted">Relacionamento entre Sistemas utilizados no Portfólio e o inventário de Aplicações.</p></div><button class="btn ghost small" data-route="applications">${I("grid")} Abrir inventário</button></div>${content}</section>`;
}

function systemsPage() {
  return applicationsPage();
}

const RESPONSIBLE_FILTER_DEFS = Object.freeze([
  { key: "role", label: "Papel / Tipo", allLabel: "Todos os papéis e tipos" },
  {
    key: "department",
    label: "Área / Departamento",
    allLabel: "Todas as áreas",
  },
  { key: "solution", label: "Solução", allLabel: "Todas as soluções" },
  { key: "process", label: "Processo", allLabel: "Todos os processos" },
  { key: "automation", label: "Automação", allLabel: "Todas as automações" },
]);
function responsibleItemValues(item, key) {
  return (
    {
      role: item.filterRoles,
      department: item.departments,
      solution: item.solutions,
      process: item.processes,
      automation: item.automations.map(
        (automation) => `${automation.code} · ${automation.name}`,
      ),
    }[key] || []
  );
}
function responsibleFilterValues(key) {
  return [
    ...new Set(
      responsibles
        .flatMap((item) => responsibleItemValues(item, key))
        .filter(Boolean),
    ),
  ].sort((a, b) => String(a).localeCompare(String(b), "pt-BR"));
}
function responsibleSelectedValues(key) {
  return Array.isArray(state.responsibleFilters[key])
    ? state.responsibleFilters[key]
    : [];
}
function responsibleMultiFilterControl(def) {
  const values = responsibleFilterValues(def.key),
    selected = responsibleSelectedValues(def.key),
    open = state.activeResponsibleFilter === def.key,
    summary = selected.length
      ? `${selected.length} selecionado${selected.length > 1 ? "s" : ""}`
      : def.allLabel;
  return `<details class="multi-filter" data-responsible-multi-filter="${def.key}" ${open ? "open" : ""}><summary aria-label="${safeText(def.label)}: ${safeText(summary)}"><span>${safeText(def.label)}</span><span class="multi-filter-count ${selected.length ? "active" : ""}">${selected.length || "0"}</span></summary><div class="multi-filter-panel" role="group" aria-label="Opções de ${safeText(def.label)}">${values.length > 7 ? `<input class="multi-filter-search" type="search" data-responsible-filter-search="${def.key}" placeholder="Buscar em ${safeText(def.label)}..." aria-label="Buscar opções de ${safeText(def.label)}">` : ""}<div class="multi-filter-options">${
    values.length
      ? values
          .map((value, index) => {
            const checked = selected.some(
                (item) => String(item) === String(value),
              ),
              id = `rf-${def.key}-${index}`;
            return `<label class="multi-option" data-responsible-filter-option-row data-search-value="${safeText(normalizeFieldName(value))}" for="${id}"><input id="${id}" type="checkbox" data-responsible-filter-option="${def.key}" value="${safeText(value)}" ${checked ? "checked" : ""}><span>${safeText(value)}</span></label>`;
          })
          .join("")
      : '<span class="filter-empty-note">Nenhuma opção disponível.</span>'
  }</div>${selected.length ? `<div class="multi-filter-foot"><button class="btn ghost small" data-action="clear-responsible-filter-key" data-filter-key="${def.key}">Limpar filtro</button></div>` : ""}</div></details>`;
}
function activeResponsibleFilterCount() {
  return Object.values(state.responsibleFilters).reduce(
    (total, values) => total + (Array.isArray(values) ? values.length : 0),
    0,
  );
}
function responsibleFilterChips() {
  const chips = RESPONSIBLE_FILTER_DEFS.flatMap((def) =>
    responsibleSelectedValues(def.key).map(
      (value) =>
        `<span class="filter-chip"><span class="filter-chip-label">${safeText(def.label)}:</span><span>${safeText(value)}</span><button type="button" data-action="remove-responsible-filter-value" data-filter-key="${def.key}" data-filter-value="${safeText(value)}" aria-label="Remover ${safeText(value)} do filtro ${safeText(def.label)}">${I("close")}</button></span>`,
    ),
  );
  return chips.length
    ? `<div class="catalog-filter-chips" aria-label="Filtros de Responsáveis selecionados">${chips.join("")}</div>`
    : "";
}
function compareResponsibles(a, b) {
  const sort = listSortState("responsibles"),
    value = (item, key) =>
      ({
        name: item.displayName,
        role: item.filterRoles.join(", "),
        department: item.departments.join(", "),
        links: item.automations.length + item.processes.length,
      })[key] ?? "";
  return compareListValues(value(a, sort.key), value(b, sort.key), sort.dir);
}
function getFilteredResponsibles() {
  const query = normalizeFieldName(state.responsibleSearch),
    filtered = responsibles.filter((item) => {
      const haystack = [
        item.displayName,
        item.email,
        ...item.filterRoles,
        ...item.departments,
        ...item.solutions,
        ...item.processes,
        ...item.automations.flatMap((automation) => [
          automation.code,
          automation.name,
        ]),
      ]
        .filter(Boolean)
        .join(" ");
      if (query && !normalizeFieldName(haystack).includes(query)) return false;
      return RESPONSIBLE_FILTER_DEFS.every((def) => {
        const selected = responsibleSelectedValues(def.key),
          values = responsibleItemValues(item, def.key).map(String);
        return (
          !selected.length ||
          selected.some((value) => values.includes(String(value)))
        );
      });
    });
  return filtered.sort(compareResponsibles);
}
function responsibleTeamsLink(item,label="Contato ilustrativo") {return `<span class="badge info">Contato fictício · sem links externos</span>`;}
function responsibleRelationNature(item) {
  const normalized = item.responsibilityTypes.map(normalizeFieldName),
    hasFunctional = normalized.some(
      (value) =>
        value.includes("funcional") ||
        value.includes("coordenador") ||
        value.includes("gerente"),
    ),
    hasTechnical = normalized.some(
      (value) => value.includes("tecnic") || value.includes("arquiteto"),
    );
  return hasFunctional && hasTechnical
    ? "Misto"
    : hasTechnical
      ? "Técnico"
      : hasFunctional
        ? "Funcional"
        : "Não informado";
}
function countResponsibleValues(rows, selector) {
  const counts = new Map();
  for (const row of rows) {
    for (const value of selector(row)) {
      if (value) counts.set(value, (counts.get(value) || 0) + 1);
    }
  }
  return [...counts.entries()].sort(
    (a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0]), "pt-BR"),
  );
}
function compactResponsibleLines(entries, empty = "Não informado") {
  return entries.length
    ? entries
        .map(
          ([label, count]) =>
            `<div class="responsible-insight-line"><span><i class="dot"></i><span title="${safeText(label)}">${safeText(label)}</span></span><strong>${count}</strong></div>`,
        )
        .join("")
    : `<div class="responsible-insight-note">${safeText(empty)}</div>`;
}
function responsibleVisibleInsights(rows) {
  const natureCounts = ["Funcional", "Técnico", "Misto", "Não informado"]
      .map((label) => [
        label,
        rows.filter((item) => responsibleRelationNature(item) === label).length,
      ])
      .filter(([, count]) => count),
    withAutomation = rows.filter((item) => item.automations.length).length,
    withProcess = rows.filter((item) => item.processes.length).length,
    withBoth = rows.filter(
      (item) => item.automations.length && item.processes.length,
    ).length,
    roleCount = new Set(rows.flatMap((item) => item.filterRoles)).size,
    departmentCounts = countResponsibleValues(
      rows,
      (item) => item.departments,
    ).slice(0, 3),
    departmentBlock = departmentCounts.length
      ? `<article class="responsible-insight"><span class="responsible-insight-label">Concentração por área</span><div class="responsible-insight-lines">${compactResponsibleLines(departmentCounts)}</div></article>`
      : "";
  return `<section class="responsible-insights" aria-label="Indicadores dos responsáveis filtrados" aria-live="polite"><article class="responsible-insight total"><span class="responsible-insight-label">Responsáveis visíveis</span><strong class="responsible-insight-value">${rows.length}</strong><div class="responsible-insight-note">${roleCount} papel${roleCount === 1 ? "" : "éis"} / tipo${roleCount === 1 ? "" : "s"} no recorte</div></article><article class="responsible-insight"><span class="responsible-insight-label">Natureza da responsabilidade</span><div class="responsible-insight-lines">${compactResponsibleLines(natureCounts)}</div></article><article class="responsible-insight"><span class="responsible-insight-label">Cobertura de vínculos</span><div class="responsible-insight-lines">${compactResponsibleLines(
    [
      ["Com automação", withAutomation],
      ["Com processo", withProcess],
      ["Com ambos", withBoth],
    ].filter(([, count]) => count),
  )}</div></article>${departmentBlock}</section>`;
}
function peoplePage() {
  const rows = getFilteredResponsibles(),
    activeCount = activeResponsibleFilterCount(),
    body = `<div class="responsible-directory" role="table" aria-label="Responsáveis filtrados"><div class="responsible-directory-head" role="row">${sortableListHeader("Nome", "responsibles", "name")}${sortableListHeader("Papel / Tipo", "responsibles", "role")}${sortableListHeader("Área / Departamento", "responsibles", "department")}${sortableListHeader("Vínculos", "responsibles", "links")}<span aria-hidden="true"></span></div>${rows
      .map((item) => {
        const initials = item.displayName
            .split(" ")
            .map((part) => part[0])
            .slice(0, 2)
            .join(""),
          primaryRole = item.filterRoles[0] || "Não informado",
          primaryDepartment = item.departments[0] || "Não informado";
        return `<button class="responsible-directory-row" role="row" data-responsible-id="${safeText(item.id)}" aria-label="Ver detalhes de ${safeText(item.displayName)}"><span class="responsible-directory-person" role="cell"><span class="person-avatar">${safeText(initials)}</span><span><strong>${safeText(item.displayName)}</strong></span></span><span class="responsible-directory-cell" role="cell" title="${safeText(primaryRole)}">${safeText(primaryRole)}</span><span class="responsible-directory-cell" role="cell" title="${safeText(primaryDepartment)}">${safeText(primaryDepartment)}</span><span class="responsible-directory-links" role="cell"><span><strong>${item.automations.length}</strong> automaç${item.automations.length === 1 ? "ão" : "ões"}</span><span><strong>${item.processes.length}</strong> processo${item.processes.length === 1 ? "" : "s"}</span></span><span class="responsible-directory-chevron" aria-hidden="true">${I("chev")}</span></button>`;
      })
      .join("")}</div>`;
  return (
    pageHead(
      "CONSULTAS",
      "Responsáveis",
      "Consulte responsáveis e abra o drawer para acessar informações e vínculos complementares.",
      `<div class="vm-head-actions"><div class="vm-action-row"><button class="btn" data-export="people">${I("file")} Exportar dados</button></div><span class="vm-last-update">${safeText(formatVmLastUpdate(state.portfolioLastSuccessfulUpdate))}</span></div>`,
    ) +
    `${state.portfolioRefresh.message ? `<div class="vm-refresh-state ${state.portfolioRefresh.kind}" role="status" aria-live="polite">${safeText(state.portfolioRefresh.message)}</div>` : ""}<div class="catalog-filterbar"><div class="catalog-filter-row"><div class="field search">${I("search")}<input id="responsibleSearch" value="${safeText(state.responsibleSearch)}" placeholder="Buscar nome, papel, processo ou automação..." aria-label="Buscar responsáveis"></div>${RESPONSIBLE_FILTER_DEFS.map(responsibleMultiFilterControl).join("")}<div class="catalog-filter-actions"><span class="meta">${activeCount} ${activeCount === 1 ? "seleção" : "seleções"}</span><button class="btn small" data-action="clear-responsible-filters" ${!activeCount && !state.responsibleSearch ? "disabled" : ""}>Limpar tudo</button></div></div>${responsibleFilterChips()}</div><div class="meta" style="margin:0 0 14px" aria-live="polite">${rows.length} de ${responsibles.length} responsáveis</div>${responsibleVisibleInsights(rows)}${rows.length ? body : `<div class="card empty"><h3>Nenhum responsável encontrado</h3><p>Revise a busca ou remova uma seleção.</p><button class="btn" data-action="clear-responsible-filters">Limpar tudo</button></div>`}`
  );
}
function documentsPage() {
  const docs = knowledge.filter((x) => x.kind === "Documento");
  return (
    pageHead(
      "CONHECIMENTO",
      "Documentos",
      "Biblioteca demonstrativa preparada para futura integração com Microsoft biblioteca fictícia.",
    ) +
    `<div class="card">${docs.map((d) => `<div class="doc-row"><div style="display:flex;align-items:center;gap:11px"><span class="doc-icon">${I("file")}</span><div><strong>${d.title}</strong><div class="meta">${d.category} · ${d.owner}</div></div></div><span>v${d.version}</span><span>${d.date}</span>${badge(d.status)}<button class="btn small" data-drawer="document" data-name="${d.title}">Detalhes</button></div>`).join("")}</div>`
  );
}
function sourceTechnologyLabel(source){return "JSON local · Simulação";}
function sourcesPage() {
  const sources = sortedListRows(
      sourceRegistryService.list(),
      "sources",
      (source, key) =>
        ({
          label: source.label,
          category: source.sourceName || source.category || source.entity,
          type: source.queryName || source.type,
          status: source.status?.available ? "Disponível" : "Dados preservados",
        })[key] ?? "",
    ),
    available = sources.filter((source) => source.status?.available).length;
  return (
    pageHead(
      "DADOS DO PORTAL",
      "Fontes de Dados",
      "Fontes fictícias locais apresentadas pela finalidade demonstrativa.",
      "",
    ) +
    `<section class="source-overview" aria-label="Resumo das fontes"><div><strong>${sources.length}</strong><span>fontes cadastradas</span></div><div><strong>${available}</strong><span>disponíveis agora</span></div><p>Selecione um card para consultar origem oficial, contrato, identificadores e campos autorizados.</p></section><div class="source-card-grid" role="list" aria-label="Fontes utilizadas pelo Portal">${sources
      .map((source) => {
        const available = Boolean(source.status?.available),
          stateLabel = available
            ? "Disponível"
            : source.status?.message === "Aguardando primeira atualização"
              ? "Aguardando atualização"
              : "Dados preservados",
          icon =
            source.domain === "portfolio"
              ? "bot"
              : source.domain === "sustentacao"
                ? "history"
                : source.domain === "documents"
                  ? "file"
                  : "server",
          origin = source.sourceName || source.type || "Fonte não informada",
          flow = source.queryName || source.type || "Consulta não informada",
          technology = sourceTechnologyLabel(source);
        return `<button class="source-card-item" role="listitem" data-source-id="${safeText(source.id)}" aria-label="Ver detalhes de ${safeText(source.label)}"><span class="source-card-top"><span class="source-card-identity"><span class="source-symbol">${I(icon)}</span><span><strong>${safeText(source.label)}</strong><small>${safeText(source.category || source.entity)}</small></span></span><span class="source-list-state ${available ? "available" : ""}"><i></i>${stateLabel}</span></span><span class="source-card-meta"><span><b>Origem</b>${safeText(origin)}</span><span><b>Tecnologia</b>${safeText(technology)}</span></span><span class="source-card-flow"><b>Consulta / fluxo</b><strong>${safeText(flow)}</strong></span><span class="source-card-purpose"><b>Finalidade</b><span>${safeText(source.purpose || "Finalidade não informada.")}</span></span><span class="source-card-footer"><span>Ver detalhes técnicos</span><span class="source-list-chevron" aria-hidden="true">${I("chev")}</span></span></button>`;
      })
      .join(
        "",
      )}</div><div class="source-page-note">Nomes técnicos e identificadores permanecem disponíveis no detalhe, sem competir com a leitura principal.</div>`
  );
}
function registersPage() {
  return (
    pageHead(
      "ADMINISTRAÇÃO",
      "Cadastros",
      "Visão dos objetos gerenciados pelo portal e de sua preparação para persistência em dados locais.",
    ) +
    `<div class="grid cols-4">${[
      ["Automações", 12, "bot"],
      ["Processos", processes.length, "flow"],
      ["Aplicações", applications.length, "grid"],
      ["Responsáveis", people.length, "users"],
      ["FAQs", knowledge.filter((x) => x.kind === "FAQ").length, "book"],
      [
        "Documentos",
        knowledge.filter((x) => x.kind === "Documento").length,
        "file",
      ],
      ["Máquinas Virtuais", virtualMachines.length, "server"],
      ["Fontes de dados", DATA_SOURCE_DEFINITIONS.length, "history"],
    ]
      .map(
        (x) =>
          `<div class="card admin-stat"><span class="q-icon">${I(x[2])}</span><strong>${x[1]}</strong><span>${x[0]}</span></div>`,
      )
      .join(
        "",
      )}</div><section class="card section"><div class="callout"><strong>Arquitetura desacoplada</strong><div>UI → Service → Provider. As fontes iniciais serão dados locais e devem ser registradas na área Fontes dados locais.</div></div><div class="info-list" style="margin-top:16px">${["Automações", "Processos", "Aplicações", "Responsáveis", "Agendas", "SLAs", "Contingências", "Documentos", "Máquinas Virtuais"].map((x) => `<div class="info-row"><span>Cadastro previsto</span><strong>${x}</strong></div>`).join("")}</div></section>`
  );
}
const INDICATOR_FILTER_DEFS = Object.freeze([
  { key: "area", label: "Área", all: "Todas as áreas" },
  { key: "solution", label: "Solução", all: "Todas as soluções" },
  { key: "tech", label: "Tipo", all: "Todos os tipos" },
  { key: "status", label: "Status", all: "Todos os status" },
  { key: "progress", label: "Progresso", all: "Todos os progressos" },
]);
function indicatorOptions(key) {
  return [
    ...new Set(
      automations
        .flatMap((a) => catalogItemValues(a, key))
        .filter(
          (value) => value !== null && value !== undefined && value !== "",
        ),
    ),
  ]
    .sort((a, b) => String(a).localeCompare(String(b), "pt-BR"))
    .map(
      (v) =>
        `<option value="${safeText(v)}" ${String(state.indicators[key] || "") === String(v) ? "selected" : ""}>${safeText(v)}</option>`,
    )
    .join("");
}
function indicatorRows() {
  const catalogRows = getFilteredAutomations();
  return catalogRows.filter((item) =>
    INDICATOR_FILTER_DEFS.every(
      (def) =>
        !state.indicators[def.key] ||
        catalogItemValues(item, def.key).some(
          (value) => String(value) === String(state.indicators[def.key]),
        ),
    ),
  );
}
function indicatorGrouped(rows, key) {
  return [
    ...new Set(
      rows
        .flatMap((item) => catalogItemValues(item, key))
        .filter(
          (value) => value !== null && value !== undefined && value !== "",
        ),
    ),
  ]
    .map((value) => [
      value,
      rows.filter((item) =>
        catalogItemValues(item, key).some(
          (itemValue) => String(itemValue) === String(value),
        ),
      ).length,
    ])
    .sort(
      (a, b) =>
        b[1] - a[1] || String(a[0]).localeCompare(String(b[0]), "pt-BR"),
    );
}
function indicatorPct(value, total) {
  return total ? Math.round((value / total) * 100) : 0;
}
function indicatorBars(entries, total, key) {
  return entries.length
    ? `<div class="bar-list">${entries
        .map(([label, count]) => {
          const pct = indicatorPct(count, total),
            content = `<div class="bar-head"><strong>${safeText(label)}</strong><span class="meta">${count} · ${pct}%</span></div><div class="bar-track" role="progressbar" aria-label="${safeText(label)}: ${count} de ${total}" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${count}"><span class="bar-fill" style="width:${pct}%"></span></div>`;
          return key
            ? `<button class="indicator-bar-button" data-action="indicator-drill" data-indicator-key="${safeText(key)}" data-indicator-value="${safeText(label)}" aria-label="Filtrar ${safeText(key)} por ${safeText(label)}">${content}</button>`
            : `<div>${content}</div>`;
        })
        .join("")}</div>`
    : '<div class="indicator-empty">Sem dados para o recorte selecionado.</div>';
}
function indicatorProgressKind(value) {
  const normalized = normalizeFieldName(value || "");
  if (normalized.includes("conclu")) return "completed";
  if (normalized.includes("andamento") || normalized.includes("revis"))
    return "active";
  if (normalized.includes("bloque")) return "blocked";
  if (normalized.includes("cancel")) return "cancelled";
  if (
    normalized.includes("nao iniciado") ||
    normalized.includes("não iniciado")
  )
    return "not-started";
  return "unknown";
}
function indicatorLifecyclePhase(item) {
  const value = normalizeFieldName(item.stage || item.status || "");
  if (
    /(^|\s)1[.\s-]/.test(value) ||
    value.includes("discovery") ||
    value.includes("assessment") ||
    value.includes("feedback")
  )
    return "Descoberta";
  if (
    /(^|\s)2[.\s-]/.test(value) ||
    value.includes("design") ||
    value.includes("plan") ||
    value.includes("pdd") ||
    value.includes("sdd") ||
    value.includes("walkthrough")
  )
    return "Desenho";
  if (
    /(^|\s)3[.\s-]/.test(value) ||
    value.includes("build") ||
    value.includes("dev") ||
    value.includes("hml")
  )
    return "Construção";
  if (
    /(^|\s)4[.\s-]/.test(value) ||
    value.includes("delivery") ||
    value.includes("deploy") ||
    value.includes("hypercare") ||
    value.includes("kt") ||
    value.includes("piloto")
  )
    return "Entrega";
  if (
    /(^|\s)5[.\s-]/.test(value) ||
    value.includes("go live") ||
    value.includes("producao") ||
    value.includes("produção") ||
    value.includes("manutencao") ||
    value.includes("manutenção")
  )
    return "Go-Live";
  return "Descoberta";
}
function indicatorMetricCard(label, value, help, kind = "") {
  return `<article class="indicator-kpi ${kind}"><span class="kpi-label"><i class="kpi-dot"></i>${safeText(label)}</span><strong class="kpi-value">${safeText(value)}</strong><span class="kpi-help">${safeText(help)}</span></article>`;
}
function indicatorViewTabs() {
  const views = [
    ["strategic", "01", "Estratégica"],
    ["tactical", "02", "Tática"],
    ["operational", "03", "Operacional"],
  ];
  return `<nav class="indicator-view-tabs" aria-label="Nível de leitura dos indicadores">${views.map(([key, step, label]) => `<button class="indicator-view-tab ${state.indicators.view === key ? "active" : ""}" data-action="indicator-view" data-indicator-view="${key}" aria-pressed="${state.indicators.view === key}"><span class="step">${step}</span><span class="view-label">${label}</span></button>`).join("")}</nav>`;
}
function indicatorCoverage(rows) {
  const total = rows.length,
    checks = [
      ["Processo", (item) => item.process],
      ["Descrição", (item) => item.desc],
      ["Responsáveis", (item) => automationPeople(item).length],
      ["Data de atualização", (item) => item.modificadoEm || item.review],
      [
        "Link relacionado",
        (item) => item.linkRelacionado || item.arquivoReferenciaDemo,
      ],
    ];
  return {
    checks,
    score: total
      ? Math.round(
          (checks.reduce((sum, [, test]) => sum + rows.filter(test).length, 0) /
            (total * checks.length)) *
            100,
        )
      : 0,
  };
}
function indicatorPhaseSummary(rows) {
  const phases = ["Descoberta", "Desenho", "Construção", "Entrega", "Go-Live"];
  return phases.map((label) => [
    label,
    rows.filter((item) => indicatorLifecyclePhase(item) === label).length,
  ]);
}
function indicatorStrategicView(rows) {
  const total = rows.length,
    completed = rows.filter(
      (item) => indicatorProgressKind(item.progress) === "completed",
    ).length,
    active = rows.filter(
      (item) => indicatorProgressKind(item.progress) === "active",
    ).length,
    blocked = rows.filter(
      (item) => indicatorProgressKind(item.progress) === "blocked",
    ).length,
    cancelled = rows.filter(
      (item) => indicatorProgressKind(item.progress) === "cancelled",
    ).length,
    notStarted = rows.filter(
      (item) => indicatorProgressKind(item.progress) === "not-started",
    ).length,
    coverage = indicatorCoverage(rows),
    phases = indicatorPhaseSummary(rows),
    withOwner = rows.filter((item) => automationPeople(item).length).length;
  return `<div class="indicator-dashboard"><section class="indicator-kpis" aria-label="Resumo executivo">${indicatorMetricCard("Portfólio", total, "automações no recorte", "aqua")}${indicatorMetricCard("Concluídas", `${indicatorPct(completed, total)}%`, `${completed} de ${total}`, "success")}${indicatorMetricCard("Em fluxo", active, `Em andamento ou revisão`)}${indicatorMetricCard("Atenção", blocked + cancelled, `${blocked} bloqueadas · ${cancelled} canceladas`, "danger")}${indicatorMetricCard("Qualidade da base", `${coverage.score}%`, "média de 5 campos essenciais", "warning")}</section><section class="indicator-grid"><article class="card"><div class="indicator-card-head"><div><div class="kicker">FLUXO DO PORTFÓLIO</div><h2>Distribuição por macroetapa</h2><p>Fotografia atual derivada da Etapa cadastrada; não representa histórico de movimentação.</p></div><span class="badge info">Snapshot</span></div><div class="indicator-flow-summary">${phases.map(([label, count]) => `<div class="indicator-flow-step"><span>${safeText(label)}</span><strong>${count}</strong><small>${indicatorPct(count, total)}% do recorte</small></div>`).join("")}</div></article><article class="card"><div class="indicator-card-head"><div><div class="kicker">SAÚDE DO PORTFÓLIO</div><h2>Sinais para decisão</h2></div></div><div class="indicator-health-list"><div class="indicator-health-item success"><div class="indicator-health-icon">✓</div><div><strong>Responsabilidade definida</strong><span>Automações com ao menos um responsável</span></div><b>${indicatorPct(withOwner, total)}%</b></div><div class="indicator-health-item warning"><div class="indicator-health-icon">○</div><div><strong>Ainda não iniciadas</strong><span>Demanda aguardando entrada no fluxo</span></div><b>${notStarted}</b></div><div class="indicator-health-item ${blocked ? "warning" : "success"}"><div class="indicator-health-icon">!</div><div><strong>Bloqueios explícitos</strong><span>Itens que exigem remoção de impedimento</span></div><b>${blocked}</b></div></div></article></section><section class="indicator-grid"><article class="card"><div class="indicator-card-head"><div><div class="kicker">COMPOSIÇÃO</div><h2>Status do portfólio</h2><p>Selecione uma barra para aplicar o recorte.</p></div></div>${indicatorBars(indicatorGrouped(rows, "status"), total, "status")}</article><article class="card"><div class="indicator-card-head"><div><div class="kicker">ANDAMENTO</div><h2>Progresso informado</h2><p>Status e Progresso permanecem dimensões independentes.</p></div></div>${indicatorBars(indicatorGrouped(rows, "progress"), total, "progress")}</article></section><section class="card"><div class="indicator-card-head"><div><div class="kicker">PRONTIDÃO ANALÍTICA</div><h2>O que a base sustenta hoje — e o próximo passo</h2></div></div><div class="indicator-readiness"><div class="indicator-readiness-panel"><h3><span class="badge success">Disponível</span> Leitura atual</h3><div class="indicator-readiness-list">${["Volume e composição do portfólio", "Distribuição por status, progresso, área, solução, tipo e etapa", "Cobertura cadastral e responsabilidades", "Kanban fotográfico por macroetapa"].map((text) => `<div class="indicator-readiness-line">${text}</div>`).join("")}</div></div><div class="indicator-readiness-panel next"><h3><span class="badge warning">Próxima base</span> Fluxo histórico</h3><div class="indicator-readiness-list">${["Data de entrada e saída de cada etapa", "Lead time e cycle time por item", "Throughput por período e idade do WIP", "Limite de WIP, bloqueios com motivo e SLA", "Benefício, esforço e capacidade para priorização"].map((text) => `<div class="indicator-readiness-line">${text}</div>`).join("")}</div></div></div></section><section class="card"><div class="indicator-card-head"><div><div class="kicker">MODELO DE REFERÊNCIA</div><h2>Padrões combinados</h2></div></div><div class="indicator-benchmark"><article><strong>Power BI · leitura executiva</strong><p>KPIs essenciais no topo, filtros persistentes e progressão do resumo ao detalhe.</p></article><article><strong>chamados simulados / Azure DevOps · gestão do fluxo</strong><p>Board, composição por estado e preparação para CFD, lead time e cycle time.</p></article><article><strong>Kanban · decisões operacionais</strong><p>WIP, bloqueios, throughput e idade dos itens como sinais de previsibilidade.</p></article></div></section></div>`;
}
function indicatorKanbanCard(item) {
  const progress = item.progress || "Progresso não informado",
    area = item.area || "Área não informada";
  return `<button class="indicator-kanban-card" data-automation-ref="${safeText(automationDisplayCode(item))}" aria-label="Abrir ${safeText(automationDisplayCode(item))} ${safeText(automationTitle(item))}"><span class="code">${safeText(automationDisplayCode(item))}</span><strong>${safeText(automationTitle(item))}</strong><span class="kanban-meta"><span>${safeText(area)}</span><span>${safeText(progress)}</span></span></button>`;
}
function indicatorTacticalView(rows) {
  const total = rows.length,
    active = rows.filter(
      (item) => indicatorProgressKind(item.progress) === "active",
    ).length,
    blocked = rows.filter(
      (item) => indicatorProgressKind(item.progress) === "blocked",
    ).length,
    phases = indicatorPhaseSummary(rows);
  return `<div class="indicator-dashboard"><section class="indicator-kpis">${indicatorMetricCard("Itens no quadro", total, "automação como unidade de trabalho", "aqua")}${indicatorMetricCard("WIP atual", active, "Em andamento ou revisão")}${indicatorMetricCard("Bloqueados", blocked, "impedimentos explícitos", blocked ? "danger" : "success")}${indicatorMetricCard("Etapas ocupadas", phases.filter(([, count]) => count).length, "de 5 macroetapas")}${indicatorMetricCard("Sem progresso", rows.filter((item) => !item.progress).length, "campo ainda não preenchido", "warning")}</section><section class="card"><div class="indicator-card-head"><div><div class="kicker">KANBAN DO PORTFÓLIO</div><h2>Fluxo por macroetapa</h2><p>Arraste horizontalmente para explorar. Os cartões abrem o detalhe; esta versão é consultiva e não altera a fonte.</p></div><span class="badge info">${total} itens</span></div><div class="indicator-kanban-wrap"><div class="indicator-kanban">${phases
    .map(([phase, count]) => {
      const items = rows.filter(
        (item) => indicatorLifecyclePhase(item) === phase,
      );
      return `<section class="indicator-kanban-column" aria-label="${safeText(phase)}"><header class="indicator-kanban-head"><strong>${safeText(phase)}</strong><span class="indicator-kanban-count">${count}</span></header><div class="indicator-kanban-body">${items.length ? items.map(indicatorKanbanCard).join("") : '<div class="indicator-kanban-empty">Nenhuma automação nesta etapa</div>'}</div></section>`;
    })
    .join(
      "",
    )}</div></div></section><div class="indicator-flow-warning"><span>${I("info")}</span><div><strong>Métricas de fluxo ainda não calculadas</strong><p>Cycle time, lead time, throughput por período, idade do WIP e CFD dependem do histórico de transições. O painel não estima esses valores a partir do snapshot atual.</p></div></div><section class="card"><div class="indicator-card-head"><div><div class="kicker">DISTRIBUIÇÕES TÁTICAS</div><h2>Onde está a demanda</h2><p>Clique em uma barra para aprofundar o recorte.</p></div></div><div class="grid cols-4"><div><h3>Área</h3>${indicatorBars(indicatorGrouped(rows, "area"), total, "area")}</div><div><h3>Solução</h3>${indicatorBars(indicatorGrouped(rows, "solution"), total, "solution")}</div><div><h3>Tipo</h3>${indicatorBars(indicatorGrouped(rows, "tech"), total, "tech")}</div><div><h3>Etapa</h3>${indicatorBars(indicatorGrouped(rows, "stage"), total)}</div></div></section></div>`;
}
function indicatorSortRows(rows) {
  const key = state.indicators.sortKey || "code",
    dir = state.indicators.sortDir === "desc" ? -1 : 1,
    value = (item, field) =>
      field === "code"
        ? automationDisplayCode(item)
        : field === "name"
          ? automationTitle(item)
          : (item[field] ?? "");
  return [...rows].sort(
    (a, b) =>
      String(value(a, key)).localeCompare(String(value(b, key)), "pt-BR", {
        numeric: true,
      }) * dir,
  );
}
function indicatorSortButton(label, key) {
  const active = state.indicators.sortKey === key,
    arrow = active ? (state.indicators.sortDir === "asc" ? "↑" : "↓") : "",
    next =
      active && state.indicators.sortDir === "asc"
        ? "decrescente"
        : "crescente";
  return `<button class="indicator-sort-button" data-action="indicator-sort" data-indicator-sort="${key}" aria-label="Ordenar ${safeText(label)} em ordem ${next}">${safeText(label)}${arrow ? ` <span class="sort-arrow" aria-hidden="true">${arrow}</span>` : ""}</button>`;
}
function indicatorOperationalView(rows) {
  const query = normalizeFieldName(state.indicators.search || ""),
    searched = rows.filter(
      (item) =>
        !query ||
        normalizeFieldName(
          [
            automationDisplayCode(item),
            automationTitle(item),
            item.area,
            ...automationSolutions(item),
            item.tech,
            item.status,
            item.progress,
            item.stage,
            item.process,
          ]
            .filter(Boolean)
            .join(" "),
        ).includes(query),
    ),
    sorted = indicatorSortRows(searched),
    coverage = indicatorCoverage(rows);
  return `<div class="indicator-dashboard"><section class="indicator-kpis">${indicatorMetricCard("Visíveis", sorted.length, `de ${rows.length} no recorte`, "aqua")}${indicatorMetricCard("Com processo", rows.filter((item) => item.process).length, "rastreabilidade de negócio", "success")}${indicatorMetricCard("Com responsáveis", rows.filter((item) => automationPeople(item).length).length, "vínculo funcional ou técnico")}${indicatorMetricCard("Com atualização", rows.filter((item) => item.modificadoEm || item.review).length, "data disponível")}${indicatorMetricCard("Qualidade da base", `${coverage.score}%`, "média dos campos essenciais", "warning")}</section><section class="card"><div class="indicator-card-head"><div><div class="kicker">OPERAÇÃO E QUALIDADE</div><h2>Inventário manipulável</h2><p>Pesquisa local, filtros combinados e ordenação direta nos cabeçalhos.</p></div></div><div class="indicator-operational-tools"><div class="field search">${I("search")}<input id="indicatorSearch" type="search" value="${safeText(state.indicators.search || "")}" placeholder="Buscar código, automação, processo, área…" aria-label="Buscar nos indicadores operacionais"></div><span class="meta">${sorted.length} resultado${sorted.length === 1 ? "" : "s"}</span></div><div class="table-wrap"><table class="indicator-table"><thead><tr><th>${indicatorSortButton("Código", "code")}</th><th>${indicatorSortButton("Automação", "name")}</th><th>${indicatorSortButton("Área", "area")}</th><th>${indicatorSortButton("Status", "status")}</th><th>${indicatorSortButton("Progresso", "progress")}</th><th>${indicatorSortButton("Etapa", "stage")}</th></tr></thead><tbody>${sorted.length ? sorted.map((item) => `<tr data-automation-ref="${safeText(automationDisplayCode(item))}" tabindex="0" aria-label="Abrir ${safeText(automationDisplayCode(item))} ${safeText(automationTitle(item))}"><td><strong>${safeText(automationDisplayCode(item))}</strong></td><td class="name-cell"><strong>${safeText(automationTitle(item))}</strong><span>${safeText(item.process || "Processo não informado")}</span></td><td>${safeText(item.area || "—")}</td><td>${safeText(item.status || "—")}</td><td>${safeText(item.progress || "—")}</td><td>${safeText(item.stage || "—")}</td></tr>`).join("") : `<tr><td colspan="6"><div class="indicator-empty">Nenhum registro encontrado.</div></td></tr>`}</tbody></table></div></section><section class="card"><div class="indicator-card-head"><div><div class="kicker">DICIONÁRIO DE MÉTRICAS</div><h2>Definições e disponibilidade</h2></div></div><div class="indicator-metric-dictionary">${[
    ["WIP", "Itens com Progresso Em andamento ou Em revisão.", "Atual"],
    ["Concluídas", "Itens com Progresso Concluído no recorte atual.", "Atual"],
    [
      "Bloqueados",
      "Itens cujo Progresso está explicitamente Bloqueado.",
      "Atual",
    ],
    [
      "Qualidade da base",
      "Média de cobertura de processo, descrição, responsáveis, atualização e link.",
      "Atual",
    ],
    ["Throughput", "Quantidade concluída por intervalo de tempo.", "Futuro"],
    ["Cycle time", "Tempo entre início do trabalho e conclusão.", "Futuro"],
    ["Lead time", "Tempo entre solicitação e conclusão.", "Futuro"],
    [
      "Idade do WIP",
      "Tempo decorrido desde a entrada no estado atual.",
      "Futuro",
    ],
  ]
    .map(
      ([name, definition, availability]) =>
        `<article class="indicator-definition"><strong>${name}</strong><span>${definition}</span><span class="availability ${availability === "Futuro" ? "future" : ""}">${availability}</span></article>`,
    )
    .join("")}</div></section></div>`;
}
function indicatorsPage() {
  const catalogRows = getFilteredAutomations(),
    rows = indicatorRows(),
    activeFilters = INDICATOR_FILTER_DEFS.filter(
      (def) => state.indicators[def.key],
    ).length,
    view = state.indicators.view || "strategic",
    content =
      view === "tactical"
        ? indicatorTacticalView(rows)
        : view === "operational"
          ? indicatorOperationalView(rows)
          : indicatorStrategicView(rows);
  return (
    pageHead(
      "PORTFÓLIO",
      "Indicadores",
      "Dashboard flexível para leitura estratégica, tática e operacional do portfólio de automação.",
      `<span class="badge info">${portfolioAutomationService.hasRealData ? "AMOSTRA FICTÍCIA" : "AMOSTRA FICTÍCIA"}</span>`,
    ) +
    `<section class="toolbar indicator-toolbar" aria-label="Filtros dos indicadores"><div class="indicator-toolbar-main">${INDICATOR_FILTER_DEFS.map((def) => `<div class="field"><select data-indicator-filter="${def.key}" aria-label="Filtrar indicadores por ${safeText(def.label)}"><option value="">${safeText(def.all)}</option>${indicatorOptions(def.key)}</select></div>`).join("")}<div class="indicator-toolbar-actions"><button class="btn small" data-action="clear-indicators" ${activeFilters || state.indicators.search ? "" : "disabled"}>Limpar filtros</button><span class="badge ${activeFilters ? "info" : ""}">${activeFilters} filtro${activeFilters === 1 ? "" : "s"}</span></div></div><div class="indicator-selection-note"><span class="meta">${rows.length} de ${catalogRows.length} automações no dashboard · ${catalogRows.length} de ${automations.length} após o recorte do catálogo</span>${indicatorViewTabs()}</div></section><div class="indicator-context"><div><div class="kicker">${view === "strategic" ? "VISÃO ESTRATÉGICA" : view === "tactical" ? "VISÃO TÁTICA" : "VISÃO OPERACIONAL"}</div><p>${view === "strategic" ? "Decisão executiva, saúde e composição do portfólio." : view === "tactical" ? "Gestão do fluxo, concentração da demanda e impedimentos." : "Inventário, rastreabilidade, qualidade cadastral e exploração do detalhe."}</p></div><span class="badge">Atualizado ${safeText(formatRegistryDate(state.portfolioLastSuccessfulUpdate) || VERSION.updatedAtLabel)}</span></div>${content}`
  );
}


function productivityAutomationCode(value) {
  const text = productivityText(value).toUpperCase().replace(/\s+/g, "");
  if (!text) return "";
  return /^AT/.test(text) ? text : /^\d+$/.test(text) ? `AT${text}` : text;
}
function productivityAutomationIndex() {
  return new Map(automations.map((automation) => [normalizeFieldName(automationDisplayCode(automation)).replace(/\s/g, ""), automation]));
}
function productivityAutomationFor(row, index = productivityAutomationIndex()) {
  return index.get(normalizeFieldName(productivityAutomationCode(row.at)).replace(/\s/g, "")) || null;
}
function monitoringPeopleText(automation, field) {
  return (Array.isArray(automation?.[field]) ? automation[field] : [])
    .map((person) => person?.name || person?.displayName || person)
    .filter(Boolean)
    .join(", ");
}
function monitoringMeta(row, index) {
  const automation = productivityAutomationFor(row, index);
  return {
    automation,
    code: productivityAutomationCode(row.at) || "Sem AT",
    name: automation ? automationTitle(automation) : "Automação não localizada",
    area: automation?.area || "Não informado",
    solution: automation ? automationSolutionsText(automation, ", ") || "Não informado" : "Não informado",
    manager: monitoringPeopleText(automation, "gerente") || "Não informado",
    coordinator: monitoringPeopleText(automation, "coordenadores") || "Não informado",
  };
}
function monitoringDimensionOptions(key) {
  const index = productivityAutomationIndex(), values = new Set();
  for (const row of productivityRows) {
    const meta = monitoringMeta(row, index), value = key === "at" ? meta.code : key === "month" ? row.monthKey : meta[key];
    if (value) values.add(value);
  }
  return [...values].sort((a, b) => String(a).localeCompare(String(b), "pt-BR", { numeric: true }));
}
function monitoringMonthLabel(value) {
  if (!value) return "Sem mês";
  const match = String(value).match(/^(\d{4})-(\d{2})$/);
  if (!match) return String(value);
  return new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, 1)).toLocaleDateString("pt-BR", { month: "short", year: "2-digit", timeZone: "UTC" }).replace(".", "");
}
function monitoringMonthShift(value, offset) {
  const match = String(value || "").match(/^(\d{4})-(\d{2})$/);
  if (!match) return "";
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1 + offset, 1));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}
function monitoringBaseDate() {
  return productivityRows.map((row) => row.dateKey).filter(Boolean).sort().at(-1) || "";
}
function monitoringDimensionRows({ monthOverride, ignoreMonth = false } = {}) {
  const filters = state.monitoring.filters, index = productivityAutomationIndex();
  return productivityRows.filter((row) => {
    const meta = monitoringMeta(row, index), month = monthOverride !== undefined ? monthOverride : filters.month;
    if (filters.at && meta.code !== filters.at) return false;
    if (!ignoreMonth && month && row.monthKey !== month) return false;
    if (filters.area && meta.area !== filters.area) return false;
    if (filters.solution && meta.solution !== filters.solution) return false;
    if (filters.manager && meta.manager !== filters.manager) return false;
    if (filters.coordinator && meta.coordinator !== filters.coordinator) return false;
    return true;
  });
}
function monitoringDateAt(value) { return value ? new Date(`${value}T00:00:00Z`).getTime() : null; }
function monitoringPeriodWindow(period = state.monitoring.filters.period, referenceKey = monitoringBaseDate()) {
  const end = monitoringDateAt(referenceKey);
  if (!end || period === "all") return null;
  const day = 86400000, date = new Date(end);
  if (period === "today") return { start: end, end, previousStart: end - day, previousEnd: end - day };
  if (["7", "30", "365"].includes(period)) {
    const days = Number(period), start = end - (days - 1) * day;
    return { start, end, previousStart: start - days * day, previousEnd: start - day };
  }
  if (period === "currentMonth") {
    const start = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1), days = Math.round((end - start) / day) + 1;
    return { start, end, previousStart: start - days * day, previousEnd: start - day };
  }
  if (period === "previousMonth") {
    const start = Date.UTC(date.getUTCFullYear(), date.getUTCMonth() - 1, 1), periodEnd = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1) - day;
    const previousStart = Date.UTC(date.getUTCFullYear(), date.getUTCMonth() - 2, 1);
    return { start, end: periodEnd, previousStart, previousEnd: start - day };
  }
  return null;
}
function monitoringRowsInRange(rows, start, end) {
  if (start === null || start === undefined) return rows;
  return rows.filter((row) => { const value = monitoringDateAt(row.dateKey); return value !== null && value >= start && value <= end; });
}
function monitoringCurrentRows() {
  const rows = monitoringDimensionRows(), window = monitoringPeriodWindow();
  return window ? monitoringRowsInRange(rows, window.start, window.end) : rows;
}
function monitoringPreviousRows() {
  if (!state.monitoring.compare) return [];
  const filters = state.monitoring.filters;
  if (filters.month) return monitoringDimensionRows({ monthOverride: monitoringMonthShift(filters.month, -1) });
  const window = monitoringPeriodWindow();
  return window ? monitoringRowsInRange(monitoringDimensionRows({ ignoreMonth: true }), window.previousStart, window.previousEnd) : [];
}
function monitoringFilteredRows() { return monitoringCurrentRows(); }
function monitoringSum(rows, key) { return rows.reduce((sum, row) => sum + (Number(row[key]) || 0), 0); }
function monitoringFinalizados(processado, naoProcessado) { return (Number(processado) || 0) + (Number(naoProcessado) || 0); }
function monitoringManualMinutes(automation) {
  const value = productivityNumber(automation?.tempoExecucao ?? automation?.duracaoTarefa);
  return value !== null && value >= 0 ? value : null;
}
function monitoringMetrics(rows) {
  const index = productivityAutomationIndex(), processado = monitoringSum(rows, "processado"), naoProcessado = monitoringSum(rows, "naoProcessado"), processando = monitoringSum(rows, "processando"), finalizados = monitoringFinalizados(processado, naoProcessado), total = monitoringSum(rows, "total"), ats = new Set(), linked = new Set(), hourAts = new Set();
  let savedHours = 0, inconsistentRows = 0;
  for (const row of rows) {
    const meta = monitoringMeta(row, index); ats.add(meta.code);
    if (meta.automation) linked.add(meta.code);
    const manualMinutes = monitoringManualMinutes(meta.automation);
    if (manualMinutes !== null && row.processado) { savedHours += (Number(row.processado) || 0) * manualMinutes / 60; hourAts.add(meta.code); }
    const componentTotal = (Number(row.processado) || 0) + (Number(row.naoProcessado) || 0) + (Number(row.processando) || 0) + (Number(row.fila) || 0), componentFinalizados = (Number(row.processado) || 0) + (Number(row.naoProcessado) || 0);
    if (Math.abs((Number(row.total) || 0) - componentTotal) > 0.0001 || Math.abs((Number(row.finalizados) || 0) - componentFinalizados) > 0.0001) inconsistentRows += 1;
  }
  return { processado, naoProcessado, processando, finalizados, total, automations: ats.size, linked: linked.size, hourAts: hourAts.size, savedHours, inconsistentRows, successRate: finalizados ? processado / finalizados * 100 : null, exceptionRate: finalizados ? naoProcessado / finalizados * 100 : null };
}
function monitoringNumber(value, compact = false) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) return "—";
  const number = Number(value);
  return new Intl.NumberFormat("pt-BR", compact && Math.abs(number) >= 1000 ? { notation: "compact", maximumFractionDigits: 1 } : { maximumFractionDigits: number % 1 ? 1 : 0 }).format(number);
}
function monitoringPercent(value) { return value === null || value === undefined || !Number.isFinite(Number(value)) ? "—" : `${new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(Number(value))}%`; }
function monitoringDelta(current, previous, rate = false) {
  if (!state.monitoring.compare || previous === null || previous === undefined || !Number.isFinite(Number(previous)) || Number(previous) === 0) return "Sem comparação disponível";
  const delta = rate ? Number(current) - Number(previous) : (Number(current) - Number(previous)) / Math.abs(Number(previous)) * 100;
  const sign = delta > 0 ? "+" : "";
  return `${sign}${new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(delta)}${rate ? " p.p." : "%"} vs. período anterior`;
}
function monitoringTrendSeries(rows) {
  const dated = rows.filter((row) => row.dateKey).sort((a, b) => a.dateKey.localeCompare(b.dateKey));
  if (!dated.length) return [];
  const min = monitoringDateAt(dated[0].dateKey), max = monitoringDateAt(dated.at(-1).dateKey), span = Math.max(1, Math.round((max - min) / 86400000) + 1), mode = span <= 45 ? "day" : span <= 180 ? "week" : "month", map = new Map();
  for (const row of dated) {
    const date = new Date(`${row.dateKey}T00:00:00Z`); let key, label;
    if (mode === "month") { key = row.monthKey || row.dateKey.slice(0, 7); label = monitoringMonthLabel(key); }
    else if (mode === "week") { const monday = new Date(date); const dow = (monday.getUTCDay() + 6) % 7; monday.setUTCDate(monday.getUTCDate() - dow); key = monday.toISOString().slice(0, 10); label = `sem. ${key.slice(8, 10)}/${key.slice(5, 7)}`; }
    else { key = row.dateKey; label = `${key.slice(8, 10)}/${key.slice(5, 7)}`; }
    const item = map.get(key) || { key, label, total: 0, processado: 0, naoProcessado: 0 };
    item.total += Number(row.total) || 0; item.processado += Number(row.processado) || 0; item.naoProcessado += Number(row.naoProcessado) || 0; map.set(key, item);
  }
  return [...map.values()].sort((a, b) => a.key.localeCompare(b.key)).slice(-36).map((item) => { const finalizados = monitoringFinalizados(item.processado, item.naoProcessado); return { ...item, finalizados, successRate: finalizados ? item.processado / finalizados * 100 : null, exceptionRate: finalizados ? item.naoProcessado / finalizados * 100 : null }; });
}
function monitoringAutomationSeries(rows, previousRows = []) {
  const index = productivityAutomationIndex(), map = new Map(), previous = new Map();
  for (const row of previousRows) {
    const meta = monitoringMeta(row, index), item = previous.get(meta.code) || { processado: 0, naoProcessado: 0, processando: 0, total: 0 };
    for (const field of Object.keys(item)) item[field] += Number(row[field]) || 0;
    previous.set(meta.code, item);
  }
  for (const row of rows) {
    const meta = monitoringMeta(row, index), current = map.get(meta.code) || { ...meta, processado: 0, naoProcessado: 0, processando: 0, total: 0 };
    for (const field of ["processado", "naoProcessado", "processando", "total"]) current[field] += Number(row[field]) || 0;
    map.set(meta.code, current);
  }
  const items = [...map.values()].map((item) => {
    const prev = previous.get(item.code), finalizados = monitoringFinalizados(item.processado, item.naoProcessado), previousFinalizados = prev ? monitoringFinalizados(prev.processado, prev.naoProcessado) : 0;
    const rate = finalizados ? item.processado / finalizados * 100 : null, previousRate = previousFinalizados ? prev.processado / previousFinalizados * 100 : null;
    const previousProcessado = prev?.processado || 0, processadoDelta = previousProcessado ? (item.processado - previousProcessado) / Math.abs(previousProcessado) * 100 : null;
    return { ...item, finalizados, rate, exceptionRate: finalizados ? item.naoProcessado / finalizados * 100 : null, previousRate, rateDelta: rate !== null && previousRate !== null ? rate - previousRate : null, previousProcessado, processadoDelta, previousTotal: prev?.total || 0 };
  });
  const sort = state.monitoring.rankSort || "exceptions";
  return items.sort((a, b) => sort === "volume" ? b.processado - a.processado : sort === "rate" ? (a.rate ?? 101) - (b.rate ?? 101) : sort === "evolution" ? (b.processadoDelta ?? -Infinity) - (a.processadoDelta ?? -Infinity) : b.naoProcessado - a.naoProcessado || b.processado - a.processado);
}
function monitoringFilterSelect(key, label, allLabel, values, formatter = (value) => value) {
  const selected = state.monitoring.filters[key];
  return `<div class="field"><label>${safeText(label)}</label><select data-monitor-filter="${key}" aria-label="Filtrar monitoramento por ${safeText(label)}"><option value="">${safeText(allLabel)}</option>${values.map((value) => `<option value="${safeText(value)}" ${String(selected) === String(value) ? "selected" : ""}>${safeText(formatter(value))}</option>`).join("")}</select></div>`;
}
function monitoringTrendChart(series, previousSeries = [], mode = "volume") {
  if (!series.length) return '<div class="monitor-empty"><p>Sem datas suficientes para exibir evolução.</p></div>';
  const width = 760, height = 292, left = 50, right = 24, top = 22, bottom = 48, plotW = width - left - right, plotH = height - top - bottom;
  const step = plotW / series.length, x = (i) => left + step * i + step / 2, every = Math.max(1, Math.ceil(series.length / 8));
  const previousAt = (i) => previousSeries.length ? previousSeries[Math.min(i, previousSeries.length - 1)] : null;
  if (mode === "quality") {
    const y = (value) => top + plotH - (Number(value) || 0) / 100 * plotH;
    const points = (items, key) => items.map((item, i) => item[key] === null ? null : `${x(i)},${y(item[key])}`).filter(Boolean).join(" ");
    const previousSuccess = state.monitoring.compare ? previousSeries.slice(0, series.length) : [];
    return `<div class="monitor-chart"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Evolução da qualidade por período">${[0,25,50,75,100].map((rate) => `<line class="grid" x1="${left}" y1="${y(rate)}" x2="${width-right}" y2="${y(rate)}"></line><text x="5" y="${y(rate)+3}">${rate}%</text>`).join("")}<polyline class="success-line" points="${points(series, "successRate")}"></polyline><polyline class="exception-line" points="${points(series, "exceptionRate")}"></polyline>${previousSuccess.length ? `<polyline class="previous-line" points="${points(previousSuccess, "successRate")}"></polyline>` : ""}${series.map((item,i) => `${i % every === 0 || i === series.length-1 ? `<text class="axis-label" x="${x(i)}" y="${height-17}" text-anchor="middle">${safeText(item.label)}</text>` : ""}${item.successRate === null ? "" : `<circle class="dot-success" cx="${x(i)}" cy="${y(item.successRate)}" r="3"><title>${safeText(item.label)} · Taxa de processamento ${monitoringPercent(item.successRate)}</title></circle>`}${item.exceptionRate === null ? "" : `<circle class="dot-exception" cx="${x(i)}" cy="${y(item.exceptionRate)}" r="3"><title>${safeText(item.label)} · Taxa de exceção ${monitoringPercent(item.exceptionRate)}</title></circle>`}`).join("")}</svg></div>`;
  }
  const currentValues = series.map((item) => item.processado), previousValues = previousSeries.map((item) => item.processado), maxVolume = Math.max(1, ...currentValues, ...previousValues);
  const y = (value) => top + plotH - (Number(value) || 0) / maxVolume * plotH, barWidth = Math.max(5, Math.min(24, step * .52));
  const previousPoints = state.monitoring.compare ? series.map((_, i) => { const item = previousAt(i); return item ? `${x(i)},${y(item.processado)}` : null; }).filter(Boolean).join(" ") : "";
  return `<div class="monitor-chart"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Evolução do volume processado e comparação com período anterior">${[0,.25,.5,.75,1].map((share) => `<line class="grid" x1="${left}" y1="${y(maxVolume*share)}" x2="${width-right}" y2="${y(maxVolume*share)}"></line><text x="4" y="${y(maxVolume*share)+3}">${safeText(monitoringNumber(maxVolume*share, true))}</text>`).join("")}${series.map((item,i) => `<rect class="bar" x="${x(i)-barWidth/2}" y="${y(item.processado)}" width="${barWidth}" height="${Math.max(2, top+plotH-y(item.processado))}"><title>${safeText(item.label)} · Processados ${monitoringNumber(item.processado)}${previousAt(i) ? ` · Período anterior ${monitoringNumber(previousAt(i).processado)}` : ""}</title></rect>${i % every === 0 || i === series.length-1 ? `<text class="axis-label" x="${x(i)}" y="${height-17}" text-anchor="middle">${safeText(item.label)}</text>` : ""}`).join("")}${previousPoints ? `<polyline class="previous-line" points="${previousPoints}"></polyline>` : ""}</svg></div>`;
}
function monitoringSituation(item) {
  const finalizados = monitoringFinalizados(item?.processado, item?.naoProcessado);
  if (!finalizados) return { label: "Sem dados", kind: "" };
  const rate = (Number(item.processado) || 0) / finalizados * 100;
  if (rate >= 75) return { label: "Saudável", kind: "healthy" };
  if (rate >= 50) return { label: "Atenção", kind: "attention" };
  return { label: "Crítico", kind: "critical" };
}
function monitoringAlerts(metrics, previousMetrics, rankings) {
  const alerts = [], topException = [...rankings].sort((a,b) => b.naoProcessado-a.naoProcessado)[0], worstDrop = [...rankings].filter((item) => item.processadoDelta !== null && item.processadoDelta < 0).sort((a,b) => a.processadoDelta-b.processadoDelta)[0];
  if (topException?.naoProcessado) alerts.push({ kind: "danger", title: "Exceções concentradas", text: `${topException.code} concentra ${monitoringNumber(topException.naoProcessado)} das ${monitoringNumber(metrics.naoProcessado)} exceções do recorte.` });
  if (worstDrop) alerts.push({ kind: "warning", title: "Queda de produtividade", text: `${worstDrop.code} processou ${monitoringNumber(Math.abs(worstDrop.processadoDelta))}% a menos que no período equivalente anterior.` });
  if (metrics.inconsistentRows) alerts.push({ kind: "danger", title: "Divergência na base", text: `${monitoringNumber(metrics.inconsistentRows)} linha(s) possuem TOTAL ou FINALIZADOS diferente da soma dos componentes.` });
  if (metrics.hourAts < metrics.linked) alerts.push({ kind: "warning", title: "Cobertura da eficiência", text: `${metrics.hourAts} de ${metrics.linked} AT(s) vinculadas possuem premissa de tempo manual.` });
  if (!alerts.length) alerts.push({ kind: "", title: "Sem alertas objetivos", text: "Nenhuma das regras automáticas identificou ponto de atenção neste recorte." });
  return alerts.slice(0,5);
}
function monitoringPage() {
  const rows = monitoringCurrentRows(), previousRows = monitoringPreviousRows(), metrics = monitoringMetrics(rows), previousMetrics = monitoringMetrics(previousRows), series = monitoringTrendSeries(rows), previousSeries = monitoringTrendSeries(previousRows), rankings = monitoringAutomationSeries(rows, previousRows), alerts = monitoringAlerts(metrics, previousMetrics, rankings);
  const activeFilters = Object.entries(state.monitoring.filters).filter(([key, value]) => key === "period" ? value !== "30" : Boolean(value)).length;
  const knownDates = productivityRows.map((row) => row.dateKey).filter(Boolean).sort(), sourceRange = knownDates.length ? `${knownDates[0].split("-").reverse().join("/")} a ${knownDates.at(-1).split("-").reverse().join("/")}` : "Período não informado";
  const filters = `<section class="toolbar monitor-toolbar"><div class="monitor-filter-grid">${monitoringFilterSelect("at", "Automação", "Todas as automações", monitoringDimensionOptions("at"))}${monitoringFilterSelect("month", "Mês", "Todos os meses", monitoringDimensionOptions("month"), monitoringMonthLabel)}<div class="field"><label>Período</label><select data-monitor-filter="period" aria-label="Filtrar monitoramento por período"><option value="all" ${state.monitoring.filters.period === "all" ? "selected" : ""}>Todo o histórico</option><option value="today" ${state.monitoring.filters.period === "today" ? "selected" : ""}>Último dia completo da base</option><option value="7" ${state.monitoring.filters.period === "7" ? "selected" : ""}>Últimos 7 dias completos</option><option value="30" ${state.monitoring.filters.period === "30" ? "selected" : ""}>Últimos 30 dias completos</option><option value="currentMonth" ${state.monitoring.filters.period === "currentMonth" ? "selected" : ""}>Mês atual da base</option><option value="previousMonth" ${state.monitoring.filters.period === "previousMonth" ? "selected" : ""}>Mês anterior</option><option value="365" ${state.monitoring.filters.period === "365" ? "selected" : ""}>Últimos 12 meses</option></select></div>${monitoringFilterSelect("area", "Área", "Todas as áreas", monitoringDimensionOptions("area"))}${monitoringFilterSelect("solution", "Solução", "Todas as soluções", monitoringDimensionOptions("solution"))}${monitoringFilterSelect("manager", "Gerência", "Todas as gerências", monitoringDimensionOptions("manager"))}${monitoringFilterSelect("coordinator", "Coordenação", "Todas as coordenações", monitoringDimensionOptions("coordinator"))}</div><div class="monitor-filter-actions"><span class="meta">${rows.length} de ${productivityRows.length} registros · ${activeFilters} filtro${activeFilters === 1 ? "" : "s"} adicional${activeFilters === 1 ? "" : "is"}</span><div class="actions"><label class="monitor-compare"><input type="checkbox" data-monitor-compare ${state.monitoring.compare ? "checked" : ""}> Comparar com período equivalente anterior</label><button class="btn small" data-action="clear-monitoring-filters" ${activeFilters ? "" : "disabled"}>Restaurar período padrão</button></div></div></section>`;
  const sourceNote = `${state.productivityRefresh.message ? `<div class="vm-refresh-state ${state.productivityRefresh.kind}" role="status" aria-live="polite">${safeText(state.productivityRefresh.message)}</div>` : ""}<div class="monitor-source-note">${productivityDataMode === "test" ? '<span class="badge warning">DADOS DE TESTE</span>' : state.productivitySourceStatus.available ? '<span class="badge success">FONTE DEMONSTRATIVA</span>' : '<span class="badge warning">DADOS NÃO CARREGADOS</span>'}<span>${safeText(state.productivitySourceStatus.message)} · ${safeText(sourceRange)}. ${productivityDataMode === "test" ? "Snapshot incorporado para homologação; não representa integração automática." : "A atualização ocorre pelo controle global no topo."}</span></div>`;
  const kpis = `<section class="indicator-kpis monitor-kpis" aria-label="Seis indicadores executivos">${indicatorMetricCard("Volume total", rows.length ? monitoringNumber(metrics.total, true) : "—", rows.length ? monitoringDelta(metrics.total, previousMetrics.total) : "sem dados", "aqua")}${indicatorMetricCard("Processados", rows.length ? monitoringNumber(metrics.processado, true) : "—", rows.length ? `${monitoringPercent(metrics.total ? metrics.processado / metrics.total * 100 : null)} do volume · ${monitoringDelta(metrics.processado, previousMetrics.processado)}` : "sem dados", "success")}${indicatorMetricCard("Taxa de processamento", rows.length ? monitoringPercent(metrics.successRate) : "—", rows.length ? monitoringDelta(metrics.successRate, previousMetrics.successRate, true) : "sem dados", metrics.successRate !== null && metrics.successRate < 50 ? "danger" : metrics.successRate !== null && metrics.successRate < 75 ? "warning" : "success")}${indicatorMetricCard("Exceções", rows.length ? monitoringNumber(metrics.naoProcessado, true) : "—", rows.length ? `${monitoringPercent(metrics.exceptionRate)} dos finalizados · ${monitoringDelta(metrics.naoProcessado, previousMetrics.naoProcessado)}` : "sem dados", metrics.naoProcessado ? "warning" : "success")}${indicatorMetricCard("Horas economizadas", metrics.hourAts ? `${monitoringNumber(metrics.savedHours, true)} h` : "—", metrics.hourAts ? `${monitoringDelta(metrics.savedHours, previousMetrics.savedHours)} · ${metrics.hourAts} AT(s) com premissa` : "Premissa de tempo manual não cadastrada", "aqua")}${indicatorMetricCard("Automações monitoradas", rows.length ? monitoringNumber(metrics.automations) : "—", rows.length ? `${metrics.linked} vinculada${metrics.linked === 1 ? "" : "s"} ao Portfólio` : "sem dados", "success")}</section>`;
  if (!rows.length) return pageHead("GESTÃO", "Monitoramento", "Produtividade, qualidade e eficiência das automações com atualização diária.", `<button class="btn" data-export="productivity" disabled>${I("file")} Exportar dados</button>`) + sourceNote + filters + `<div class="monitor-section-title"><div class="kicker">VISÃO EXECUTIVA</div><h2>Resultado consolidado do período</h2></div>` + kpis + `<section class="card monitor-empty"><div class="kicker">ESTADO VAZIO</div><h2>Nenhum registro de produtividade disponível no recorte</h2><p>Use a atualização global para carregar a fonte. O Portal preserva o último conjunto válido e não cria dados fictícios para preencher este painel.</p></section>`;

  const visibleCompositionTotal = metrics.processado + metrics.naoProcessado + metrics.processando, compositionPercent = (value) => visibleCompositionTotal ? value / visibleCompositionTotal * 100 : 0;
  const productivityDelta = previousMetrics.processado ? (metrics.processado - previousMetrics.processado) / Math.abs(previousMetrics.processado) * 100 : null;
  const productivityDifference = metrics.processado - previousMetrics.processado;
  const participation = [...rankings].sort((a,b) => b.processado-a.processado), participationTop = participation.slice(0,8), participationOther = participation.slice(8).reduce((sum,item) => sum + item.processado, 0);
  const participationRows = [...participationTop, ...(participationOther ? [{ code: "Outras", name: `${participation.length-8} automações`, processado: participationOther }] : [])];
  const sectionTitle = (kicker, title, text) => `<div class="monitor-section-title"><div><div class="kicker">${safeText(kicker)}</div><h2>${safeText(title)}</h2><p>${safeText(text)}</p></div></div>`;
  const trendMode = state.monitoring.trendMode === "quality" ? "quality" : "volume";

  return pageHead("GESTÃO", "Monitoramento", "Visão gerencial diária de produtividade, qualidade e eficiência das automações.", `<div class="vm-head-actions"><div class="vm-action-row"><button class="btn" data-export="productivity">${I("file")} Exportar dados</button></div><span class="vm-last-update">${safeText(formatVmLastUpdate(state.productivityLastSuccessfulUpdate))}</span></div>`) + sourceNote + filters +
    sectionTitle("VISÃO EXECUTIVA", "Resultado consolidado do período", "Seis indicadores para leitura de volume, qualidade e eficiência.") + kpis +
    `<section class="card monitor-card monitor-efficiency-focus"><div class="monitor-card-head"><div><div class="kicker">EFICIÊNCIA</div><h2>Valor operacional gerado</h2><p>Horas calculadas apenas para itens processados com tempo manual cadastrado no Portfólio.</p></div><span class="badge success">${metrics.hourAts} de ${metrics.automations} AT(s) cobertas</span></div><div class="monitor-efficiency"><article><strong>${metrics.hourAts ? `${monitoringNumber(metrics.savedHours, true)} h` : "—"}</strong><span>Horas economizadas no período</span></article><article><strong>${metrics.automations ? monitoringPercent(metrics.hourAts / metrics.automations * 100) : "—"}</strong><span>Cobertura da premissa</span></article><article><strong>${monitoringDelta(metrics.savedHours, previousMetrics.savedHours)}</strong><span>Evolução da eficiência</span></article></div></section>` +
    sectionTitle("EVOLUÇÃO", "Produtividade e qualidade ao longo do tempo", "Leitura diária, semanal ou mensal conforme o período, com comparação equivalente.") +
    `<div class="monitor-grid"><section class="card monitor-card"><div class="monitor-card-head"><div><h2>${trendMode === "volume" ? "Volume processado" : "Qualidade do processamento"}</h2><p>${trendMode === "volume" ? "Itens processados por intervalo e referência do período anterior." : "Taxas de processamento e exceção, com referência histórica."}</p></div><div class="monitor-view-toggle" role="group" aria-label="Alternar perspectiva da evolução"><button type="button" data-monitor-trend-mode="volume" class="${trendMode === "volume" ? "active" : ""}">Volume</button><button type="button" data-monitor-trend-mode="quality" class="${trendMode === "quality" ? "active" : ""}">Qualidade</button></div></div>${monitoringTrendChart(series, previousSeries, trendMode)}<div class="monitor-legend">${trendMode === "volume" ? `<span><i></i>Processados</span>${state.monitoring.compare ? '<span class="previous"><i></i>Período anterior</span>' : ""}` : `<span class="success"><i></i>Taxa de processamento</span><span class="exceptions"><i></i>Taxa de exceção</span>${state.monitoring.compare ? '<span class="previous"><i></i>Taxa anterior</span>' : ""}`}</div></section><section class="card monitor-card monitor-productivity-change"><div class="monitor-card-head"><div><div class="kicker">EVOLUÇÃO DA PRODUTIVIDADE</div><h2>Comparação entre períodos equivalentes</h2><p>O crescimento de volume deve ser interpretado junto à taxa de processamento.</p></div></div><div class="monitor-change-hero ${productivityDelta > 0 ? "positive" : productivityDelta < 0 ? "negative" : ""}"><strong>${productivityDelta === null ? "—" : `${productivityDelta > 0 ? "+" : ""}${monitoringNumber(productivityDelta)}%`}</strong><span>variação de itens processados</span></div><div class="monitor-period-compare"><article><span>Período atual</span><strong>${monitoringNumber(metrics.processado)}</strong></article><article><span>Período anterior</span><strong>${state.monitoring.compare ? monitoringNumber(previousMetrics.processado) : "Comparação desativada"}</strong></article><article><span>Diferença</span><strong>${state.monitoring.compare ? `${productivityDifference > 0 ? "+" : ""}${monitoringNumber(productivityDifference)}` : "—"}</strong></article></div></section></div>` +
    sectionTitle("DESEMPENHO DO PORTFÓLIO", "Concentração e composição da produtividade", "Participação de cada automação no volume processado e composição do resultado.") +
    `<div class="monitor-grid equal"><section class="card monitor-card"><div class="monitor-card-head"><div><div class="kicker">PARTICIPAÇÃO</div><h2>Contribuição por automação</h2><p>Quanto cada automação representa no total processado do recorte.</p></div></div><div class="monitor-participation">${participationRows.map((item) => { const share = metrics.processado ? item.processado / metrics.processado * 100 : 0; return `<div class="monitor-participation-row"><div><strong>${safeText(item.code)}</strong><span>${safeText(item.name)}</span></div><div class="monitor-participation-track"><i style="width:${Math.min(100,share)}%"></i></div><b>${monitoringPercent(share)}</b><em>${monitoringNumber(item.processado)}</em></div>`; }).join("")}</div></section><section class="card monitor-card"><div class="monitor-card-head"><div><div class="kicker">COMPOSIÇÃO</div><h2>Resultado do processamento</h2><p>Distribuição das categorias já existentes na base consolidada.</p></div></div><div class="monitor-composition"><div class="monitor-composition-summary"><strong>${monitoringPercent(metrics.successRate)}</strong><span>taxa de processamento sobre finalizados</span></div><div class="monitor-composition-bar" role="img" aria-label="Composição: ${monitoringPercent(compositionPercent(metrics.processado))} processados, ${monitoringPercent(compositionPercent(metrics.naoProcessado))} não processados e ${monitoringPercent(compositionPercent(metrics.processando))} em processamento"><span class="processed" style="width:${compositionPercent(metrics.processado)}%"></span><span class="exceptions" style="width:${compositionPercent(metrics.naoProcessado)}%"></span><span class="processing" style="width:${compositionPercent(metrics.processando)}%"></span></div><div class="monitor-composition-list"><div class="processed"><i></i><span>Processados</span><strong>${monitoringNumber(metrics.processado)} · ${monitoringPercent(compositionPercent(metrics.processado))}</strong></div><div class="exceptions"><i></i><span>Não processados</span><strong>${monitoringNumber(metrics.naoProcessado)} · ${monitoringPercent(compositionPercent(metrics.naoProcessado))}</strong></div><div class="processing"><i></i><span>Processando</span><strong>${monitoringNumber(metrics.processando)} · ${monitoringPercent(compositionPercent(metrics.processando))}</strong></div></div></div></section></div>` +
    sectionTitle("ANÁLISE E PRIORIZAÇÃO", "Ranking consolidado e pontos de atenção", "Ordenação por resultado para direcionar atuação sobre o portfólio.") +
    `<div class="monitor-grid equal"><section class="card monitor-card"><div class="monitor-card-head"><div><h2>Ranking das automações</h2><p>Processados, taxa, variação de produtividade e situação.</p></div><div class="monitor-ranking-toolbar"><select data-monitor-ranking-sort aria-label="Ordenar ranking"><option value="exceptions" ${state.monitoring.rankSort === "exceptions" ? "selected" : ""}>Mais exceções</option><option value="volume" ${state.monitoring.rankSort === "volume" ? "selected" : ""}>Mais processados</option><option value="rate" ${state.monitoring.rankSort === "rate" ? "selected" : ""}>Menor taxa</option><option value="evolution" ${state.monitoring.rankSort === "evolution" ? "selected" : ""}>Maior variação</option></select></div></div><div class="monitor-ranking"><div class="monitor-rank-row monitor-rank-head"><span>Automação</span><span>Processados</span><span>Taxa</span><span>Variação</span><span>Situação</span></div>${rankings.slice(0,8).map((item) => { const situation = monitoringSituation(item); return `<div class="monitor-rank-row"><div><strong>${safeText(item.code)} · ${safeText(item.name)}</strong><small>${safeText(item.area)} · ${safeText(item.solution)} · ${monitoringNumber(item.naoProcessado)} exceção${item.naoProcessado === 1 ? "" : "ões"}</small></div><span class="metric">${monitoringNumber(item.processado, true)}</span><span class="rate">${monitoringPercent(item.rate)}</span><span class="trend ${item.processadoDelta > 0 ? "positive" : item.processadoDelta < 0 ? "negative" : ""}">${item.processadoDelta === null ? "—" : `${item.processadoDelta > 0 ? "+" : ""}${monitoringNumber(item.processadoDelta)}%`}</span><span><span class="monitor-status ${situation.kind}"><i></i>${safeText(situation.label)}</span></span></div>`; }).join("")}</div></section><section class="card monitor-card"><div class="monitor-card-head"><div><h2>Pontos de atenção</h2><p>Sinais objetivos do recorte, sem interpretação de tempo real.</p></div></div><div class="monitor-signals">${alerts.map((alert) => `<div class="monitor-signal ${alert.kind}"><i></i><div><strong>${safeText(alert.title)}</strong><span>${safeText(alert.text)}</span></div></div>`).join("")}</div></section></div>` +
    sectionTitle("DETALHAMENTO", "Indicadores consolidados por automação", "Consulta completa e exportação dos dados do período selecionado.") +
    `<section class="card monitor-card"><div class="monitor-card-head"><div><h2>Detalhamento por AT</h2><p>Percentuais recalculados sobre os finalizados no recorte selecionado.</p></div><span class="badge">${rankings.length} AT${rankings.length === 1 ? "" : "s"}</span></div><div class="table-wrap"><table><thead><tr><th>AT</th><th>Automação</th><th>Total</th><th>Processados</th><th>Exceções</th><th>Taxa</th><th>Processando</th><th>Variação</th><th>Situação</th></tr></thead><tbody>${rankings.map((item) => { const situation = monitoringSituation(item); return `<tr><td><strong>${safeText(item.code)}</strong></td><td>${safeText(item.name)}</td><td>${monitoringNumber(item.total)}</td><td>${monitoringNumber(item.processado)}</td><td>${monitoringNumber(item.naoProcessado)}</td><td>${monitoringPercent(item.rate)}</td><td>${monitoringNumber(item.processando)}</td><td>${item.processadoDelta === null ? "—" : `${item.processadoDelta > 0 ? "+" : ""}${monitoringNumber(item.processadoDelta)}%`}</td><td><span class="monitor-status ${situation.kind}"><i></i>${safeText(situation.label)}</span></td></tr>`; }).join("")}</tbody></table></div></section><section class="card monitor-card"><div class="monitor-card-head"><div><div class="kicker">QUALIDADE DA LEITURA</div><h2>Cobertura e rastreabilidade</h2><p>Cobertura do vínculo com o Portfólio e consistência do contrato consolidado.</p></div></div><div class="monitor-quality"><article><strong>${rows.length}</strong><span>linhas da base no recorte</span></article><article><strong>${metrics.automations}</strong><span>automações distintas</span></article><article><strong>${metrics.linked}</strong><span>ATs vinculadas ao Portfólio</span></article><article><strong>${metrics.inconsistentRows}</strong><span>linhas com divergência de TOTAL ou FINALIZADOS</span></article></div></section>`;
}
function supportBaseRows(kind = "operation") {
  if (kind === "incidents")
    return supportTickets.filter((ticket) =>
      normalizeFieldName(ticket.type).includes("incidente"),
    );
  if (kind === "requests")
    return supportTickets.filter((ticket) =>
      normalizeFieldName(ticket.type).includes("requisicao"),
    );
  return supportTickets;
}
function supportOptions(kind, key) {
  return [
    ...new Set(
      supportBaseRows(kind)
        .map((ticket) =>
          key === "automation" ? ticket.automationCode : ticket[key],
        )
        .filter(Boolean),
    ),
  ].sort((a, b) => String(a).localeCompare(String(b), "pt-BR"));
}
function reconcileSupportFilters() {
  for (const key of ["project", "type", "status", "assignee", "automation"]) {
    const value = state.supportFilters[key];
    if (
      value &&
      !supportOptions("operation", key).some(
        (option) => String(option) === String(value),
      )
    )
      state.supportFilters[key] = "";
  }
}
function supportTimestamp(value) {
  const time = new Date(value).getTime();
  return Number.isFinite(time) ? time : null;
}
function supportReferenceTime(rows = supportTickets) {
  const times = rows
      .flatMap((ticket) => [
        supportTimestamp(ticket.created),
        supportTimestamp(ticket.updated),
      ])
      .filter((value) => value !== null),
    sourceTime = supportTimestamp(
      state.supportLastSuccessfulUpdate || SUSTENTACAO_SNAPSHOT_UPDATED_AT,
    );
  return Math.max(sourceTime || 0, ...times) || Date.now();
}
function supportPeriodDays() {
  const value = Number(state.supportFilters.period);
  return Number.isFinite(value) && value > 0 ? value : null;
}
function supportPeriodRange(offset = 0, rows = supportTickets) {
  const days = supportPeriodDays(),
    end = supportReferenceTime(rows) - offset * (days || 0) * 86400000,
    start = days ? end - days * 86400000 : Number.NEGATIVE_INFINITY;
  return { days, start, end };
}
function supportEventInRange(value, range) {
  const time = supportTimestamp(value);
  return time !== null && time > range.start && time <= range.end;
}
function supportMatchesPeriod(ticket, range) {
  if (!range.days) return true;
  if (ticket.category !== "Concluído") return true;
  return (
    supportEventInRange(ticket.updated, range) ||
    supportEventInRange(ticket.created, range)
  );
}
function getSupportDimensionRows(kind = "operation") {
  const query = normalizeFieldName(state.supportSearch);
  return supportBaseRows(kind).filter((ticket) => {
    const matchesQuery =
        !query ||
        normalizeFieldName(
          [
            ticket.key,
            ticket.project,
            ticket.type,
            ticket.summary,
            ticket.status,
            ticket.assignee,
            ticket.requester,
            ticket.priority,
            ticket.resolution,
            ticket.serviceCategory,
            ticket.subcategory1,
            ticket.subcategory2,
            ticket.subcategory3,
            ...ticket.labels,
          ].join(" "),
        ).includes(query),
      matchesFilters = Object.entries(state.supportFilters).every(
        ([key, value]) => {
          if (!value || key === "period") return true;
          if (kind !== "operation" && key === "type") return true;
          return (
            String(
              key === "automation" ? ticket.automationCode : ticket[key],
            ) === String(value)
          );
        },
      );
    return matchesQuery && matchesFilters;
  });
}
function getFilteredSupportTickets(kind = "operation") {
  const dimensional = getSupportDimensionRows(kind),
    range = supportPeriodRange(
      0,
      dimensional.length ? dimensional : supportBaseRows(kind),
    ),
    filtered =
      kind === "operation"
        ? dimensional.filter((ticket) => supportMatchesPeriod(ticket, range))
        : dimensional;
  return sortedListRows(
    filtered,
    "support",
    (ticket, key) => ticket[key] ?? "",
  );
}
function supportDurationDays(ticket) {
  const start = supportTimestamp(ticket.created),
    end = supportTimestamp(ticket.updated);
  if (start === null || end === null || end < start) return null;
  return (end - start) / 86400000;
}
function supportAgeDays(ticket) {
  const start = supportTimestamp(ticket.created),
    end =
      ticket.category === "Concluído"
        ? supportTimestamp(ticket.updated)
        : supportReferenceTime();
  if (start === null || end === null || end < start) return null;
  return Math.max(0, Math.floor((end - start) / 86400000));
}
function supportDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? String(value)
    : date.toLocaleDateString("pt-BR");
}
function supportPercentile(values, percentile) {
  const sorted = values.filter(Number.isFinite).sort((a, b) => a - b);
  if (!sorted.length) return null;
  const index = (sorted.length - 1) * percentile,
    lower = Math.floor(index),
    upper = Math.ceil(index);
  return lower === upper
    ? sorted[lower]
    : sorted[lower] + (sorted[upper] - sorted[lower]) * (index - lower);
}
function supportFormatDays(value) {
  return Number.isFinite(value)
    ? `${Math.round(value * 10) / 10} dias`
    : "Indisponível";
}
function supportDelta(current, previous, { inverse = false } = {}) {
  if (!Number.isFinite(current) || !Number.isFinite(previous) || previous === 0)
    return { label: "Sem comparação confiável", kind: "unavailable" };
  const pct = Math.round(((current - previous) / previous) * 100),
    good = inverse ? pct <= 0 : pct >= 0;
  return {
    label: `${pct > 0 ? "+" : ""}${pct}% vs. período anterior`,
    kind: good ? "positive" : "negative",
  };
}
function supportMetrics(rows) {
  const open = rows.filter((ticket) => ticket.category !== "Concluído").length,
    inProgress = rows.filter(
      (ticket) => ticket.category === "Em andamento",
    ).length,
    closed = rows.filter((ticket) => ticket.category === "Concluído").length,
    ages = rows.map(supportAgeDays).filter((value) => value !== null),
    average = ages.length
      ? Math.round(ages.reduce((sum, value) => sum + value, 0) / ages.length)
      : 0;
  return [
    ["Total visível", rows.length, "Recorte após filtros", ""],
    ["Em aberto", open, "Pendências e em andamento", "warning"],
    ["Em andamento", inProgress, "Atendimento ativo", "aqua"],
    ["Concluídos", closed, "Itens encerrados", "success"],
    ["Aging médio", `${average} dias`, "Conjunto visível", ""],
  ];
}
function supportAutomationButton(ticket) {
  const code = supportRealValue(ticket.automationCode);
  return code
    ? automationReferenceControl(code, code, {
        ariaLabel: `Abrir automação ${code}`,
      })
    : "";
}
function supportSourceBadge() {
  return state.supportSourceStatus.available
    ? '<span class="badge success"><i class="dot"></i>FONTE ATUALIZADA</span>'
    : '<span class="badge warning"><i class="dot"></i>ÚLTIMA CARGA VÁLIDA</span>';
}
function supportActions(kind) {
  const exportType =
    kind === "incidents"
      ? "support-incidents"
      : kind === "requests"
        ? "support-requests"
        : "support-operation";
  return `<div class="vm-head-actions"><div class="vm-action-row"><button class="btn" data-export="${exportType}">${I("file")} Exportar dados</button></div><span class="vm-last-update">${safeText(formatVmLastUpdate(state.supportLastSuccessfulUpdate))}</span></div>`;
}
function supportFilters(kind) {
  const managerial = kind === "operation",
    defs = managerial
      ? [
          ["period", "Período", "Todo o histórico"],
          ["project", "Origem / Projeto", "Todas as origens"],
          ["type", "Natureza / Tipo", "Todas as naturezas"],
          ["automation", "Automação", "Todas as automações"],
          ["assignee", "Responsável", "Todos os responsáveis"],
          ["status", "Status", "Todos os status"],
        ]
      : [
          ["project", "Projeto", "Todos os projetos"],
          ["status", "Status", "Todos os status"],
          ["assignee", "Responsável", "Todos os responsáveis"],
          ["automation", "Automação", "Todas as automações"],
        ];
  return `<div class="toolbar support-toolbar ${managerial ? "managerial" : ""}"><div class="field search">${I("search")}<input id="supportSearch" value="${safeText(state.supportSearch)}" placeholder="Buscar ticket, resumo, responsável ou automação..." aria-label="Buscar chamados"></div>${defs
    .map(([key, label, all]) =>
      key === "period"
        ? `<div class="field"><select data-support-filter="period" aria-label="Filtrar por período"><option value="7" ${state.supportFilters.period === "7" ? "selected" : ""}>Últimos 7 dias</option><option value="30" ${state.supportFilters.period === "30" ? "selected" : ""}>Últimos 30 dias</option><option value="90" ${state.supportFilters.period === "90" ? "selected" : ""}>Últimos 90 dias</option><option value="">${all}</option></select></div>`
        : `<div class="field"><select data-support-filter="${key}" aria-label="Filtrar por ${label}"><option value="">${all}</option>${supportOptions(
            kind,
            key,
          )
            .map(
              (value) =>
                `<option value="${safeText(value)}" ${state.supportFilters[key] === value ? "selected" : ""}>${safeText(value)}</option>`,
            )
            .join("")}</select></div>`,
    )
    .join(
      "",
    )}<button class="btn small" data-action="clear-support-filters" ${state.supportSearch || Object.entries(state.supportFilters).some(([key, value]) => value && (key !== "period" || value !== "30")) ? "" : "disabled"}>Limpar</button></div>${managerial ? '<div class="operation-filter-note">Período considera entradas pela criação e saídas pelo último update dos itens concluídos. O backlog ativo permanece visível independentemente da idade.</div>' : ""}`;
}
function supportList(rows) {
  return rows.length
    ? `<div class="table-wrap"><table class="support-table"><thead><tr>${sortableColumnHeader("Ticket", "support", "key")}${sortableColumnHeader("Projeto", "support", "project")}${sortableColumnHeader("Tipo", "support", "type")}${sortableColumnHeader("Resumo", "support", "summary")}${sortableColumnHeader("Status", "support", "status")}${sortableColumnHeader("Responsável", "support", "assignee")}${sortableColumnHeader("Criado", "support", "created")}<th>Automação</th></tr></thead><tbody>${rows.map((ticket) => `<tr><td><a class="ticket-link" data-ticket="${safeText(ticket.key)}" href="#" target="_blank" rel="noopener noreferrer">${safeText(ticket.key)} ${I("external")}</a></td><td>${safeText(ticket.project || "—")}</td><td><span class="badge info">${safeText(ticket.type || "—")}</span></td><td><strong>${safeText(ticket.summary || "Sem resumo")}</strong><div class="meta">Atualizado ${safeText(supportDate(ticket.updated))}</div></td><td>${badge(safeText(ticket.status || "—"))}</td><td>${safeText(ticket.assignee || "Não atribuído")}</td><td>${safeText(supportDate(ticket.created))}<div class="meta">${supportAgeDays(ticket) ?? "—"} dias</div></td><td>${supportAutomationButton(ticket)}</td></tr>`).join("")}</tbody></table></div>`
    : '<div class="card empty"><h3>Nenhum registro encontrado</h3><p>Revise a busca ou remova os filtros aplicados.</p><button class="btn" data-action="clear-support-filters">Limpar filtros</button></div>';
}
function supportTicketCard(ticket) {
  const tone =
      ticket.category === "Concluído"
        ? "is-done"
        : ticket.category === "Em andamento"
          ? "is-progress"
          : "is-pending",
    type = supportRealValue(ticket.type),
    project = supportRealValue(ticket.project),
    summary = supportRealValue(ticket.summary),
    status = supportRealValue(ticket.status),
    priority = supportRealValue(ticket.priority),
    assignee = supportRealValue(ticket.assignee),
    requester = supportRealValue(ticket.requester),
    classification = [
      ["Categoria", ticket.serviceCategory],
      ["Subcategoria 1", ticket.subcategory1],
      ["Subcategoria 2", ticket.subcategory2],
      ["Subcategoria 3", ticket.subcategory3],
    ]
      .map(([label, value]) => [label, supportRealValue(value)])
      .filter(([, value]) => value),
    people = [
      ["Responsável", assignee],
      ["Solicitante", requester],
    ].filter(([, value]) => value),
    classificationHtml = classification.length
      ? `<div class="support-ticket-classification"><span>Classificação de exemplo</span><div class="support-ticket-classification-grid">${classification.map(([label, value]) => `<div><span>${safeText(label)}</span><strong>${safeText(value)}</strong></div>`).join("")}</div></div>`
      : "",
    peopleHtml = people.length
      ? `<div class="support-ticket-people">${people.map(([label, value]) => `<div class="support-ticket-person"><span>${safeText(label)}</span><strong title="${safeText(value)}">${safeText(value)}</strong></div>`).join("")}</div>`
      : "",
    statusHtml =
      status || priority
        ? `<div class="support-ticket-status">${status ? badge(safeText(status)) : ""}${priority ? `<span class="support-ticket-priority">Prioridade · ${safeText(priority)}</span>` : ""}</div>`
        : "",
    created = supportRealValue(ticket.created),
    age = created ? supportAgeDays(ticket) : null,
    timeline = [
      created ? `Criado ${safeText(supportDate(created))}` : "",
      age !== null ? `${safeText(age)} dias` : "",
    ]
      .filter(Boolean)
      .join(" · "),
    automationHtml = supportAutomationButton(ticket),
    footerHtml =
      timeline || automationHtml
        ? `<div class="support-ticket-foot">${timeline ? `<span>${timeline}</span>` : ""}${automationHtml}</div>`
        : "";
  return `<article class="support-ticket-card ${tone}"><div class="support-ticket-top"><a data-ticket="${safeText(ticket.key)}" href="#" target="_blank" rel="noopener noreferrer" aria-label="Abrir ${safeText(ticket.key)} na demonstração">${safeText(ticket.key)} ${I("external")}</a>${type ? `<span class="badge info">${safeText(type)}</span>` : ""}</div>${project ? `<div class="support-ticket-project">${safeText(project)}</div>` : ""}${summary ? `<strong class="support-ticket-summary" title="${safeText(summary)}">${safeText(summary)}</strong>` : ""}${statusHtml}${peopleHtml}${classificationHtml}${footerHtml}</article>`;
}
function isHistoricalSupportTicket(ticket, referenceTime = Date.now()) {
  if (ticket.category !== "Concluído") return false;
  const completedAt = new Date(ticket.updated).getTime();
  return (
    Number.isFinite(completedAt) && referenceTime - completedAt > 5 * 86400000
  );
}
function supportKanbanColumns(rows) {
  const columns = ["Pendências", "Em andamento", "Concluído"];
  return `<div class="support-kanban">${columns
    .map((column) => {
      const tickets = rows.filter((ticket) => ticket.category === column);
      return `<section class="support-kanban-column"><header><strong>${column}</strong><span>${tickets.length}</span></header><div class="support-kanban-body">${tickets.length ? tickets.map(supportTicketCard).join("") : '<div class="indicator-kanban-empty">Nenhum item</div>'}</div></section>`;
    })
    .join("")}</div>`;
}
function supportKanban(rows) {
  const referenceTime = Date.now(),
    historical = rows.filter((ticket) =>
      isHistoricalSupportTicket(ticket, referenceTime),
    ),
    current = rows.filter(
      (ticket) => !isHistoricalSupportTicket(ticket, referenceTime),
    );
  return `<div class="support-kanban-wrap"><section class="support-swimlane support-swimlane-current" aria-labelledby="support-current-lane"><header class="support-swimlane-head"><div><span class="support-swimlane-kicker">SWIMLANE PRINCIPAL</span><strong id="support-current-lane">Ativos e concluídos recentemente</strong><small>Itens ativos e concluídos ou cancelados nos últimos 5 dias</small></div><span class="support-swimlane-count">${current.length}</span></header>${supportKanbanColumns(current)}</section><details class="support-swimlane support-swimlane-history"><summary><span class="support-swimlane-summary-icon">${I("chev")}</span><span><strong>Histórico</strong><small>Concluídos e cancelados há mais de 5 dias</small></span><span class="support-swimlane-count">${historical.length}</span></summary><div class="support-swimlane-history-content">${supportKanbanColumns(historical)}</div></details></div>`;
}
function operationMetricSnapshot(dimensionalRows) {
  const range = supportPeriodRange(0, dimensionalRows),
    previous = supportPeriodRange(1, dimensionalRows),
    active = dimensionalRows.filter(
      (ticket) => ticket.category !== "Concluído",
    ),
    wip = active.filter((ticket) => ticket.category === "Em andamento"),
    critical = active.filter((ticket) => (supportAgeDays(ticket) ?? 0) > 30),
    entries = dimensionalRows.filter((ticket) =>
      supportEventInRange(ticket.created, range),
    ),
    throughput = dimensionalRows.filter(
      (ticket) =>
        ticket.category === "Concluído" &&
        supportEventInRange(ticket.updated, range),
    ),
    previousEntries = dimensionalRows.filter((ticket) =>
      supportEventInRange(ticket.created, previous),
    ),
    previousThroughput = dimensionalRows.filter(
      (ticket) =>
        ticket.category === "Concluído" &&
        supportEventInRange(ticket.updated, previous),
    ),
    durations = throughput.map(supportDurationDays).filter(Number.isFinite),
    previousDurations = previousThroughput
      .map(supportDurationDays)
      .filter(Number.isFinite);
  return {
    range,
    previous,
    active,
    wip,
    critical,
    entries,
    throughput,
    previousEntries,
    previousThroughput,
    durations,
    previousDurations,
    p50: supportPercentile(durations, 0.5),
    p85: supportPercentile(durations, 0.85),
    p95: supportPercentile(durations, 0.95),
    previousP50: supportPercentile(previousDurations, 0.5),
    previousP85: supportPercentile(previousDurations, 0.85),
  };
}
function operationKpiCard(
  label,
  value,
  help,
  {
    kind = "",
    badgeLabel = "",
    comparison = null,
    provisional = false,
    unavailable = false,
  } = {},
) {
  return `<article class="operation-kpi ${kind} ${unavailable ? "unavailable" : ""}"><div class="operation-kpi-head"><span>${safeText(label)}</span>${badgeLabel ? `<span class="metric-status ${unavailable ? "unavailable" : provisional ? "provisional" : "available"}">${safeText(badgeLabel)}</span>` : ""}</div><strong>${safeText(value)}</strong><p>${safeText(help)}</p>${comparison ? `<span class="operation-comparison ${comparison.kind}">${safeText(comparison.label)}</span>` : ""}</article>`;
}
function operationKpis(snapshot) {
  const flow = snapshot.entries.length
      ? snapshot.throughput.length / snapshot.entries.length
      : null,
    p50Comparison = supportDelta(snapshot.p50, snapshot.previousP50, {
      inverse: true,
    });
  return `<section class="operation-kpis" aria-label="Indicadores gerenciais">${operationKpiCard("Backlog ativo", snapshot.active.length, "Itens ainda não concluídos", { kind: snapshot.active.length ? "warning" : "success", badgeLabel: "Atual" })}${operationKpiCard("WIP", snapshot.wip.length, "Itens efetivamente em atendimento", { kind: snapshot.wip.length ? "aqua" : "success", badgeLabel: "Atual" })}${operationKpiCard("Aging crítico", snapshot.critical.length, "Backlog ativo acima de 30 dias", { kind: snapshot.critical.length ? "danger" : "success", badgeLabel: "Regra > 30d" })}${operationKpiCard("Throughput", snapshot.throughput.length, "Concluídos no período selecionado", { kind: "success", badgeLabel: "Disponível", comparison: supportDelta(snapshot.throughput.length, snapshot.previousThroughput.length) })}${operationKpiCard("Tempo de atendimento", snapshot.p50 === null ? "Indisponível" : `P50 ${supportFormatDays(snapshot.p50)}`, snapshot.p85 === null ? "Sem amostra concluída no período" : `P85 ${supportFormatDays(snapshot.p85)}`, { kind: "", badgeLabel: "Provisório", comparison: p50Comparison, provisional: true, unavailable: snapshot.p50 === null })}${operationKpiCard("Entrada × saída", flow === null ? "Indisponível" : `${snapshot.entries.length} × ${snapshot.throughput.length}`, flow === null ? "Sem entradas no período" : `${Math.round(flow * 100)}% de cobertura da demanda`, { kind: flow !== null && flow >= 1 ? "success" : "warning", badgeLabel: "Disponível", comparison: supportDelta(snapshot.entries.length, snapshot.previousEntries.length, { inverse: true }) })}</section>`;
}
function operationHealth(snapshot, rows) {
  const flowHealthy =
      snapshot.entries.length === 0 ||
      snapshot.throughput.length >= snapshot.entries.length,
    criticalHealthy = snapshot.critical.length === 0,
    assignedCoverage = rows.length
      ? Math.round(
          (rows.filter(
            (ticket) => ticket.assignee && ticket.assignee !== "Não atribuído",
          ).length /
            rows.length) *
            100,
        )
      : null,
    automationCoverage = rows.length
      ? Math.round(
          (rows.filter((ticket) => ticket.automationCode).length /
            rows.length) *
            100,
        )
      : null,
    overall =
      flowHealthy && criticalHealthy
        ? "Saudável"
        : snapshot.critical.length > 0 &&
            snapshot.throughput.length < snapshot.entries.length
          ? "Crítica"
          : "Atenção";
  return `<section class="operation-section"><div class="operation-section-head"><div><div class="kicker">SAÚDE DA SUSTENTAÇÃO</div><h2>Condição atual da operação</h2></div><span class="operation-health-pill ${normalizeFieldName(overall)}">${overall}</span></div><div class="operation-health-grid"><article><span>Fluxo</span><strong>${flowHealthy ? "Equilibrado" : "Pressionado"}</strong><p>${snapshot.entries.length} entradas e ${snapshot.throughput.length} saídas no período.</p></article><article><span>Aging</span><strong>${criticalHealthy ? "Controlado" : "Requer ação"}</strong><p>${snapshot.critical.length} item(ns) ativo(s) acima de 30 dias.</p></article><article><span>Atribuição</span><strong>${assignedCoverage === null ? "Indisponível" : `${assignedCoverage}%`}</strong><p>Cobertura de responsável no recorte filtrado.</p></article><article><span>Rastreabilidade</span><strong>${automationCoverage === null ? "Indisponível" : `${automationCoverage}%`}</strong><p>Itens com código de automação reconhecido.</p></article><article class="unavailable"><span>SLA formal</span><strong>Indisponível</strong><p>A fonte atual não fornece meta ou relógio de SLA confiável.</p></article></div></section>`;
}
function operationReading(snapshot, rows) {
  const automationCoverage = rows.length
      ? Math.round(
          (rows.filter((ticket) => ticket.automationCode).length /
            rows.length) *
            100,
        )
      : 0,
    items = [];
  if (snapshot.entries.length > snapshot.throughput.length)
    items.push(
      `A demanda superou a entrega em ${snapshot.entries.length - snapshot.throughput.length} item(ns) no período.`,
    );
  else if (snapshot.throughput.length > snapshot.entries.length)
    items.push(
      `A entrega superou a demanda em ${snapshot.throughput.length - snapshot.entries.length} item(ns), indicando redução potencial da carteira.`,
    );
  else items.push("Entradas e saídas ficaram equilibradas no período.");
  items.push(
    snapshot.critical.length
      ? `${snapshot.critical.length} item(ns) ativo(s) ultrapassaram o limite objetivo de 30 dias.`
      : "Não há item ativo acima do limite objetivo de 30 dias.",
  );
  if (snapshot.p85 !== null)
    items.push(
      `85% dos itens concluídos no período foram atendidos em até ${supportFormatDays(snapshot.p85)}; leitura provisória baseada em criação e último update.`,
    );
  else
    items.push(
      "Não há amostra suficiente no período para calcular o tempo de atendimento.",
    );
  if (automationCoverage < 80)
    items.push(
      `A classificação por automação cobre ${automationCoverage}% do recorte; o Pareto deve ser interpretado com essa limitação.`,
    );
  return `<section class="operation-reading"><div class="operation-reading-icon">${I("info")}</div><div><div class="kicker">LEITURA DA OPERAÇÃO</div><h2>Resumo automático por regras objetivas</h2><ul>${items.map((item) => `<li>${safeText(item)}</li>`).join("")}</ul></div></section>`;
}
function operationTrend(dimensionalRows) {
  const reference = supportReferenceTime(dimensionalRows),
    months = [];
  for (let offset = 5; offset >= 0; offset--) {
    const date = new Date(reference),
      start = new Date(
        date.getFullYear(),
        date.getMonth() - offset,
        1,
      ).getTime(),
      end =
        new Date(
          date.getFullYear(),
          date.getMonth() - offset + 1,
          1,
        ).getTime() - 1,
      label = new Date(start).toLocaleDateString("pt-BR", {
        month: "short",
        year: "2-digit",
      }),
      demand = dimensionalRows.filter((ticket) => {
        const time = supportTimestamp(ticket.created);
        return time !== null && time >= start && time <= end;
      }).length,
      delivery = dimensionalRows.filter(
        (ticket) =>
          ticket.category === "Concluído" &&
          (() => {
            const time = supportTimestamp(ticket.updated);
            return time !== null && time >= start && time <= end;
          })(),
      ).length,
      backlog = dimensionalRows.filter((ticket) => {
        const created = supportTimestamp(ticket.created),
          closed =
            ticket.category === "Concluído"
              ? supportTimestamp(ticket.updated)
              : null;
        return (
          created !== null &&
          created <= end &&
          (closed === null || closed > end)
        );
      }).length;
    months.push({ label, demand, delivery, backlog });
  }
  const max = Math.max(
    1,
    ...months.flatMap((item) => [item.demand, item.delivery, item.backlog]),
  );
  return `<section class="operation-section operation-trend"><div class="operation-section-head"><div><div class="kicker">TENDÊNCIA</div><h2>Demanda × Entrega × Backlog</h2></div><span class="metric-status provisional">Backlog reconstruído</span></div><div class="operation-chart-legend"><span class="demand">Demanda</span><span class="delivery">Entrega</span><span class="backlog">Backlog estimado</span></div><div class="operation-trend-chart">${months.map((item) => `<div class="operation-month"><div class="operation-month-bars"><i class="demand" style="height:${Math.max(3, (item.demand / max) * 100)}%" title="Demanda: ${item.demand}"></i><i class="delivery" style="height:${Math.max(3, (item.delivery / max) * 100)}%" title="Entrega: ${item.delivery}"></i><i class="backlog" style="height:${Math.max(3, (item.backlog / max) * 100)}%" title="Backlog estimado: ${item.backlog}"></i></div><strong>${safeText(item.label)}</strong><small>${item.demand}/${item.delivery}/${item.backlog}</small></div>`).join("")}</div><p class="operation-method-note">Backlog histórico é uma reconstrução provisória por data de criação e último update; a fonte não fornece snapshots retroativos nem changelog de transição.</p></section>`;
}
function operationAging(snapshot) {
  const buckets = [
      ["0–5 dias", 0, 5],
      ["6–15 dias", 6, 15],
      ["16–30 dias", 16, 30],
      ["31+ dias", 31, Infinity],
    ].map(([label, min, max]) => {
      const count = snapshot.active.filter((ticket) => {
        const age = supportAgeDays(ticket);
        return age !== null && age >= min && age <= max;
      }).length;
      return { label, count };
    }),
    max = Math.max(1, ...buckets.map((item) => item.count));
  return `<section class="operation-section"><div class="operation-section-head"><div><div class="kicker">AGING DA CARTEIRA</div><h2>Distribuição do backlog ativo</h2></div><span class="badge">${snapshot.active.length} ativos</span></div><div class="operation-aging">${buckets.map((item) => `<article><div><strong>${safeText(item.label)}</strong><span>${item.count}</span></div><i><b style="width:${(item.count / max) * 100}%"></b></i></article>`).join("")}</div></section>`;
}
function operationPareto(rows, key, title, subtitle) {
  const counts = new Map();
  for (const ticket of rows) {
    const value =
      key === "automation"
        ? ticket.automationCode || "Não classificada"
        : ticket.type || "Não informado";
    counts.set(value, (counts.get(value) || 0) + 1);
  }
  const entries = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 7),
    total = rows.length,
    max = Math.max(1, ...entries.map(([, count]) => count));
  return `<section class="operation-section"><div class="operation-section-head"><div><div class="kicker">CONCENTRAÇÃO / PARETO</div><h2>${safeText(title)}</h2><p>${safeText(subtitle)}</p></div></div><div class="operation-pareto">${entries.length ? entries.map(([label, count]) => `<div><span><strong>${safeText(label)}</strong><em>${count} · ${total ? Math.round((count / total) * 100) : 0}%</em></span><i><b style="width:${(count / max) * 100}%"></b></i></div>`).join("") : '<div class="indicator-empty">Sem dados no recorte.</div>'}</div></section>`;
}
function operationPredictability(snapshot) {
  const enough = snapshot.durations.length >= 10;
  return `<section class="operation-section"><div class="operation-section-head"><div><div class="kicker">PREVISIBILIDADE</div><h2>Faixas de tempo de atendimento</h2></div><span class="metric-status provisional">Proxy por último update</span></div><div class="operation-predictability">${[
    ["P50", snapshot.p50, "Metade dos itens"],
    ["P85", snapshot.p85, "Faixa gerencial"],
    ["P95", snapshot.p95, "Cauda da distribuição"],
  ]
    .map(
      ([label, value, help]) =>
        `<article class="${value === null ? "unavailable" : ""}"><span>${label}</span><strong>${supportFormatDays(value)}</strong><p>${value === null ? "Sem amostra no período" : help}</p></article>`,
    )
    .join(
      "",
    )}</div><div class="operation-method-note ${enough ? "" : "warning"}">${enough ? `${snapshot.durations.length} itens concluídos compõem a amostra. Valores são provisórios porque “updated” substitui a data formal de resolução.` : "Amostra inferior a 10 itens: percentis devem ser tratados apenas como sinal e não como compromisso de prazo."}</div></section>`;
}
function operationSummaryCards(rows, snapshot) {
  const cards = [
    [
      "Incidentes",
      "incidente",
      "support-incidents",
      "Falhas e indisponibilidades",
    ],
    [
      "Requisições",
      "requisicao",
      "support-requests",
      "Solicitações operacionais",
    ],
  ];
  return `<div class="operation-summary-cards">${cards
    .map(([label, needle, route, description]) => {
      const group = rows.filter((ticket) =>
          normalizeFieldName(ticket.type).includes(needle),
        ),
        open = group.filter((ticket) => ticket.category !== "Concluído").length,
        delivered = snapshot.throughput.filter((ticket) =>
          normalizeFieldName(ticket.type).includes(needle),
        ).length;
      return `<article><div><span class="kicker">VISÃO ESPECIALIZADA</span><h3>${label}</h3><p>${description}</p></div><dl><div><dt>Total no recorte</dt><dd>${group.length}</dd></div><div><dt>Em aberto</dt><dd>${open}</dd></div><div><dt>Saídas no período</dt><dd>${delivered}</dd></div></dl><button class="btn" data-route="${route}">Abrir ${label} →</button></article>`;
    })
    .join("")}</div>`;
}
function operationAttention(snapshot, rows) {
  const items = [];
  for (const ticket of snapshot.critical.slice(0, 4))
    items.push({
      kind: "danger",
      title: `${ticket.key} com ${supportAgeDays(ticket)} dias`,
      text: ticket.summary,
      action: `<a data-ticket="${safeText(ticket.key)}" href="#" target="_blank" rel="noopener noreferrer">Abrir ticket simulado ${I("external")}</a>`,
    });
  const unassigned = snapshot.active.filter(
    (ticket) => !ticket.assignee || ticket.assignee === "Não atribuído",
  ).length;
  if (unassigned)
    items.push({
      kind: "warning",
      title: `${unassigned} item(ns) sem responsável`,
      text: "Defina ownership para reduzir risco de permanência na fila.",
      action:
        '<button data-action="filter-support-unassigned">Filtrar itens</button>',
    });
  const unclassified = rows.filter((ticket) => !ticket.automationCode).length;
  if (unclassified)
    items.push({
      kind: "info",
      title: `${unclassified} item(ns) sem automação relacionada`,
      text: "A concentração por automação está parcialmente limitada.",
      action: "",
    });
  if (snapshot.entries.length > snapshot.throughput.length)
    items.push({
      kind: "warning",
      title: "Entrada acima da saída",
      text: `Diferença de ${snapshot.entries.length - snapshot.throughput.length} item(ns) no período.`,
      action: "",
    });
  return `<section class="operation-section"><div class="operation-section-head"><div><div class="kicker">PONTOS DE ATENÇÃO</div><h2>Ações sugeridas</h2></div><span class="badge ${items.length ? "warning" : "success"}">${items.length}</span></div><div class="operation-attention">${items.length ? items.map((item) => `<article class="${item.kind}"><span class="operation-attention-dot"></span><div><strong>${safeText(item.title)}</strong><p>${safeText(item.text)}</p>${item.action ? `<div class="operation-attention-action">${item.action}</div>` : ""}</div></article>`).join("") : '<div class="callout"><strong>Sem alerta objetivo no recorte atual.</strong><div>Fluxo, aging e atribuição não geraram pontos críticos pelas regras configuradas.</div></div>'}</div></section>`;
}
function supportOperationPage() {
  const rows = getFilteredSupportTickets("operation"),
    dimensionalRows = getSupportDimensionRows("operation"),
    snapshot = operationMetricSnapshot(dimensionalRows),
    periodLabel = snapshot.range.days
      ? `Últimos ${snapshot.range.days} dias`
      : "Todo o histórico";
  return (
    pageHead(
      "SUSTENTAÇÃO",
      "Operação",
      "Cockpit gerencial para stakeholders: saúde, fluxo, aging, previsibilidade e concentração da Sustentação.",
      supportActions("operation"),
    ) +
    `${state.supportRefresh.message ? `<div class="vm-refresh-state ${state.supportRefresh.kind}" role="status" aria-live="polite">${safeText(state.supportRefresh.message)}</div>` : ""}<div class="support-source-note">${supportSourceBadge()}<span>${safeText(state.supportSourceStatus.message)} · ${safeText(periodLabel)} · ${rows.length} registros no recorte operacional.</span></div>${supportFilters("operation")}${operationKpis(snapshot)}${operationHealth(snapshot, rows)}${operationReading(snapshot, rows)}<div class="operation-two-column">${operationTrend(dimensionalRows)}${operationAging(snapshot)}</div><div class="operation-two-column">${operationPareto(rows, "automation", "Por automação", "Concentração dos itens filtrados por código relacionado.")}${operationPareto(rows, "type", "Por natureza", "Distribuição por Incidente, Requisição, Sustentação, Criação e GMUD.")}</div>${operationPredictability(snapshot)}${operationSummaryCards(rows, snapshot)}${operationAttention(snapshot, rows)}<section class="operation-metric-notes"><div class="kicker">QUALIDADE E DISPONIBILIDADE DAS MÉTRICAS</div><div><span class="metric-status available">Disponível</span><p>Backlog atual, WIP, entradas, saídas, aging e distribuições usam campos presentes no dataset.</p></div><div><span class="metric-status provisional">Provisório</span><p>Throughput, percentis e backlog histórico usam o último update como proxy de conclusão.</p></div><div><span class="metric-status unavailable">Indisponível</span><p>SLA formal, reabertura, recorrência e tempo por transição exigem histórico/changelog não fornecido.</p></div></section>`
  );
}
function supportSpecializedPage(kind) {
  const titles = {
      incidents: [
        "Incidentes",
        "Falhas e indisponibilidades que exigem acompanhamento operacional.",
      ],
      requests: [
        "Requisições",
        "Solicitações e demandas operacionais relacionadas a Processos & Automação.",
      ],
    },
    [title, subtitle] = titles[kind],
    rows = getFilteredSupportTickets(kind),
    metrics = supportMetrics(rows),
    view = state.supportView;
  return (
    pageHead("SUSTENTAÇÃO", title, subtitle, supportActions(kind)) +
    `${state.supportRefresh.message ? `<div class="vm-refresh-state ${state.supportRefresh.kind}" role="status" aria-live="polite">${safeText(state.supportRefresh.message)}</div>` : ""}<div class="support-source-note">${supportSourceBadge()}<span>${safeText(state.supportSourceStatus.message)} · visão especializada preservada.</span></div>${supportFilters(kind)}<section class="indicator-kpis support-kpis" aria-label="Indicadores do conjunto visível">${metrics.map(([label, value, help, style]) => indicatorMetricCard(label, value, help, style)).join("")}</section><div class="support-viewbar"><span class="meta">${rows.length} registro${rows.length === 1 ? "" : "s"} visíveis</span><div class="view-toggle" aria-label="Modo de exibição"><button data-action="support-view" data-support-view="kanban" class="${view === "kanban" ? "active" : ""}" aria-label="Kanban">${I("grid")}</button><button data-action="support-view" data-support-view="list" class="${view === "list" ? "active" : ""}" aria-label="Lista">${I("list")}</button></div></div>${view === "kanban" ? supportKanban(rows) : supportList(rows)}`
  );
}
function supportPage(kind = "operation") {
  return kind === "operation"
    ? supportOperationPage()
    : supportSpecializedPage(kind);
}
function governancePage() {
  const rows = automations.map((automation) => ({
      automation,
      governance: governanceFor(automation),
    })),
    complete = rows.filter(
      (item) => item.governance.quality === "Completo",
    ).length,
    partial = rows.filter(
      (item) => item.governance.quality === "Parcial",
    ).length,
    review = rows.filter(
      (item) => item.governance.quality === "Necessita revisão",
    ).length,
    real = portfolioAutomationService.hasRealData;
  return (
    pageHead(
      "GESTÃO",
      "Governança",
      "Qualidade cadastral, responsáveis e ciclos de revisão do portfólio.",
      `<button class="btn" data-route="indicators">${I("grid")} Abrir Indicadores</button>`,
    ) +
    `<section class="indicator-kpis governance-kpis">${indicatorMetricCard("Automações", rows.length, "Conjunto atual")}${indicatorMetricCard("Completas", complete, "Governança completa", "success")}${indicatorMetricCard("Parciais", partial, "Pendências conhecidas", "warning")}${indicatorMetricCard("Revisão", review, "Necessitam atenção", "danger")}</section><section class="card section"><div class="section-head"><div><div class="kicker">CONTROLE CADASTRAL</div><h2>Portfólio governado</h2></div><span class="badge ${real ? "success" : "warning"}">${real ? "Fonte demonstrativa" : "Fallback demonstrativo"}</span></div><div class="table-wrap"><table><thead><tr><th>Automação</th><th>Qualidade</th><th>Última revisão</th><th>Próxima revisão</th><th>Responsável</th><th></th></tr></thead><tbody>${rows.map(({ automation, governance }) => `<tr><td><strong>${safeText(automationDisplayCode(automation))}</strong><div class="meta">${safeText(automationTitle(automation))}</div></td><td>${governance.quality ? qualityBadge(governance.quality) : '<span class="badge">Fonte atual</span>'}</td><td>${safeText(governance.lastReview || "—")}</td><td>${safeText(governance.nextReview || "—")}</td><td>${safeText(governance.reviewedBy || portfolioOwner(automation) || "—")}</td><td><button class="btn small" data-automation-ref="${safeText(automationDisplayCode(automation))}">Abrir</button></td></tr>`).join("")}</tbody></table></div></section>`
  );
}
function aboutPage(){return pageHead("PLATAFORMA","Sobre","ChapterProcess-Automation · demonstração pública.")+`<section class="card"><h2>Exploração interativa</h2><p>Ambiente estático, offline quanto a dados, sem autenticação ou conexão corporativa. Fluxos Mermaid originais em comportamento com conteúdo totalmente fictício.</p></section>`;}
const changes = [{v:"3.4.46-demo.1",date:"11/12/2026",title:"Edição pública de demonstração",items:["Conteúdo fictício e fontes locais","Fluxos Mermaid navegáveis e seguros"]}];
function changelogPage(){return pageHead("VERSÃO","Histórico da demonstração","Registro de alterações da edição pública.")+`<section class="card"><h2>v3.4.46-demo.1 · 11/12/2026</h2><p>Base visual e de navegação preservada; dados e conectores corporativos substituídos por exemplos locais.</p></section>`;}
function promptPage(){return pageHead("DEMONSTRAÇÃO","Sobre esta edição","A especificação corporativa original não integra a edição pública.")+`<section class="card"><h2>ChapterProcess-Automation</h2><p>Versão 3.4.46-demo.1. Dados, métricas, nomes, fluxos e relacionamentos são inteiramente fictícios.</p></section>`;}
function escapeHtml(s) {
  return String(s).replace(
    /[&<>]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c],
  );
}
function resolveResponsibleReference(reference) {
  const raw = String(reference ?? "").trim();
  if (!raw) return null;
  return (
    responsibleService.get(raw) ||
    responsibles.find(
      (item) =>
        normalizeFieldName(item.displayName) === normalizeFieldName(raw),
    ) ||
    null
  );
}
function resolveSystemReference(name) {
  const normalized = normalizeFieldName(String(name ?? "").trim());
  if (!normalized) return null;
  const matches = systemCatalog.filter(
    (item) => normalizeFieldName(item.name) === normalized,
  );
  return matches.length === 1 ? matches[0] : null;
}
function resolveSourceReference(id) {
  return sourceRegistryService.get(String(id ?? "").trim()) || null;
}
function resolveVirtualMachineReference(sourceId, id) {
  const source = String(sourceId ?? "").trim(),
    origin = String(id ?? "").trim(),
    matches = virtualMachines.filter(
      (item) => String(item.sourceId) === source && String(item.id) === origin,
    );
  return matches.length === 1 ? matches[0] : null;
}
function resolveTicketReference(key) {
  const normalized = String(key ?? "")
    .trim()
    .toUpperCase();
  if (!/^[A-Z][A-Z0-9_]*-\d+$/.test(normalized)) return null;
  return (
    supportTickets.find(
      (ticket) => String(ticket.key).trim().toUpperCase() === normalized,
    ) || null
  );
}
function openResponsible(reference) {
  const item = resolveResponsibleReference(reference);
  if (!item) {
    toast("Responsável não encontrado.");
    return false;
  }
  openDrawer("responsible", item.id);
  return true;
}
function openApplication(reference) {
  const application = resolveApplicationReference(reference);
  if (!application) {
    toast("Aplicação não encontrada.");
    return false;
  }
  openDrawer("application", application.id);
  return true;
}

function openSystem(name) {
  const item = resolveSystemReference(name);
  if (!item) {
    toast("Sistema não encontrado.");
    return false;
  }
  openDrawer("system", item.name);
  return true;
}
function openSource(id) {
  const source = resolveSourceReference(id);
  if (!source) {
    toast("Fonte de dados não encontrada.");
    return false;
  }
  openDrawer("source", source.id);
  return true;
}
function openVirtualMachine(sourceId, id) {
  const vm = resolveVirtualMachineReference(sourceId, id);
  if (!vm) {
    toast("Máquina virtual não encontrada.");
    return false;
  }
  openDrawer("vm", `${vm.sourceId}::${vm.id}`);
  return true;
}
function openTicket(key){const t=resolveTicketReference(key);if(!t)return false;openDrawer("demo-ticket",t.key);return true;}
function routeView() {
  switch (state.route) {
    case "automations":
      return automationsPage();
    case "agents":
      return agentsPage();
    case "automation":
      return detailPage();
    case "processes":
      return processPage();
    case "value-system":
      return valueSystemPage();
    case "monitoring":
      return monitoringPage();
    case "indicators":
      return indicatorsPage();
    case "governance":
      return governancePage();
    case "support-operation":
      return supportPage("operation");
    case "support-incidents":
      return supportPage("incidents");
    case "support-requests":
      return supportPage("requests");
    case "knowledge":
      return knowledgeTab(false);
    case "documents":
      return documentsPage();
    case "applications":
      return applicationsPage();
    case "systems":
      return applicationsPage();
    case "people":
      return peoplePage();
    case "vms":
      return virtualMachinesPage();
    case "registers":
      return registersPage();
    case "sources":
      return sourcesPage();
    case "about":
      return aboutPage();
    case "changelog":
      return changelogPage();
    case "prompt":
      return promptPage();
    default:
      return home();
  }
}
function validPortalRoutes() {
  return new Set([
    "home",
    "automations",
    "agents",
    "automation",
    "processes",
    "value-system",
    "people",
    "vms",
    "systems",
    "applications",
    "sources",
    "support-operation",
    "support-incidents",
    "support-requests",
    "monitoring",
    "indicators",
    "governance",
    "knowledge",
    "documents",
    "registers",
    "about",
    "changelog",
    "prompt",
  ]);
}
function disableInvalidNavigation(element, message) {
  element.setAttribute("aria-disabled", "true");
  element.title = message;
  if ("disabled" in element) element.disabled = true;
  return 1;
}
function auditRenderedNavigation() {
  let repaired = 0;
  document
    .querySelectorAll("[data-automation-ref],[data-auto]")
    .forEach((element) => {
      const reference = element.dataset.automationRef ?? element.dataset.auto;
      if (!resolveAutomationReference(reference))
        repaired += disableInvalidNavigation(
          element,
          "Automação não localizada no catálogo atual",
        );
    });
  document.querySelectorAll("[data-route]").forEach((element) => {
    if (!validPortalRoutes().has(element.dataset.route))
      repaired += disableInvalidNavigation(element, "Página não disponível");
  });
  document.querySelectorAll("[data-process-name]").forEach((element) => {
    if (!resolveProcessReference(element.dataset.processName))
      repaired += disableInvalidNavigation(element, "Processo não localizado");
  });
  document.querySelectorAll("[data-responsible-id]").forEach((element) => {
    if (!resolveResponsibleReference(element.dataset.responsibleId))
      repaired += disableInvalidNavigation(
        element,
        "Responsável não localizado",
      );
  });
  document.querySelectorAll("[data-application-id]").forEach((element) => {
    if (!resolveApplicationReference(element.dataset.applicationId))
      repaired += disableInvalidNavigation(element, "Aplicação não localizada");
  });
  document.querySelectorAll("[data-system-name]").forEach((element) => {
    if (!resolveSystemReference(element.dataset.systemName))
      repaired += disableInvalidNavigation(element, "Sistema não localizado");
  });
  document.querySelectorAll("[data-source-id]").forEach((element) => {
    if (!resolveSourceReference(element.dataset.sourceId))
      repaired += disableInvalidNavigation(element, "Fonte não localizada");
  });
  document.querySelectorAll("[data-vm-id]").forEach((element) => {
    if (
      !resolveVirtualMachineReference(
        element.dataset.vmSource,
        element.dataset.vmId,
      )
    )
      repaired += disableInvalidNavigation(
        element,
        "Máquina virtual não localizada",
      );
  });
  document.querySelectorAll("[data-ticket]").forEach((element) => {
    if (!resolveTicketReference(element.dataset.ticket))
      repaired += disableInvalidNavigation(element, "Ticket não localizado");
  });
  window.__portalNavigationAudit = {
    checkedAt: new Date().toISOString(),
    repaired,
  };
}
function render(focus = false) {
  document.documentElement.classList.toggle(
    "sidebar-collapsed",
    state.sidebarCollapsed,
  );
  document.getElementById("sidebar").innerHTML = sidebar();
  document.getElementById("view").innerHTML = `<div class="demo-disclaimer" role="note"><strong>DEMONSTRAÇÃO PÚBLICA</strong> · Todo o conteúdo é fictício. Nenhuma integração corporativa ou execução real está disponível.</div>` + routeView();
  bindInputs();
  auditRenderedNavigation();
  renderMermaidDiagrams();
  document
    .getElementById("menuBtn")
    .setAttribute(
      "aria-label",
      state.sidebarCollapsed ? "Expandir menu" : "Recolher menu",
    );
  updateGlobalRefreshControl();
  if (focus) document.getElementById("main").focus();
}
function updateGlobalRefreshControl() {
  const button = document.getElementById("globalRefreshBtn");
  if (!button) return;
  const loading = Boolean(state.globalRefreshLoading),
    kind = state.globalRefresh?.kind || "idle",
    message = state.globalRefresh?.message || "Atualizar todas as fontes";
  button.disabled = loading;
  button.innerHTML = I("history");
  button.classList.toggle("is-loading", loading);
  button.classList.toggle("is-success", !loading && kind === "success");
  button.classList.toggle("is-warning", !loading && kind === "warning");
  button.setAttribute(
    "aria-label",
    loading
      ? "Atualizando todas as fontes de dados"
      : "Recarregar dados fictícios locais",
  );
  button.setAttribute("title", message);
}
function navigateTo(route, options = {}) {
  if (!validPortalRoutes().has(route)) {
    toast("Destino não disponível.");
    return false;
  }
  state.route = route;
  state.tab = route === "automation" ? state.tab : "overview";
  closeAll();
  render(options.focus !== false);
  window.scrollTo({
    top: 0,
    behavior: options.smooth === false ? "auto" : "smooth",
  });
  return true;
}
function navigate(route) {
  return navigateTo(route);
}
function openAutomation(reference) {
  const automation = resolveAutomationReference(reference);
  if (!automation) {
    toast("Código de automação não encontrado no catálogo carregado.");
    return false;
  }
  const resolvedKey = automationKey(automation),
    recent = Array.isArray(state.recent) ? state.recent : [];
  if (state.route !== "automation") state.automationOrigin = state.route;
  state.automation = resolvedKey;
  state.route = "automation";
  state.tab = "overview";
  state.recent = [
    resolvedKey,
    ...recent.filter((item) => String(item) !== resolvedKey),
  ].slice(0, 5);
  safeStorageSet("chapter-demo-recent", JSON.stringify(state.recent));
  closeAll();
  render(true);
  window.scrollTo({ top: 0, behavior: "smooth" });
  return true;
}
function returnFromAutomation() {
  const route = validPortalRoutes().has(state.automationOrigin)
    ? state.automationOrigin
    : "automations";
  state.automationOrigin = null;
  return navigateTo(route);
}
function portfolioExportRows(records, peopleText) {
  return records.map((a) => [
    automationDisplayCode(a),
    a.nomeDev ?? a.name,
    a.automacao ?? a.name,
    a.processo ?? a.process,
    a.descricao ?? a.desc,
    a.area,
    automationSolutionsText(a, "; "),
    a.status,
    a.etapa,
    a.progresso,
    a.complexidade,
    a.frequencia,
    a.acessoNecessario,
    automationApplicationNames(a).join("; "),
    a.tipoAutomacao ?? a.tech,
    a.empresa ?? a.product,
    a.qtdBots,
    a.tempoExecucao,
    a.volumeTransacoes,
    a.duracaoTarefa,
    a.versaoAtual ?? a.version,
    a.dataCriacaoAutomacao,
    a.dataImplantacao,
    peopleText(a.responsaveisFuncionais),
    peopleText(a.coordenadores),
    peopleText(a.gerente),
    peopleText(a.equipeTecnica),
    peopleText(a.arquiteto),
    a.scoreUrl,
    a.linkDadosDemonstrativos,
    a.linkRelacionado,
    a.arquivoReferenciaDemo,
    a.criadoEm,
    a.modificadoEm ?? a.review,
    a.fluxoMermaid,
    automationVmReferences(a)
      .map((reference) => reference.name)
      .join("; "),
  ]);
}
function exportCsv(type) {
  const peopleText = (value) =>
      (Array.isArray(value) ? value : [])
        .map((person) => [person.name, person.email].filter(Boolean).join(" <"))
        .join("; "),
    definitions = {
      automations: {
        file: "automacoes.csv",
        headers: [
          "Código",
          "Nome de desenvolvimento",
          "Automação",
          "Processo",
          "Descrição",
          "Área",
          "Solução",
          "Status",
          "Etapa",
          "Progresso",
          "Complexidade",
          "Frequência",
          "Acesso necessário",
          "Aplicações utilizadas",
          "Tipo de automação",
          "Empresa",
          "Quantidade de bots",
          "Tempo de execução",
          "Volume de transações",
          "Duração da tarefa",
          "Versão atual",
          "Data de criação",
          "Data de implantação",
          "Responsáveis funcionais",
          "Coordenadores",
          "Gerente",
          "Equipe técnica",
          "Arquiteto",
          "Score URL",
          "Dados Portal Aurora URL",
          "Link relacionado",
          "biblioteca fictícia Item URL",
          "Criado em",
          "Modificado em",
          "Fluxo Mermaid",
          "VMs",
        ],
        rows: portfolioExportRows(getFilteredAutomations(), peopleText),
      },
      processes: {
        file: "processos.csv",
        headers: [
          "Macro Processo",
          "Processo",
          "Subprocesso",
          "Soluções",
          "Coordenadores",
          "Gerentes",
          "Áreas",
          "Quantidade de automações",
          "Automações relacionadas",
          "Última modificação",
        ],
        rows: getFilteredProcesses().map((item) => [
          item.hierarchy.macroProcesses.join("; "),
          item.name,
          item.hierarchy.subprocesses.join("; "),
          item.solutions.join("; "),
          item.coordinatorNames.join("; "),
          item.managerNames.join("; "),
          item.areas.join("; "),
          item.automations.length,
          item.automations.map(automationDisplayCode).join("; "),
          item.modifiedAt,
        ]),
      },
      "value-system": {
        file: "sistema_de_valor.csv",
        headers: [
          "ID",
          "ID Macroprocesso",
          "Macroprocesso",
          "Líder do Macroprocesso",
          "ID Processo",
          "Processo",
          "Líder do Processo",
          "ID Subprocesso",
          "Subprocesso",
          "Líder do Subprocesso",
          "Última atualização",
          "Link",
        ],
        rows: processSourceRows.map((row) => [
          valueSystemField(row, "id"),
          valueSystemField(row, "macroId"),
          valueSystemField(row, "macro"),
          valueSystemField(row, "macroLeader"),
          valueSystemField(row, "processId"),
          valueSystemField(row, "process"),
          valueSystemField(row, "processLeader"),
          valueSystemField(row, "subprocessId"),
          valueSystemField(row, "subprocess"),
          valueSystemField(row, "subprocessLeader"),
          valueSystemField(row, "updatedAt"),
          valueSystemField(row, "link"),
        ]),
      },
      productivity: {
        file: "produtividade.csv",
        headers: ["DATA", "MES", "AT", "FONTE", "SEGUNDOS", "PROCESSADO", "NAOPROCESSADO", "PROCESSANDO", "FILA", "TOTAL", "FINALIZADOS", "TAXA_PROCESSAMENTO", "TAXA_EXCECAO"],
        rows: monitoringFilteredRows().map((row) => [
          row.data,
          row.mes,
          row.at,
          row.fonte,
          row.segundos,
          row.processado,
          row.naoProcessado,
          row.processando,
          row.fila,
          row.total,
          row.finalizados,
          row.taxaProcessamento,
          row.taxaExcecao,
        ]),
      },
      applications: {
        file: "aplicacoes.csv",
        headers: [
          "ID da Aplicação",
          "Nome",
          "Descrição",
          "Status",
          "Líder de TI",
          "Líder de Negócio",
          "Macroprocesso",
          "Processo de Negócio",
          "Tipo de Aplicação",
          "Tipo de Implantação",
          "Fabricante",
          "Provedor de Suporte",
          "Automações relacionadas",
        ],
        rows: getFilteredApplications().map((application) => [
          application.IdAplicacao,
          application.Nome,
          application.Descricao,
          application.Status,
          applicationValuesText(application, "LiderTI", "; "),
          applicationValuesText(application, "LiderNegocio", "; "),
          applicationValuesText(application, "Macroprocesso", "; "),
          applicationValuesText(application, "ProcessoNegocio", "; "),
          application.TipoAplicacao,
          application.TipoImplantacao,
          application.Fabricante,
          applicationValuesText(application, "ProvedorSuporte", "; "),
          automationsForApplication(application)
            .map(automationDisplayCode)
            .join("; "),
        ]),
      },
      systems: {
        file: "sistemas.csv",
        headers: [
          "Sistema",
          "Tipo",
          "Owner",
          "Criticidade",
          "Automações relacionadas",
        ],
        rows: systemCatalog.map((item) => [
          item.name,
          item.type,
          item.owner,
          item.criticality,
          item.automations.map(automationDisplayCode).join("; "),
        ]),
      },
      people: {
        file: "responsaveis.csv",
        headers: [
          "Nome",
          "E-mail corporativo",
          "Papel / Tipo de responsabilidade",
          "Área / Departamento",
          "Soluções",
          "Processos relacionados",
          "Quantidade de automações",
          "Automações relacionadas",
          "Origem",
        ],
        rows: getFilteredResponsibles().map((item) => [
          item.displayName,
          item.email,
          item.filterRoles.join("; "),
          item.departments.join("; "),
          item.solutions.join("; "),
          item.processes.join("; "),
          item.automations.length,
          item.automations
            .map((automation) => `${automation.code} · ${automation.name}`)
            .join("; "),
          item.source,
        ]),
      },
      vms: {
        file: "maquinas_virtuais.csv",
        headers: [
          "Nome VM",
          "Usuário / Perfil",
          "Situação",
          "OS",
          "IP",
          "Ambiente",
        ],
        rows: getFilteredVirtualMachines().map((vm) => [
          vm.name,
          vm.userProfile,
          vm.status,
          vm.os,
          vm.ip,
          vm.environment,
        ]),
      },
      "support-operation": {
        file: "sustentacao_operacao.csv",
        headers: [
          "Ticket",
          "Projeto",
          "Tipo",
          "Resumo",
          "Status",
          "Prioridade",
          "Resolução",
          "Responsável",
          "Solicitante",
          "Categoria",
          "Subcategoria 1",
          "Subcategoria 2",
          "Subcategoria 3",
          "Labels",
          "Criado em",
          "Atualizado em",
          "Automação relacionada",
        ],
        rows: getFilteredSupportTickets("operation").map((ticket) => [
          ticket.key,
          ticket.project,
          ticket.type,
          ticket.summary,
          ticket.status,
          ticket.priority,
          ticket.resolution,
          ticket.assignee,
          ticket.requester,
          ticket.serviceCategory,
          ticket.subcategory1,
          ticket.subcategory2,
          ticket.subcategory3,
          ticket.labels.join("; "),
          ticket.created,
          ticket.updated,
          ticket.automationCode,
        ]),
      },
      "support-incidents": {
        file: "sustentacao_incidentes.csv",
        headers: [
          "Ticket",
          "Projeto",
          "Tipo",
          "Resumo",
          "Status",
          "Prioridade",
          "Resolução",
          "Responsável",
          "Solicitante",
          "Categoria",
          "Subcategoria 1",
          "Subcategoria 2",
          "Subcategoria 3",
          "Labels",
          "Criado em",
          "Atualizado em",
          "Automação relacionada",
        ],
        rows: getFilteredSupportTickets("incidents").map((ticket) => [
          ticket.key,
          ticket.project,
          ticket.type,
          ticket.summary,
          ticket.status,
          ticket.priority,
          ticket.resolution,
          ticket.assignee,
          ticket.requester,
          ticket.serviceCategory,
          ticket.subcategory1,
          ticket.subcategory2,
          ticket.subcategory3,
          ticket.labels.join("; "),
          ticket.created,
          ticket.updated,
          ticket.automationCode,
        ]),
      },
      "support-requests": {
        file: "sustentacao_requisicoes.csv",
        headers: [
          "Ticket",
          "Projeto",
          "Tipo",
          "Resumo",
          "Status",
          "Prioridade",
          "Resolução",
          "Responsável",
          "Solicitante",
          "Categoria",
          "Subcategoria 1",
          "Subcategoria 2",
          "Subcategoria 3",
          "Labels",
          "Criado em",
          "Atualizado em",
          "Automação relacionada",
        ],
        rows: getFilteredSupportTickets("requests").map((ticket) => [
          ticket.key,
          ticket.project,
          ticket.type,
          ticket.summary,
          ticket.status,
          ticket.priority,
          ticket.resolution,
          ticket.assignee,
          ticket.requester,
          ticket.serviceCategory,
          ticket.subcategory1,
          ticket.subcategory2,
          ticket.subcategory3,
          ticket.labels.join("; "),
          ticket.created,
          ticket.updated,
          ticket.automationCode,
        ]),
      },
    };
  definitions.agents = {
    file: "agentes.csv",
    headers: definitions.automations.headers,
    rows: portfolioExportRows(getFilteredAgents(), peopleText),
  };
  const d = definitions[type];
  if (!d) return;
  const quote = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`,
    csv =
      "\uFEFF" +
      [d.headers, ...d.rows]
        .map((row) => row.map(quote).join(","))
        .join("\r\n"),
    blob = new Blob([csv], { type: "text/csv;charset=utf-8" }),
    url = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.href = url;
  a.download = d.file;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast(`${d.rows.length} registros exportados para ${d.file}.`);
}
function bindInputs() {
  const c = document.getElementById("catalogSearch");
  if (c)
    c.addEventListener("input", (e) => {
      state.catalogSearch = e.target.value;
      render();
      setTimeout(() => {
        const x = document.getElementById("catalogSearch");
        x?.focus();
        x?.setSelectionRange(x.value.length, x.value.length);
      }, 0);
    });
  document.querySelectorAll("[data-filter-option]").forEach((input) =>
    input.addEventListener("change", (event) => {
      const key = event.target.dataset.filterOption,
        value = event.target.value,
        current = catalogSelectedValues(key);
      state.filters[key] = event.target.checked
        ? [...current.filter((item) => String(item) !== String(value)), value]
        : current.filter((item) => String(item) !== String(value));
      state.activeCatalogFilter = key;
      render();
      setTimeout(
        () =>
          document
            .querySelector(`[data-multi-filter="${key}"] summary`)
            ?.focus(),
        0,
      );
    }),
  );
  document.querySelectorAll("[data-filter-search]").forEach((input) =>
    input.addEventListener("input", (event) => {
      const query = normalizeFieldName(event.target.value),
        panel = event.target.closest(".multi-filter-panel");
      panel
        ?.querySelectorAll("[data-filter-option-row]")
        .forEach(
          (row) =>
            (row.hidden =
              Boolean(query) &&
              !String(row.dataset.searchValue || "").includes(query)),
        );
    }),
  );
  document.querySelectorAll("[data-multi-filter]").forEach((details) =>
    details.addEventListener("toggle", () => {
      const key = details.dataset.multiFilter;
      if (details.open) state.activeCatalogFilter = key;
      else if (state.activeCatalogFilter === key)
        state.activeCatalogFilter = null;
    }),
  );
  const agentSearch = document.getElementById("agentSearch");
  if (agentSearch)
    agentSearch.addEventListener("input", (event) => {
      state.agentSearch = event.target.value;
      render();
      setTimeout(() => {
        const input = document.getElementById("agentSearch");
        input?.focus();
        input?.setSelectionRange(input.value.length, input.value.length);
      }, 0);
    });
  document.querySelectorAll("[data-agent-filter-option]").forEach((input) =>
    input.addEventListener("change", (event) => {
      const key = event.target.dataset.agentFilterOption,
        value = event.target.value,
        current = agentSelectedValues(key);
      state.agentFilters[key] = event.target.checked
        ? [...current.filter((item) => String(item) !== String(value)), value]
        : current.filter((item) => String(item) !== String(value));
      state.activeAgentFilter = key;
      render();
      setTimeout(
        () =>
          document
            .querySelector(`[data-agent-multi-filter="${key}"] summary`)
            ?.focus(),
        0,
      );
    }),
  );
  document.querySelectorAll("[data-agent-filter-search]").forEach((input) =>
    input.addEventListener("input", (event) => {
      const query = normalizeFieldName(event.target.value),
        panel = event.target.closest(".multi-filter-panel");
      panel
        ?.querySelectorAll("[data-agent-filter-option-row]")
        .forEach(
          (row) =>
            (row.hidden =
              Boolean(query) &&
              !String(row.dataset.searchValue || "").includes(query)),
        );
    }),
  );
  document
    .querySelectorAll("[data-agent-multi-filter]")
    .forEach((details) =>
      details.addEventListener("toggle", () => {
        const key = details.dataset.agentMultiFilter;
        if (details.open) state.activeAgentFilter = key;
        else if (state.activeAgentFilter === key)
          state.activeAgentFilter = null;
      }),
    );
  const valueSearch = document.getElementById("valueSystemSearch");
  if (valueSearch)
    valueSearch.addEventListener("input", (event) => {
      state.valueSystemSearch = event.target.value;
      render();
      setTimeout(() => {
        const input = document.getElementById("valueSystemSearch");
        input?.focus();
        input?.setSelectionRange(input.value.length, input.value.length);
      }, 0);
    });
  document.querySelectorAll("[data-value-filter]").forEach((element) =>
    element.addEventListener("change", (event) => {
      state.valueSystemFilters[event.target.dataset.valueFilter] =
        event.target.value;
      render();
    }),
  );
  const processSearch = document.getElementById("processSearch");
  if (processSearch)
    processSearch.addEventListener("input", (event) => {
      state.processSearch = event.target.value;
      render();
      setTimeout(() => {
        const input = document.getElementById("processSearch");
        input?.focus();
        input?.setSelectionRange(input.value.length, input.value.length);
      }, 0);
    });
  document.querySelectorAll("[data-process-filter-option]").forEach((input) =>
    input.addEventListener("change", (event) => {
      const key = event.target.dataset.processFilterOption,
        value = event.target.value,
        current = processSelectedValues(key);
      state.processFilters[key] = event.target.checked
        ? [...current.filter((item) => String(item) !== String(value)), value]
        : current.filter((item) => String(item) !== String(value));
      state.activeProcessFilter = key;
      render();
      setTimeout(
        () =>
          document
            .querySelector(`[data-process-multi-filter="${key}"] summary`)
            ?.focus(),
        0,
      );
    }),
  );
  document.querySelectorAll("[data-process-filter-search]").forEach((input) =>
    input.addEventListener("input", (event) => {
      const query = normalizeFieldName(event.target.value),
        panel = event.target.closest(".multi-filter-panel");
      panel
        ?.querySelectorAll("[data-process-filter-option-row]")
        .forEach(
          (row) =>
            (row.hidden =
              Boolean(query) &&
              !String(row.dataset.searchValue || "").includes(query)),
        );
    }),
  );
  document.querySelectorAll("[data-process-multi-filter]").forEach((details) =>
    details.addEventListener("toggle", () => {
      const key = details.dataset.processMultiFilter;
      if (details.open) state.activeProcessFilter = key;
      else if (state.activeProcessFilter === key)
        state.activeProcessFilter = null;
    }),
  );
  const responsibleSearch = document.getElementById("responsibleSearch");
  if (responsibleSearch)
    responsibleSearch.addEventListener("input", (event) => {
      state.responsibleSearch = event.target.value;
      render();
      setTimeout(() => {
        const input = document.getElementById("responsibleSearch");
        input?.focus();
        input?.setSelectionRange(input.value.length, input.value.length);
      }, 0);
    });
  document
    .querySelectorAll("[data-responsible-filter-option]")
    .forEach((input) =>
      input.addEventListener("change", (event) => {
        const key = event.target.dataset.responsibleFilterOption,
          value = event.target.value,
          current = responsibleSelectedValues(key);
        state.responsibleFilters[key] = event.target.checked
          ? [...current.filter((item) => String(item) !== String(value)), value]
          : current.filter((item) => String(item) !== String(value));
        state.activeResponsibleFilter = key;
        render();
        setTimeout(
          () =>
            document
              .querySelector(`[data-responsible-multi-filter="${key}"] summary`)
              ?.focus(),
          0,
        );
      }),
    );
  document
    .querySelectorAll("[data-responsible-filter-search]")
    .forEach((input) =>
      input.addEventListener("input", (event) => {
        const query = normalizeFieldName(event.target.value),
          panel = event.target.closest(".multi-filter-panel");
        panel
          ?.querySelectorAll("[data-responsible-filter-option-row]")
          .forEach(
            (row) =>
              (row.hidden =
                Boolean(query) &&
                !String(row.dataset.searchValue || "").includes(query)),
          );
      }),
    );
  document
    .querySelectorAll("[data-responsible-multi-filter]")
    .forEach((details) =>
      details.addEventListener("toggle", () => {
        const key = details.dataset.responsibleMultiFilter;
        if (details.open) state.activeResponsibleFilter = key;
        else if (state.activeResponsibleFilter === key)
          state.activeResponsibleFilter = null;
      }),
    );
  document.querySelectorAll("[data-monitor-filter]").forEach((el) =>
    el.addEventListener("change", (event) => {
      state.monitoring.filters[event.target.dataset.monitorFilter] = event.target.value;
      render();
    }),
  );
  document.querySelectorAll("[data-monitor-compare]").forEach((el) =>
    el.addEventListener("change", (event) => {
      state.monitoring.compare = event.target.checked;
      render();
    }),
  );
  document.querySelectorAll("[data-monitor-trend-mode]").forEach((el) =>
    el.addEventListener("click", (event) => {
      state.monitoring.trendMode = event.currentTarget.dataset.monitorTrendMode;
      render();
    }),
  );
  document.querySelectorAll("[data-monitor-ranking-sort]").forEach((el) =>
    el.addEventListener("change", (event) => {
      state.monitoring.rankSort = event.target.value;
      render();
    }),
  );
  document.querySelectorAll("[data-indicator-filter]").forEach((el) =>
    el.addEventListener("change", (e) => {
      state.indicators[e.target.dataset.indicatorFilter] = e.target.value;
      render();
    }),
  );
  const indicatorSearch = document.getElementById("indicatorSearch");
  if (indicatorSearch)
    indicatorSearch.addEventListener("input", (event) => {
      state.indicators.search = event.target.value;
      render();
      setTimeout(() => {
        const input = document.getElementById("indicatorSearch");
        input?.focus();
        input?.setSelectionRange(input.value.length, input.value.length);
      }, 0);
    });
  const applicationSearch = document.getElementById("applicationSearch");
  if (applicationSearch)
    applicationSearch.addEventListener("input", (event) => {
      state.applicationSearch = event.target.value;
      render();
      setTimeout(() => {
        const input = document.getElementById("applicationSearch");
        input?.focus();
        input?.setSelectionRange(input.value.length, input.value.length);
      }, 0);
    });
  document.querySelectorAll("[data-application-filter]").forEach((element) =>
    element.addEventListener("change", (event) => {
      state.applicationFilters[event.target.dataset.applicationFilter] =
        event.target.value;
      render();
    }),
  );

  const vm = document.getElementById("vmSearch");
  if (vm)
    vm.addEventListener("input", (e) => {
      state.vmSearch = e.target.value;
      render();
      setTimeout(() => {
        const x = document.getElementById("vmSearch");
        x?.focus();
        x?.setSelectionRange(x.value.length, x.value.length);
      }, 0);
    });
  document.querySelectorAll("[data-vm-filter]").forEach((el) =>
    el.addEventListener("change", (e) => {
      state.vmFilters[e.target.dataset.vmFilter] = e.target.value;
      render();
    }),
  );
  const f = document.getElementById("faqSearch");
  if (f)
    f.addEventListener("input", (e) => {
      state.faqSearch = e.target.value;
      render();
      setTimeout(() => {
        const x = document.getElementById("faqSearch");
        x.focus();
        x.setSelectionRange(x.value.length, x.value.length);
      }, 0);
    });
  const p = document.getElementById("promptSearch");
  if (p)
    p.addEventListener("input", (e) => {
      state.promptSearch = e.target.value;
      render();
      setTimeout(() => {
        const x = document.getElementById("promptSearch");
        x.focus();
        x.setSelectionRange(x.value.length, x.value.length);
      }, 0);
    });
  const support = document.getElementById("supportSearch");
  if (support)
    support.addEventListener("input", (event) => {
      state.supportSearch = event.target.value;
      render();
      setTimeout(() => {
        const input = document.getElementById("supportSearch");
        input?.focus();
        input?.setSelectionRange(input.value.length, input.value.length);
      }, 0);
    });
  document.querySelectorAll("[data-support-filter]").forEach((element) =>
    element.addEventListener("change", (event) => {
      state.supportFilters[event.target.dataset.supportFilter] =
        event.target.value;
      render();
    }),
  );
}
function openDrawer(type, name) {
  const title = document.getElementById("drawerTitle"),
    body = document.getElementById("drawerBody"),
    eye = document.getElementById("drawerEyebrow");
  let html = "";
  eye.textContent =
    {
      stage: "Etapa do processo",
      robot: "Conta robótica",
      baseuser: "Usuário base",
      system: "Sistema",
      application: "Aplicação",
      person: "Responsável",
      responsible: "Responsável",
      document: "Documento",
      contingency: "Contingência",
      "mermaid-code": "Código Mermaid",
      source: "Fonte de dados",
      vm: "Máquina virtual",
    }[type] || "Detalhes";
  title.textContent = name;
  if (type === "demo-ticket") {
    const ticket=resolveTicketReference(name);
    html=ticket ? `<div class="callout"><strong>${safeText(ticket.key)} · Ticket fictício</strong><p>${safeText(ticket.summary)}</p></div>${detailInfoRows([["Tipo",ticket.type],["Status",ticket.status],["Responsável",ticket.assignee],["Automação",ticket.automationCode],["Criado",formatSourceDate(ticket.created)]])}` : `<p>Ticket simulado não encontrado.</p>`;
  } else if (type === "robot" || type === "baseuser" || type === "contingency") {
    html=`<div class="callout">Componente de demonstração: nenhuma conta, credencial ou procedimento operacional real é disponibilizado.</div>`;
  } else if (type === "stage") {
    const s = stages[+name];
    title.textContent = s.name;
    html = `${[
      ["Sistema", s.sys],
      ["Entrada", s.input],
      ["Regra aplicada", s.rule],
      ["Saída", s.output],
      ["Exceções", s.exceptions],
    ]
      .map(
        (x) =>
          `<div class="info-row"><span>${x[0]}</span><strong>${x[1]}</strong></div>`,
      )
      .join("")}`;
  } else if (type === "application") {
    const application = resolveApplicationReference(name);
    if (!application) {
      title.textContent = "Aplicação não encontrada";
      html =
        '<div class="relation-empty">A aplicação selecionada não está disponível.</div>';
    } else {
      title.textContent = application.Nome || `Aplicação ${application.IdAplicacao}`;
      const related = automationsForApplication(application),
        renderRows = (rows) =>
          rows
            .filter(([, value]) => value !== null && value !== undefined && value !== "")
            .map(
              ([label, value]) =>
                `<div class="info-row"><span>${safeText(label)}</span><strong>${safeText(value)}</strong></div>`,
            )
            .join("");
      html = `<div class="callout"><strong>${safeText(application.Nome || "Aplicação")}</strong><div>${safeText(application.Descricao || "Descrição não informada.")}</div></div><div class="source-drawer-section"><h3>Identificação e tecnologia</h3><div class="info-list">${renderRows([
        ["ID da Aplicação", application.IdAplicacao],
        ["Status", application.Status],
        ["Tipo de Aplicação", application.TipoAplicacao],
        ["Tipo de Implantação", application.TipoImplantacao],
        ["Fabricante", application.Fabricante],
        ["Provedor de Suporte", applicationValuesText(application, "ProvedorSuporte")],
      ])}</div></div><div class="source-drawer-section"><h3>Responsáveis e processos</h3><div class="info-list">${renderRows([
        ["Líder de TI", applicationValuesText(application, "LiderTI")],
        ["Líder de Negócio", applicationValuesText(application, "LiderNegocio")],
        ["Macroprocesso", applicationValuesText(application, "Macroprocesso")],
        ["Processo de Negócio", applicationValuesText(application, "ProcessoNegocio")],
      ])}</div></div><div class="source-drawer-section"><h3>Automações relacionadas</h3><div class="relationship-list">${related.length ? related.map((automation) => `<button class="relation-link" data-automation-ref="${safeText(automationDisplayCode(automation))}">${safeText(automationDisplayCode(automation))} · ${safeText(automationTitle(automation))}</button>`).join("") : '<span class="meta">Nenhuma automação relacionada pelo nome da aplicação.</span>'}</div></div>`;
    }
  }
  else if (type === "person") {
    const p = people.find((x) => x.name === name) || {
      name,
      email: null,
      autos: [],
    };
    html = `${[
      ["Responsabilidade", p.group],
      ["Papel", p.role],
      ["Área", p.area],
      ["Dever principal", p.duty],
      ["E-mail corporativo", p.email],
      ["Canal", p.channel],
      [
        "Automações relacionadas",
        (p.autos || [])
          .map((key) => {
            const a = automations.find(
              (item) => automationKey(item) === String(key),
            );
            return a ? automationDisplayCode(a) : key;
          })
          .join(", "),
      ],
    ]
      .map(
        (x) =>
          `<div class="info-row"><span>${x[0]}</span><strong>${x[1]}</strong></div>`,
      )
      .join("")}`;
  } else if (type === "responsible") {
    const item = responsibleService.get(name);
    if (!item) {
      title.textContent = "Responsável não encontrado";
      html =
        '<div class="relation-empty">O responsável selecionado não está disponível.</div>';
    } else {
      title.textContent = item.displayName;
      const rows = [
        ["E-mail corporativo", item.email],
        ["Papel / Tipo", item.filterRoles.join(", ")],
        ["Área / Departamento", item.departments.join(", ")],
        ["Soluções", item.solutions.join(", ")],
        ["Processos relacionados", item.processes.join(", ")],
        ["Automações relacionadas", item.automations.length],
        [
          "Origem",
          item.source === "portfolio-derived"
            ? "Portfólio de Automações"
            : "Fonte atual",
        ],
      ].filter(
        ([, value]) => value !== null && value !== undefined && value !== "",
      );
      html = `${item.email ? `<div class="callout"><strong>Contato corporativo</strong><div>${safeText(item.email)}</div><div class="inline-actions" style="margin-top:12px">${responsibleTeamsLink(item, "Conversar no Teams")}</div></div>` : '<div class="callout"><strong>Contato</strong><div>E-mail corporativo não informado; o Portal não infere a identidade.</div></div>'}<div class="source-drawer-section"><h3>Informações</h3><div class="info-list">${rows.map(([label, value]) => `<div class="info-row"><span>${safeText(label)}</span><strong>${safeText(value)}</strong></div>`).join("")}</div></div><div class="responsible-drawer-relations"><h3>Automações</h3><div class="relationship-list">${item.automations.length ? item.automations.map((automation) => `<button class="relation-link" data-automation-ref="${safeText(automation.code)}">${safeText(automation.code)} · ${safeText(automation.name)}</button>`).join("") : '<span class="meta">Nenhuma automação relacionada</span>'}</div></div><div class="responsible-drawer-relations"><h3>Processos</h3><div class="relationship-list">${item.processes.length ? item.processes.map((process) => `<button class="relation-link" data-process-name="${safeText(process)}">${I("flow")}${safeText(process)}</button>`).join("") : '<span class="meta">Nenhum processo relacionado</span>'}</div></div>`;
    }
  } else if (type === "mermaid-code") {
    const automation = portfolioAutomationByKey(name),
      code = optionalString(automation?.fluxoMermaid) || "";
    title.textContent = automation
      ? `${automationDisplayCode(automation)} · Código Mermaid`
      : "Código Mermaid";
    html = `<p class="muted">Código original recebido da fonte. Conteúdo somente leitura.</p><pre class="mermaid-code" id="mermaidCodeContent" tabindex="0" aria-label="Código Mermaid original"></pre><div class="inline-actions" style="margin-top:12px"><button class="btn" data-action="copy-mermaid-code" data-automation-key="${safeText(name)}">${I("copy")} Copiar código</button></div>`;
  } else if (type === "source") {
    const source = sourceRegistryService.get(name);
    if (!source) {
      title.textContent = "Fonte não encontrada";
      html =
        '<div class="relation-empty">A fonte selecionada não está disponível.</div>';
    } else {
      title.textContent = source.label;
      const available = Boolean(source.status?.available),
        statusLabel = available
          ? "Disponível"
          : source.status?.message === "Aguardando primeira atualização"
            ? "Aguardando atualização"
            : "Dados preservados",
        overview = [
          ["Fonte / origem", source.sourceName || source.type],
          ["Consulta / fluxo", source.queryName || source.type],
          ["Finalidade", source.purpose],
          ["Entidade", source.entity],
          ["Tela atendida", source.screen],
          ["Ambiente", source.environment],
        ],
        technical = [
          ["Tipo de integração", source.type],
          ["Provider (técnico)", source.provider],
          ["Service (técnico)", source.service],
          ["Workflow ID", source.workflowId],
          ["Chave", source.keyField],
          ["Contrato", source.contract],
          ["Snapshot de referência", source.snapshotAsOf],
        ],
        stateRows = [
          ["Status da integração", statusLabel],
          ["Estado atual", source.status?.message],
          [
            "Última atualização conhecida",
            formatRegistryDate(source.lastUpdated),
          ],
          ["Registros conhecidos", source.records],
        ];
      const renderRows = (rows) =>
        rows
          .filter(
            ([, value]) =>
              value !== null && value !== undefined && value !== "",
          )
          .map(
            ([label, value]) =>
              `<div class="info-row"><span>${safeText(label)}</span><strong>${safeText(value)}</strong></div>`,
          )
          .join("");
      html = `<div class="callout"><strong>Como esta integração é usada</strong><div>${safeText(source.purpose || "Finalidade não informada.")}</div></div>${source.interpretation ? `<div class="callout" style="margin-top:12px"><strong>Interpretação dos dados</strong><div>${safeText(source.interpretation)}</div></div>` : ""}<div class="source-drawer-section"><h3>Fonte e consulta</h3><div class="info-list">${renderRows(overview)}</div></div><div class="source-drawer-section"><h3>Estado atual</h3><div class="info-list">${renderRows(stateRows)}</div></div><details class="source-technical-details"><summary>Detalhes técnicos</summary><div class="info-list">${renderRows(technical)}</div></details>${source.officialUrl ? `<div class="source-drawer-section"><h3>Link oficial da fonte</h3><a class="btn source-drawer-link" href="${safeText(source.officialUrl)}" target="_blank" rel="noopener noreferrer">Abrir amostra local ${I("external")}</a></div>` : ""}${source.notes ? `<div class="callout source-drawer-note"><strong>Observações técnicas</strong><div>${safeText(source.notes)}</div></div>` : ""}${Array.isArray(source.fields) && source.fields.length ? `<div class="source-drawer-section"><h3>Campos autorizados</h3><div class="source-drawer-fields">${source.fields.map((field) => `<span class="badge">${safeText(field)}</span>`).join("")}</div></div>` : ""}`;
    }
  } else if (type === "vm") {
    const [sourceId, originId] = name.split("::"),
      vm =
        virtualMachines.find(
          (x) => x.id === originId && x.sourceId === sourceId,
        ) ||
        virtualMachines.find((x) => x.id === originId) ||
        virtualMachines[0],
      source = VM_SOURCE_CONFIGS.find((x) => x.id === vm.sourceId);
    title.textContent = vm.name;
    html = `${[
      ["Nome VM", vm.name],
      ["Usuário / Perfil", vm.userProfile],
      ["Situação", vm.status],
      ["Sistema operacional", vm.os],
      ["IP", vm.ip],
      ["Ambiente", vm.environment],
      ["Fonte", source?.label],
    ]
      .filter(([, value]) => vmText(value))
      .map(
        (x) =>
          `<div class="info-row"><span>${safeText(x[0])}</span><strong>${safeText(x[1])}</strong></div>`,
      )
      .join("")}`;
  } else if (type === "document") {
    const d =
      knowledge.find((x) => x.title === name) ||
      knowledge.find((x) => x.kind === "Documento");
    html = `${[
      ["Tipo", d.category],
      ["Versão", d.version],
      ["Data", d.date],
      ["Responsável", d.owner],
      ["Status", d.status],
      ["Fonte futura", "Microsoft biblioteca fictícia"],
    ]
      .map(
        (x) =>
          `<div class="info-row"><span>${x[0]}</span><strong>${x[1]}</strong></div>`,
      )
      .join(
        "",
      )}<div class="callout" style="margin-top:18px">Abertura do arquivo é demonstrativa; nenhuma integração externa é realizada.</div>`;
  } else if (type === "contingency-disabled")
    html = `<h3>Procedimento manual assistido</h3><ol class="muted"><li>Registrar a indisponibilidade e o identificador do lote.</li><li>Baixar a base aprovada da pasta controlada.</li><li>Aplicar as validações do checklist vigente.</li><li>Atualizar somente os registros elegíveis.</li><li>Realizar dupla conferência e publicar evidências.</li><li>Comunicar conclusão e anexar o protocolo.</li></ol><div class="callout warning"><strong>RTO: 4 horas</strong><div>Escalar ao gestor se o prazo estiver em risco.</div></div>`;
  else {
    const s = systemCatalog.find((x) => x.name === name) || {
      name,
      type: null,
      owner: null,
      criticality: null,
      automations: [],
    };
    html = `${[
      ["Finalidade", "Suportar etapas do processo automatizado"],
      ["Tipo", s.type],
      ["Owner", s.owner],
      ["Criticidade", s.criticality],
      ["Automações", s.automations.map((a) => a.code).join(", ")],
      ["Processos", s.automations.map((a) => a.process).join(", ")],
    ]
      .map(
        (x) =>
          `<div class="info-row"><span>${x[0]}</span><strong>${x[1]}</strong></div>`,
      )
      .join("")}`;
  }
  body.innerHTML = html;
  if (type === "mermaid-code")
    document.getElementById("mermaidCodeContent").textContent =
      mermaidCodeForAutomation(name) || "";
  document.getElementById("overlay").classList.add("open");
  document.getElementById("drawer").classList.add("open");
  auditRenderedNavigation();
  document.getElementById("drawerClose").focus();
}
function closeAll() {
  closeMermaidModal();
  document.getElementById("overlay").classList.remove("open");
  document.getElementById("drawer").classList.remove("open");
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("searchPopover").classList.remove("open");
  document
    .getElementById("globalSearch")
    .setAttribute("aria-expanded", "false");
}
function toast(msg) {
  if (state.globalRefreshLoading) return;
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}
function searchResults(q) {
  const pop = document.getElementById("searchPopover");
  if (!q.trim()) {
    pop.classList.remove("open");
    return;
  }
  q = normalizeFieldName(q);
  const tt = supportTickets
      .filter((ticket) =>
        normalizeFieldName(
          [
            ticket.key,
            ticket.project,
            ticket.type,
            ticket.summary,
            ticket.status,
            ticket.assignee,
            ticket.requester,
            ticket.serviceCategory,
            ticket.subcategory1,
            ticket.subcategory2,
            ticket.subcategory3,
            ...ticket.labels,
          ].join(" "),
        ).includes(q),
      )
      .slice(0, 5),
    aa = automations
      .filter((a) =>
        normalizeFieldName(
          [
            automationDisplayCode(a),
            a.name,
            a.desc,
            a.area,
            ...automationSolutions(a),
            ...automationApplicationNames(a),
            a.process,
            ...automationPeople(a).flatMap((p) => [p.name, p.email]),
          ]
            .filter(Boolean)
            .join(" "),
        ).includes(q),
      )
      .slice(0, 5),
    pp = processes
      .filter((p) =>
        normalizeFieldName(Object.values(p).filter(Boolean).join(" ")).includes(
          q,
        ),
      )
      .slice(0, 3),
    appResults = applications
      .filter((application) =>
        normalizeFieldName(
          [
            application.IdAplicacao,
            application.Nome,
            application.Descricao,
            application.Status,
            application.TipoAplicacao,
            application.TipoImplantacao,
            application.Fabricante,
            ...applicationValueList(application, "LiderTI"),
            ...applicationValueList(application, "LiderNegocio"),
            ...applicationValueList(application, "Macroprocesso"),
            ...applicationValueList(application, "ProcessoNegocio"),
            ...applicationValueList(application, "ProvedorSuporte"),
          ]
            .filter(Boolean)
            .join(" "),
        ).includes(q),
      )
      .slice(0, 5),
    vv = virtualMachines
      .filter((item) =>
        normalizeFieldName(Object.values(item).join(" ")).includes(q),
      )
      .slice(0, 5),
    ss = sourceRegistryService
      .list()
      .filter((source) =>
        normalizeFieldName(Object.values(source).join(" ")).includes(q),
      )
      .slice(0, 4),
    kk = knowledge
      .filter((item) =>
        normalizeFieldName(Object.values(item).join(" ")).includes(q),
      )
      .slice(0, 4),
    automationResults = aa.filter((item) => !isAgentAutomation(item)),
    agentResults = aa.filter(isAgentAutomation);
  let html = "";
  if (tt.length)
    html += `<div class="search-group-title">SUSTENTAÇÃO</div>${tt.map((ticket) => `<button class="search-result" data-route="${normalizeFieldName(ticket.type).includes("incidente") ? "support-incidents" : normalizeFieldName(ticket.type).includes("requisicao") ? "support-requests" : "support-operation"}"><span><strong>${safeText(ticket.key)} · ${safeText(ticket.summary)}</strong><small>${safeText(ticket.type)} · ${safeText(ticket.status)}</small></span><span>→</span></button>`).join("")}`;
  if (automationResults.length)
    html += `<div class="search-group-title">AUTOMAÇÕES</div>${automationResults.map((a) => `<button class="search-result" data-automation-ref="${safeText(automationDisplayCode(a))}"><span><strong>${safeText(automationDisplayCode(a))} · ${safeText(automationTitle(a))}</strong><small>${safeText([a.area, a.process].filter(Boolean).join(" · "))}</small></span><span>→</span></button>`).join("")}`;
  if (agentResults.length)
    html += `<div class="search-group-title">AGENTES</div>${agentResults.map((a) => `<button class="search-result" data-automation-ref="${safeText(automationDisplayCode(a))}"><span><strong>${safeText(automationDisplayCode(a))} · ${safeText(automationTitle(a))}</strong><small>${safeText([a.area, a.process].filter(Boolean).join(" · "))}</small></span><span>→</span></button>`).join("")}`;
  if (appResults.length)
    html += `<div class="search-group-title">APLICAÇÕES</div>${appResults.map((application) => `<button class="search-result" data-application-id="${safeText(application.id)}"><span><strong>${safeText(application.Nome || application.IdAplicacao)}</strong><small>${safeText([application.Status, application.TipoAplicacao].filter(Boolean).join(" · "))}</small></span><span>→</span></button>`).join("")}`;
  if (pp.length)
    html += `<div class="search-group-title">PROCESSOS</div>${pp.map((p) => `<button class="search-result" data-route="processes"><span><strong>${safeText(p.name)}</strong><small>${safeText(p.area || "")}</small></span><span>→</span></button>`).join("")}`;
  if (vv.length)
    html += `<div class="search-group-title">MÁQUINAS VIRTUAIS</div>${vv.map((item) => `<button class="search-result" data-route="vms"><span><strong>${safeText(item.name)}</strong><small>${safeText(item.status)} · ${safeText(item.ip)}</small></span><span>→</span></button>`).join("")}`;
  if (ss.length)
    html += `<div class="search-group-title">FONTES DE DADOS</div>${ss.map((source) => `<button class="search-result" data-route="sources"><span><strong>${safeText(source.label)}</strong><small>${safeText(source.entity)} · ${safeText(source.environment)}</small></span><span>→</span></button>`).join("")}`;
  if (kk.length)
    html += `<div class="search-group-title">CONHECIMENTO</div>${kk.map((item) => `<button class="search-result" data-route="knowledge"><span><strong>${safeText(item.title)}</strong><small>${safeText(item.kind)} · ${safeText(item.category)}</small></span><span>→</span></button>`).join("")}`;
  pop.innerHTML =
    html || '<div class="empty">Nenhum resultado encontrado.</div>';
  pop.classList.add("open");
  document.getElementById("globalSearch").setAttribute("aria-expanded", "true");
}
document.addEventListener("click", (e) => {
  const external=e.target.closest("a[href]");
  if(external && external.getAttribute("href")?.startsWith("http")){e.preventDefault(); toast("Links externos desativados nesta demonstração.");return;}
  const el = e.target.closest(
    "button,a,[data-automation-ref],[data-auto],[data-route],[data-action],[data-process-name],[data-responsible-id],[data-application-id],[data-system-name],[data-source-id],[data-vm-id],[data-ticket]",
  );
  if (!el || el.getAttribute("aria-disabled") === "true") return;
  if (el.dataset.automationRef !== undefined || el.dataset.auto !== undefined) {
    e.preventDefault();
    openAutomation(el.dataset.automationRef ?? el.dataset.auto);
  } else if (el.dataset.processName !== undefined)
    openProcess(el.dataset.processName);
  else if (el.dataset.responsibleId !== undefined)
    openResponsible(el.dataset.responsibleId);
  else if (el.dataset.applicationId !== undefined)
    openApplication(el.dataset.applicationId);
  else if (el.dataset.systemName !== undefined)
    openSystem(el.dataset.systemName);
  else if (el.dataset.sourceId !== undefined) openSource(el.dataset.sourceId);
  else if (el.dataset.vmId !== undefined)
    openVirtualMachine(el.dataset.vmSource, el.dataset.vmId);
  else if (el.dataset.ticket !== undefined) {
    e.preventDefault();
    openTicket(el.dataset.ticket);
  } else if (el.dataset.route) navigate(el.dataset.route);
  else if (el.dataset.tab) {
    state.tab = el.dataset.tab;
    render();
    setTimeout(
      () => document.querySelector(`[data-tab="${state.tab}"]`)?.focus(),
      0,
    );
  } else if (el.dataset.agentView) {
    state.agentView = el.dataset.agentView;
    render();
  } else if (el.dataset.view) {
    state.catalogView = el.dataset.view;
    render();
  } else if (el.dataset.processView) {
    state.processView = el.dataset.processView;
    render();
  } else if (el.dataset.kfilter) {
    state.knowledgeFilter = el.dataset.kfilter;
    render();
  } else if (el.dataset.stage) openDrawer("stage", el.dataset.stage);
  else if (el.dataset.drawer) openDrawer(el.dataset.drawer, el.dataset.name);
  else if (el.dataset.export) exportCsv(el.dataset.export);
  else if (el.dataset.scroll) {
    document
      .getElementById(el.dataset.scroll)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  } else if (el.dataset.action === "accordion")
    el.closest(".accordion").classList.toggle("open");
  else if (el.dataset.action === "history")
    el.closest(".history-row").classList.toggle("open");
  else if (
    el.dataset.action === "close-drawer" ||
    el.dataset.action === "close-modal"
  )
    closeAll();
  else if (el.dataset.action === "feedback") toast("Obrigado pelo feedback.");
  else if (el.dataset.action === "remove-responsible-filter-value") {
    const key = el.dataset.filterKey,
      value = el.dataset.filterValue;
    state.responsibleFilters[key] = responsibleSelectedValues(key).filter(
      (item) => String(item) !== String(value),
    );
    render();
  } else if (el.dataset.action === "clear-responsible-filter-key") {
    const key = el.dataset.filterKey;
    state.responsibleFilters[key] = [];
    state.activeResponsibleFilter = key;
    render();
  } else if (el.dataset.action === "automation-back") returnFromAutomation();
  else if (el.dataset.action === "clear-responsible-filters") {
    state.responsibleSearch = "";
    state.responsibleFilters = Object.fromEntries(
      RESPONSIBLE_FILTER_DEFS.map((def) => [def.key, []]),
    );
    state.activeResponsibleFilter = null;
    render();
  } else if (el.dataset.action === "remove-process-filter-value") {
    const key = el.dataset.filterKey,
      value = el.dataset.filterValue;
    state.processFilters[key] = processSelectedValues(key).filter(
      (item) => String(item) !== String(value),
    );
    render();
  } else if (el.dataset.action === "clear-process-filter-key") {
    const key = el.dataset.filterKey;
    state.processFilters[key] = [];
    state.activeProcessFilter = key;
    render();
  } else if (el.dataset.action === "value-system-view") {
    state.valueSystemView = el.dataset.valueView;
    render();
  } else if (el.dataset.action === "toggle-value-concepts") {
    state.valueSystemConceptOpen = !state.valueSystemConceptOpen;
    render();
    if (state.valueSystemConceptOpen)
      setTimeout(
        () =>
          document
            .getElementById("valueConceptInline")
            ?.scrollIntoView({ behavior: "smooth", block: "nearest" }),
        0,
      );
  } else if (el.dataset.action === "select-value-concept") {
    state.valueSystemConcept = el.dataset.valueConcept;
    render();
  } else if (el.dataset.action === "toggle-value-macro") {
    const key = el.dataset.valueMacro;
    state.valueSystemExpandedMacros = state.valueSystemExpandedMacros.includes(
      key,
    )
      ? state.valueSystemExpandedMacros.filter((item) => item !== key)
      : [...state.valueSystemExpandedMacros, key];
    render();
  } else if (el.dataset.action === "toggle-value-process") {
    const key = el.dataset.valueProcess;
    state.valueSystemExpandedProcesses =
      state.valueSystemExpandedProcesses.includes(key)
        ? state.valueSystemExpandedProcesses.filter((item) => item !== key)
        : [...state.valueSystemExpandedProcesses, key];
    render();
  } else if (el.dataset.action === "toggle-value-side") {
    const key = el.dataset.valueSide;
    state.valueSystemSideExpanded[key] = !state.valueSystemSideExpanded[key];
    render();
  } else if (el.dataset.action === "collapse-value-system") {
    state.valueSystemExpandedMacros = [];
    state.valueSystemExpandedProcesses = [];
    render();
  } else if (el.dataset.action === "expand-value-system") {
    const keys = valueSystemHierarchyKeys(getFilteredValueSystemRows());
    state.valueSystemExpandedMacros = keys.macros;
    state.valueSystemExpandedProcesses = keys.processes;
    render();
  } else if (el.dataset.action === "clear-value-system") {
    state.valueSystemSearch = "";
    state.valueSystemFilters = { macro: "", process: "", leader: "" };
    state.valueSystemExpandedMacros = [];
    state.valueSystemExpandedProcesses = [];
    render();
  } else if (el.dataset.action === "clear-process-filters") {
    state.processSearch = "";
    state.processFilters = Object.fromEntries(
      PROCESS_FILTER_DEFS.map((def) => [def.key, []]),
    );
    state.activeProcessFilter = null;
    render();
  } else if (el.dataset.action === "remove-agent-filter-value") {
    const key = el.dataset.filterKey,
      value = el.dataset.filterValue;
    state.agentFilters[key] = agentSelectedValues(key).filter(
      (item) => String(item) !== String(value),
    );
    render();
  } else if (el.dataset.action === "clear-agent-filter-key") {
    const key = el.dataset.filterKey;
    state.agentFilters[key] = [];
    state.activeAgentFilter = key;
    render();
  } else if (el.dataset.action === "clear-agent-filters") {
    state.agentSearch = "";
    state.agentFilters = Object.fromEntries(
      CATALOG_FILTER_DEFS.map((def) => [def.key, []]),
    );
    state.activeAgentFilter = null;
    render();
  } else if (el.dataset.action === "remove-filter-value") {
    const key = el.dataset.filterKey,
      value = el.dataset.filterValue;
    state.filters[key] = catalogSelectedValues(key).filter(
      (item) => String(item) !== String(value),
    );
    render();
  } else if (el.dataset.action === "clear-filter-key") {
    const key = el.dataset.filterKey;
    state.filters[key] = [];
    state.activeCatalogFilter = key;
    render();
  } else if (el.dataset.action === "clear-filters") {
    state.catalogSearch = "";
    state.filters = Object.fromEntries(
      CATALOG_FILTER_DEFS.map((def) => [def.key, []]),
    );
    state.activeCatalogFilter = null;
    render();
  } else if (el.dataset.action === "clear-monitoring-filters") {
    state.monitoring.filters = { at: "", month: "", period: "30", area: "", solution: "", manager: "", coordinator: "" };
    render();
  } else if (el.dataset.action === "clear-indicators") {
    state.indicators = {
      ...state.indicators,
      area: "",
      solution: "",
      tech: "",
      status: "",
      progress: "",
      search: "",
    };
    render();
  } else if (el.dataset.action === "indicator-view") {
    state.indicators.view = el.dataset.indicatorView;
    render();
  } else if (el.dataset.action === "indicator-drill") {
    state.indicators[el.dataset.indicatorKey] = el.dataset.indicatorValue;
    render();
  } else if (el.dataset.action === "column-sort") {
    toggleListSort(el.dataset.sortScope, el.dataset.sortKey);
    render();
  } else if (el.dataset.action === "indicator-sort") {
    const key = el.dataset.indicatorSort;
    if (state.indicators.sortKey === key)
      state.indicators.sortDir =
        state.indicators.sortDir === "asc" ? "desc" : "asc";
    else {
      state.indicators.sortKey = key;
      state.indicators.sortDir = "asc";
    }
    render();
  } else if (el.dataset.action === "toggle-nav-group") {
    const key = el.dataset.navGroup;
    state.navOpen[key] = !state.navOpen[key];
    safeStorageSet("portal-nav-open", JSON.stringify(state.navOpen));
    render();
  } else if (el.dataset.action === "support-view") {
    state.supportView = el.dataset.supportView;
    render();
  } else if (el.dataset.action === "clear-support-filters") {
    state.supportSearch = "";
    state.supportFilters = {
      period: "30",
      project: "",
      type: "",
      status: "",
      assignee: "",
      automation: "",
    };
    render();
  } else if (el.dataset.action === "filter-support-unassigned") {
    state.supportFilters.assignee = "Não atribuído";
    render();
  } else if (el.dataset.action === "sync-all") syncAllDataSources();
  else if (el.dataset.action === "sync-support") syncSustentacao();
  else if (el.dataset.action === "sync-vms") syncVirtualMachines();
  else if (el.dataset.action === "sync-process-source") syncProcessSource();
  else if (el.dataset.action === "sync-documents") syncDocuments();
  else if (el.dataset.action === "sync-portfolio") syncPortfolio();
  else if (el.dataset.action === "expand-mermaid")
    openMermaidModal(el.dataset.automationKey);
  else if (el.dataset.action === "view-mermaid-code")
    openMermaidCodeDrawer(el.dataset.automationKey);
  else if (el.dataset.action === "view-expanded-mermaid-code")
    openMermaidCodeDrawer(expandedMermaidAutomationKey);
  else if (el.dataset.action === "copy-mermaid-code") {
    const code = mermaidCodeForAutomation(el.dataset.automationKey) || "";
    navigator.clipboard
      .writeText(code)
      .then(() => toast("Código Mermaid copiado."))
      .catch(() => toast("Não foi possível copiar automaticamente."));
  } else if (el.dataset.action === "close-diagram") closeMermaidModal();
  else if (el.dataset.action === "diagram-zoom-out")
    applyDiagramZoom(diagramZoomPercent - DIAGRAM_ZOOM_STEP);
  else if (el.dataset.action === "diagram-zoom-in")
    applyDiagramZoom(diagramZoomPercent + DIAGRAM_ZOOM_STEP);
  else if (el.dataset.action === "diagram-zoom-reset") resetDiagramZoom();
  else if (el.dataset.action === "diagram-zoom-fit") fitDiagramZoom();
  else if (el.dataset.action === "copy-prompt") {
    navigator.clipboard
      .writeText(MASTER_PROMPT)
      .then(() => toast("Prompt Mestre copiado."))
      .catch(() => toast("Não foi possível copiar automaticamente."));
  } else if (el.dataset.action === "hero-search") {
    const q = document.getElementById("heroSearch").value;
    state.catalogSearch = q;
    navigate("automations");
  }
});
document.getElementById("menuBtn").innerHTML = I("menu");
document.getElementById("searchIcon").innerHTML = icons.search;
document.getElementById("helpBtn").innerHTML = I("help");
document.getElementById("drawerClose").innerHTML = I("close");
document.getElementById("diagramModalClose").innerHTML = I("close");
document
  .querySelectorAll('[data-action="close-modal"]')
  .forEach((x) => (x.innerHTML = x.textContent || I("close")));
const themeBtn = document.getElementById("themeBtn");
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  safeStorageSet("chapter-demo-theme", t);
  themeBtn.innerHTML = I(t === "dark" ? "sun" : "moon");
  themeBtn.setAttribute(
    "aria-label",
    t === "dark" ? "Ativar tema claro" : "Ativar tema escuro",
  );
  if (mermaidInitialized) {
    mermaidInitialized = false;
    render();
  }
}
setTheme(safeStorageGet("chapter-demo-theme") || "light");
themeBtn.addEventListener("click", () =>
  setTheme(
    document.documentElement.dataset.theme === "dark" ? "light" : "dark",
  ),
);
document.getElementById("menuBtn").addEventListener("click", () => {
  if (window.matchMedia("(max-width:820px)").matches) {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("overlay").classList.add("open");
  } else {
    state.sidebarCollapsed = !state.sidebarCollapsed;
    safeStorageSet("chapter-demo-sidebar-collapsed", String(state.sidebarCollapsed));
    render();
  }
});
document.getElementById("overlay").addEventListener("click", closeAll);
document.getElementById("drawerClose").addEventListener("click", closeAll);
document
  .getElementById("diagramModalClose")
  .addEventListener("click", closeMermaidModal);
document.getElementById("diagramModal").addEventListener("click", (event) => {
  if (event.target.id === "diagramModal") closeMermaidModal();
});
document
  .getElementById("globalSearch")
  .addEventListener("input", (e) => searchResults(e.target.value));
document.getElementById("globalSearch").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    state.catalogSearch = e.target.value;
    navigate("automations");
  }
});
document.getElementById("helpBtn").addEventListener("click", () => {
  openDrawer("help", "Como usar o portal");
  document.getElementById("drawerBody").innerHTML =
    '<p>Use a busca global para localizar automações, aplicações, processos, máquinas virtuais e documentos. No detalhe da automação, navegue por três contextos: Visão Geral, Processo e Automação.</p><div class="callout">Os catálogos demonstrativos de Automações e Aplicações e as Máquinas Virtuais usam providers isolados, com atualização explícita e preservação do último conjunto válido. As fontes oficiais ficam centralizadas na área administrativa.</div>';
});
document.addEventListener("keydown", (e) => {
  if (
    (e.key === "Enter" || e.key === " ") &&
    e.target?.matches?.("tr[data-automation-ref],tr[data-auto]")
  ) {
    e.preventDefault();
    openAutomation(e.target.dataset.automationRef ?? e.target.dataset.auto);
    return;
  }
  if (e.key === "Escape") {
    closeAll();
    return;
  }
  if (
    !document.getElementById("diagramModal").classList.contains("open") ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(e.target?.tagName) ||
    e.ctrlKey ||
    e.metaKey ||
    e.altKey
  )
    return;
  if (e.key === "+" || e.key === "=") {
    e.preventDefault();
    applyDiagramZoom(diagramZoomPercent + DIAGRAM_ZOOM_STEP);
  } else if (e.key === "-") {
    e.preventDefault();
    applyDiagramZoom(diagramZoomPercent - DIAGRAM_ZOOM_STEP);
  } else if (e.key === "0") {
    e.preventDefault();
    resetDiagramZoom();
  } else if (e.key.toLowerCase() === "f") {
    e.preventDefault();
    fitDiagramZoom();
  }
});
render();

