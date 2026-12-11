/* Todos os objetos deste arquivo são conteúdo inventado exclusivamente para a demo. */
'use strict';
const DEMO = Object.freeze({
  automations: [
    {id:'AUT-001',name:'Conferência de documentos',area:'Operações',tech:'RPA',status:'Ativa',owner:'Equipe Aurora',frequency:'Diária',execution:'08:30',saved:128,success:99.2,description:'Simula a leitura de documentos de entrada, conferência de campos e geração de um relatório de inconsistências.',steps:['Receber lote sintético','Verificar regras de negócio','Gerar relatório de validação'],system:'Aplicação Atlas'},
    {id:'AUT-002',name:'Conciliação de lançamentos',area:'Financeiro',tech:'Python',status:'Ativa',owner:'Equipe Prisma',frequency:'Diária',execution:'07:00',saved:94,success:98.7,description:'Concilia lançamentos em conjuntos demonstrativos de dados e destaca divergências.',steps:['Carregar dados de teste','Comparar lançamentos','Gerar resumo de desvios'],system:'Aplicação Orbe'},
    {id:'AUT-003',name:'Distribuição de solicitações',area:'Atendimento',tech:'Workflow',status:'Ativa',owner:'Equipe Horizonte',frequency:'Contínua',execution:'Sob demanda',saved:76,success:99.8,description:'Classifica solicitações fictícias por tema e as encaminha a filas simuladas.',steps:['Classificar tema','Consultar regra de roteamento','Atribuir fila demonstrativa'],system:'Aplicação Flux'},
    {id:'AUT-004',name:'Atualização cadastral assistida',area:'Operações',tech:'RPA',status:'Em evolução',owner:'Equipe Aurora',frequency:'Diária',execution:'10:00',saved:52,success:96.8,description:'Demonstra uma jornada de atualização com validação e conferência humana.',steps:['Comparar dados fictícios','Aplicar regras de qualidade','Preparar revisão manual'],system:'Aplicação Atlas'},
    {id:'AUT-005',name:'Geração de relatórios',area:'Produto',tech:'Python',status:'Ativa',owner:'Equipe Prisma',frequency:'Semanal',execution:'Segunda 09:00',saved:68,success:99.5,description:'Compila indicadores de um conjunto simulado de demandas.',steps:['Consolidar indicadores','Formatar demonstrativo','Publicar somente na interface'],system:'Aplicação Orbe'},
    {id:'AUT-006',name:'Triagem de mensagens',area:'Atendimento',tech:'Workflow',status:'Ativa',owner:'Equipe Horizonte',frequency:'Contínua',execution:'Sob demanda',saved:80,success:98.9,description:'Demonstra regras de priorização de mensagens sintéticas, sem leitura de e-mails.',steps:['Receber mensagens fictícias','Atribuir prioridade','Exibir fila simulada'],system:'Aplicação Flux'},
    {id:'AUT-007',name:'Validação de anexos',area:'Tecnologia',tech:'RPA',status:'Planejada',owner:'Equipe Delta',frequency:'Sob demanda',execution:'—',saved:0,success:null,description:'Exemplo de iniciativa que ainda não entrou em operação.',steps:['Definir critérios','Desenhar protótipo','Testar cenário de demonstração'],system:'Aplicação Nexus'},
    {id:'AUT-008',name:'Preparação de indicadores',area:'Produto',tech:'Python',status:'Ativa',owner:'Equipe Prisma',frequency:'Mensal',execution:'Dia 01',saved:44,success:99.1,description:'Normaliza dados fictícios para a construção de indicadores.',steps:['Ler bases de exemplo','Normalizar campos','Atualizar painel local'],system:'Aplicação Orbe'},
    {id:'AUT-009',name:'Controle de pendências',area:'Operações',tech:'Workflow',status:'Em evolução',owner:'Equipe Aurora',frequency:'Diária',execution:'16:00',saved:36,success:97.3,description:'Agrupa pendências de uma operação ilustrativa e sinaliza prioridades.',steps:['Coletar itens de teste','Agrupar por prazo','Sinalizar pendências'],system:'Aplicação Atlas'},
    {id:'AUT-010',name:'Checklist de encerramento',area:'Financeiro',tech:'RPA',status:'Ativa',owner:'Equipe Delta',frequency:'Mensal',execution:'Último dia',saved:62,success:99.6,description:'Executa um checklist fictício de encerramento com trilha ilustrativa.',steps:['Aplicar checklist','Marcar itens de exemplo','Apresentar resumo'],system:'Aplicação Nexus'}
  ],
  processes: [
    {id:'PRC-001',name:'Onboarding de solicitações',area:'Atendimento',status:'Publicado',owner:'Equipe Horizonte',stepsCount:5,updated:'03/12/2026',description:'Fluxo demonstrativo da entrada à classificação de uma demanda.',steps:['Receber','Validar','Categorizar','Distribuir','Concluir']},
    {id:'PRC-002',name:'Conciliação operacional',area:'Financeiro',status:'Publicado',owner:'Equipe Prisma',stepsCount:5,updated:'01/12/2026',description:'Jornada sintética para análise de consistência entre lançamentos.',steps:['Coleta','Cruzamento','Análise','Ajuste','Registro']},
    {id:'PRC-003',name:'Tratamento de exceções',area:'Operações',status:'Em revisão',owner:'Equipe Aurora',stepsCount:4,updated:'28/11/2026',description:'Modelo de priorização e encaminhamento de exceções fictícias.',steps:['Identificar','Classificar','Resolver','Validar']},
    {id:'PRC-004',name:'Gestão de mudanças',area:'Tecnologia',status:'Publicado',owner:'Equipe Delta',stepsCount:6,updated:'26/11/2026',description:'Procedimento demonstrativo para planejar e avaliar mudanças.',steps:['Solicitar','Avaliar','Planejar','Aprovar','Executar','Encerrar']},
    {id:'PRC-005',name:'Controle de qualidade',area:'Produto',status:'Em revisão',owner:'Equipe Prisma',stepsCount:5,updated:'04/12/2026',description:'Ciclo de inspeção e revisão com regras simuladas.',steps:['Definir amostra','Verificar','Analisar','Corrigir','Monitorar']},
    {id:'PRC-006',name:'Gestão de requisições',area:'Operações',status:'Publicado',owner:'Equipe Aurora',stepsCount:4,updated:'06/12/2026',description:'Fluxo ilustrativo para requisições internas sem sistemas conectados.',steps:['Abrir','Triar','Atender','Fechar']},
    {id:'PRC-007',name:'Publicação de conhecimento',area:'Tecnologia',status:'Rascunho',owner:'Equipe Delta',stepsCount:4,updated:'05/12/2026',description:'Modelo de curadoria de documentação em um portal fictício.',steps:['Escrever','Revisar','Aprovar','Publicar']}
  ],
  agents: [
    {id:'AGT-001',name:'Assistente de triagem',area:'Atendimento',status:'Piloto',owner:'Equipe Horizonte',tech:'IA generativa',model:'Protótipo fictício',description:'Conceito de agente que sugere categorias para solicitações de demonstração. Nenhuma IA é realmente executada.',skills:['Sugestão de categorias','Resumo ilustrativo','Roteamento sugerido'],risk:'Revisão humana sempre necessária'},
    {id:'AGT-002',name:'Analista de conhecimento',area:'Tecnologia',status:'Conceito',owner:'Equipe Delta',tech:'IA generativa',model:'Protótipo fictício',description:'Simulação de consulta a um acervo totalmente inventado, sem acesso a bases documentais.',skills:['Busca simulada','Resumo ilustrativo','Citação de documentos sintéticos'],risk:'Não conectado a documentos reais'},
    {id:'AGT-003',name:'Copiloto de processos',area:'Operações',status:'Piloto',owner:'Equipe Aurora',tech:'IA generativa',model:'Protótipo fictício',description:'Demonstra como um agente poderia orientar usuários sobre etapas de processos exemplo.',skills:['Orientação de etapas','Checklist assistido','Explicações simuladas'],risk:'Orientação não vinculante'},
    {id:'AGT-004',name:'Observador de tendências',area:'Produto',status:'Conceito',owner:'Equipe Prisma',tech:'IA analítica',model:'Protótipo fictício',description:'Apresenta possibilidades de identificação de padrões a partir de registros de teste.',skills:['Agrupamento sintético','Análise ilustrativa','Sinais demonstrativos'],risk:'Não produz previsões reais'},
    {id:'AGT-005',name:'Revisor de consistência',area:'Financeiro',status:'Piloto',owner:'Equipe Prisma',tech:'IA generativa',model:'Protótipo fictício',description:'Ilustra verificações assistidas sobre campos sintéticos e regras de exemplo.',skills:['Regras fictícias','Sugestão de revisão','Registro simulado'],risk:'Sem acesso a dados financeiros'}
  ],
  incidents: [
    {id:'INC-101',name:'Tempo elevado na fila de testes',area:'Operações',status:'Em análise',severity:'Média',owner:'Equipe Aurora',date:'10/12/2026',description:'Exemplo de um alerta de lentidão numa fila inteiramente simulada.'},
    {id:'INC-102',name:'Execução interrompida no cenário B',area:'Financeiro',status:'Resolvido',severity:'Alta',owner:'Equipe Prisma',date:'09/12/2026',description:'Interrupção fictícia no processamento de um lote de teste.'},
    {id:'INC-103',name:'Divergência em arquivo fictício',area:'Atendimento',status:'Resolvido',severity:'Baixa',owner:'Equipe Horizonte',date:'08/12/2026',description:'Validação de um arquivo construído para demonstrar o fluxo de incidentes.'},
    {id:'INC-104',name:'Alerta de capacidade de laboratório',area:'Tecnologia',status:'Em análise',severity:'Média',owner:'Equipe Delta',date:'11/12/2026',description:'Simulação de aumento no consumo de recursos de um servidor fictício.'},
    {id:'INC-105',name:'Checklist pendente de revisão',area:'Produto',status:'Resolvido',severity:'Baixa',owner:'Equipe Prisma',date:'06/12/2026',description:'Ocorrência ilustrativa ligada à atualização de um procedimento.'},
    {id:'INC-106',name:'Falha simulada em agendamento',area:'Operações',status:'Resolvido',severity:'Alta',owner:'Equipe Aurora',date:'05/12/2026',description:'Exemplo encerrado após ajuste de configuração fictícia.'},
    {id:'INC-107',name:'Fila sem atualização de status',area:'Atendimento',status:'Monitorando',severity:'Média',owner:'Equipe Horizonte',date:'07/12/2026',description:'Cenário sintético de verificação periódica do fluxo.'},
    {id:'INC-108',name:'Relatório de teste incompleto',area:'Financeiro',status:'Resolvido',severity:'Baixa',owner:'Equipe Delta',date:'02/12/2026',description:'Exemplo de correção de um relatório de demonstração.'}
  ],
  requests: [
    {id:'REQ-201',name:'Automatizar validação de formulários',area:'Atendimento',type:'Nova automação',status:'Em avaliação',priority:'Alta',owner:'Equipe Horizonte',date:'09/12/2026',description:'Solicitação demonstrativa para reduzir trabalho manual.'},
    {id:'REQ-202',name:'Mapear fluxo de exceções',area:'Operações',type:'Melhoria de processo',status:'Em andamento',priority:'Média',owner:'Equipe Aurora',date:'08/12/2026',description:'Pedido fictício para redesenhar uma rotina.'},
    {id:'REQ-203',name:'Criar painel de evolução',area:'Produto',type:'Nova automação',status:'Concluída',priority:'Baixa',owner:'Equipe Prisma',date:'06/12/2026',description:'Demonstra uma entrega encerrada.'},
    {id:'REQ-204',name:'Padronizar o checklist técnico',area:'Tecnologia',type:'Melhoria de processo',status:'Em andamento',priority:'Média',owner:'Equipe Delta',date:'10/12/2026',description:'Exemplo de melhoria incremental.'},
    {id:'REQ-205',name:'Revisar regra de conciliação',area:'Financeiro',type:'Solicitação técnica',status:'Em avaliação',priority:'Alta',owner:'Equipe Prisma',date:'07/12/2026',description:'Pedido de alteração de regra fictícia.'},
    {id:'REQ-206',name:'Documentar etapa de conferência',area:'Operações',type:'Melhoria de processo',status:'Concluída',priority:'Baixa',owner:'Equipe Aurora',date:'03/12/2026',description:'Registro de documentação ilustrativo.'},
    {id:'REQ-207',name:'Aprimorar ordenação de filas',area:'Atendimento',type:'Nova automação',status:'Em avaliação',priority:'Média',owner:'Equipe Horizonte',date:'05/12/2026',description:'Ideia demonstrativa para priorização de demandas.'},
    {id:'REQ-208',name:'Atualizar ambiente de laboratório',area:'Tecnologia',type:'Solicitação técnica',status:'Em andamento',priority:'Alta',owner:'Equipe Delta',date:'11/12/2026',description:'Simulação de evolução de infraestrutura fictícia.'}
  ],
  machines: [
    {id:'VM-001',name:'LAB-AUTO-01',area:'Laboratório',status:'Online',environment:'Simulação',cpu:42,memory:58,owner:'Equipe Delta',description:'Máquina lógica ilustrativa para automações de teste.',applications:['Aplicação Atlas','Aplicação Flux']},
    {id:'VM-002',name:'LAB-AUTO-02',area:'Laboratório',status:'Online',environment:'Simulação',cpu:34,memory:51,owner:'Equipe Delta',description:'Servidor fictício de orquestração em ambiente não conectado.',applications:['Aplicação Nexus']},
    {id:'VM-003',name:'LAB-DADOS-01',area:'Laboratório',status:'Atenção',environment:'Simulação',cpu:77,memory:84,owner:'Equipe Prisma',description:'Recurso sintético com métricas ilustrativas de utilização.',applications:['Aplicação Orbe']},
    {id:'VM-004',name:'LAB-DADOS-02',area:'Laboratório',status:'Online',environment:'Simulação',cpu:27,memory:43,owner:'Equipe Prisma',description:'Ambiente fictício de testes de relatórios.',applications:['Aplicação Orbe']},
    {id:'VM-005',name:'LAB-UX-01',area:'Laboratório',status:'Online',environment:'Simulação',cpu:19,memory:32,owner:'Equipe Horizonte',description:'Serviço de interface totalmente ilustrativo.',applications:['Aplicação Flux','Aplicação Vela']},
    {id:'VM-006',name:'LAB-DEV-01',area:'Laboratório',status:'Manutenção',environment:'Simulação',cpu:0,memory:0,owner:'Equipe Aurora',description:'Ambiente fictício representado como em manutenção.',applications:['Aplicação Atlas']}
  ],
  applications: [
    {id:'APP-001',name:'Aplicação Atlas',area:'Operações',status:'Disponível',owner:'Equipe Aurora',kind:'Gestão de documentos',description:'Sistema de demonstração para representar cadastros e conferências.',related:['AUT-001','AUT-004','AUT-009']},
    {id:'APP-002',name:'Aplicação Orbe',area:'Financeiro',status:'Disponível',owner:'Equipe Prisma',kind:'Indicadores e conciliação',description:'Fonte fictícia de dados para relatórios de exemplo.',related:['AUT-002','AUT-005','AUT-008']},
    {id:'APP-003',name:'Aplicação Flux',area:'Atendimento',status:'Disponível',owner:'Equipe Horizonte',kind:'Solicitações',description:'Ilustra filas e processamento de demandas simuladas.',related:['AUT-003','AUT-006']},
    {id:'APP-004',name:'Aplicação Nexus',area:'Tecnologia',status:'Homologação',owner:'Equipe Delta',kind:'Utilitários',description:'Repositório puramente ilustrativo de ferramentas.',related:['AUT-007','AUT-010']},
    {id:'APP-005',name:'Aplicação Vela',area:'Atendimento',status:'Disponível',owner:'Equipe Horizonte',kind:'Experiência do usuário',description:'Interface conceitual não conectada a serviços reais.',related:[]}
  ],
  team: [
    {id:'EQ-01',name:'Marina Costa',role:'Liderança de produto',squad:'Equipe Aurora',focus:'Estratégia e priorização',avatar:'MC'},
    {id:'EQ-02',name:'Rafael Nunes',role:'Analista de processos',squad:'Equipe Aurora',focus:'Modelagem de jornadas',avatar:'RN'},
    {id:'EQ-03',name:'Bianca Ribeiro',role:'Engenheira de automação',squad:'Equipe Prisma',focus:'Qualidade e execução',avatar:'BR'},
    {id:'EQ-04',name:'Daniel Monteiro',role:'Desenvolvedor',squad:'Equipe Delta',focus:'Infraestrutura e observabilidade',avatar:'DM'},
    {id:'EQ-05',name:'Lívia Campos',role:'Especialista em IA',squad:'Equipe Horizonte',focus:'Agentes e experimentação',avatar:'LC'},
    {id:'EQ-06',name:'Pedro Faria',role:'Analista de suporte',squad:'Equipe Horizonte',focus:'Sustentação e incidentes',avatar:'PF'}
  ],
  trends: [
    {month:'Jul',demands:18,deliveries:12},{month:'Ago',demands:21,deliveries:16},{month:'Set',demands:19,deliveries:17},
    {month:'Out',demands:25,deliveries:20},{month:'Nov',demands:28,deliveries:23},{month:'Dez',demands:24,deliveries:21}
  ]
});
