/* NEXO: aplicação local estática. Nenhum fetch, XHR, websocket ou integração externa. */
'use strict';
(() => {
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => Array.from(root.querySelectorAll(selector));
  const escape = (value) => String(value ?? '').replace(/[&<>"']/g, char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const text = value => escape(value);
  const amount = n => Number(n).toLocaleString('pt-BR');
  const store = {page:'home', search:'', area:'Todas as áreas', status:'Todos os status', draftRequests:[], expanded:new Set(['portfolio','support','infra']), drawer:null};
  let lastFocused = null;
  const defs = {
    home:{label:'Visão Geral',icon:'⌂',eyebrow:'PAINEL EXECUTIVO',description:'Uma visão integrada de processos, automações e operação em um cenário totalmente fictício.'},
    automations:{label:'Automações',icon:'▣',eyebrow:'PORTFÓLIO / AUTOMAÇÕES',description:'Consulte as soluções demonstrativas, acompanhe seus estágios e explore as fichas de cada automação.',data:'automations'},
    processes:{label:'Processos',icon:'♧',eyebrow:'PORTFÓLIO / PROCESSOS',description:'Mapeamento de jornadas, etapas e responsáveis em um catálogo ilustrativo.',data:'processes'},
    agents:{label:'Agentes',icon:'♙',eyebrow:'PORTFÓLIO / AGENTES',description:'Conceitos de agentes de IA em diferentes estágios. Os agentes não fazem inferência real.',data:'agents'},
    operation:{label:'Operação',icon:'◉',eyebrow:'SUSTENTAÇÃO / OPERAÇÃO',description:'Cockpit de estabilidade com sinais ilustrativos e agrupamento de ocorrências de teste.'},
    incidents:{label:'Incidentes',icon:'⚠',eyebrow:'SUSTENTAÇÃO / INCIDENTES',description:'Acompanhe ocorrências e prioridades fictícias em uma fila de sustentação.',data:'incidents'},
    requests:{label:'Requisições',icon:'▤',eyebrow:'SUSTENTAÇÃO / REQUISIÇÕES',description:'Explore demandas de exemplo e simule a abertura de uma nova solicitação.',data:'requests'},
    machines:{label:'Máquinas Virtuais',icon:'▱',eyebrow:'INFRAESTRUTURA / MÁQUINAS',description:'Inventário de laboratório inteiramente fictício. Nenhuma máquina é consultada ou administrada.',data:'machines'},
    applications:{label:'Aplicações',icon:'▦',eyebrow:'INFRAESTRUTURA / APLICAÇÕES',description:'Catálogo ilustrativo de aplicações e seus relacionamentos com automações.',data:'applications'},
    monitoring:{label:'Monitoramento',icon:'◈',eyebrow:'GESTÃO / MONITORAMENTO',description:'Exemplo de acompanhamento de indicadores operacionais. Não existe telemetria real.',beta:true},
    indicators:{label:'Indicadores',icon:'▥',eyebrow:'GESTÃO / INDICADORES',description:'Tendências de desempenho geradas apenas a partir de números ilustrativos.',beta:true},
    governance:{label:'Governança',icon:'◇',eyebrow:'GESTÃO / GOVERNANÇA',description:'Princípios e diretrizes conceituais para gerir processos e automações.',beta:true},
    team:{label:'Equipe',icon:'♙',eyebrow:'GESTÃO / EQUIPE',description:'Exemplo de estrutura de chapter e papéis profissionais. Todos os perfis são fictícios.',beta:true}
  };
  const groups = [
    {id:'portfolio',label:'Portfólio',icon:'▣',items:['automations','processes','agents']},
    {id:'support',label:'Sustentação',icon:'◉',items:['operation','incidents','requests']},
    {id:'infra',label:'Infraestrutura',icon:'▦',items:['machines','applications']},
    {id:'management',label:'Gestão (beta)',icon:'◈',items:['monitoring','indicators','governance','team']}
  ];
  const getRows=key=>key==='requests'?[...store.draftRequests,...DEMO.requests]:DEMO[key]||[];
  const statusKind = value => ['Ativa','Publicado','Concluída','Resolvido','Disponível','Online','Ativa','Excelente'].includes(value)?'good':
    ['Em evolução','Em revisão','Piloto','Em análise','Em avaliação','Em andamento','Atenção','Monitorando','Homologação','Média','Manutenção'].includes(value)?'warning':
    ['Alta','Crítica'].includes(value)?'bad':'neutral';
  const badge=value=>`<span class="badge ${statusKind(value)}">${text(value)}</span>`;
  const routeTo = page => {if(!defs[page])page='home';store.page=page;store.search='';store.area='Todas as áreas';store.status='Todos os status';store.drawer=null;closeDrawer();renderNav();renderPage();window.scrollTo(0,0);closeMobile();history.replaceState(null,'',`#${page}`);};
  function renderNav(){
    let html='<div class="nav-label">NAVEGAÇÃO</div><button type="button" data-page="home" class="nav-item '+(store.page==='home'?'active':'')+'"><span class="nav-icon">⌂</span>Visão Geral</button><div class="nav-label">ESPAÇOS DE TRABALHO</div>';
    for(const g of groups){const open=store.expanded.has(g.id);html+=`<div class="nav-group"><button type="button" class="nav-group-head" data-group="${g.id}" aria-expanded="${open}"><span class="nav-icon">${g.icon}</span>${text(g.label)}<span class="caret">⌃</span></button><div class="nav-subitems" ${open?'':'hidden'}>`;
      for(const id of g.items){const d=defs[id];html+=`<button type="button" data-page="${id}" class="nav-item ${store.page===id?'active':''}" ${store.page===id?'aria-current="page"':''}><span class="nav-icon">${d.icon}</span>${text(d.label)}</button>`;}
      html+='</div></div>';
    } $('#nav').innerHTML=html;
  }
  const pageHead=(page,actions='')=>{const d=defs[page];return `<div class="page-head"><div><div class="eyebrow">${d.eyebrow}</div><h1>${text(d.label)}</h1><p>${text(d.description)}</p></div>${actions?`<div class="page-actions">${actions}</div>`:''}</div>${d.beta?'<div class="beta-banner"><strong>◷ EM CONSTRUÇÃO · BETA</strong><span>Esta seção apresenta apenas uma experiência conceitual e dados fictícios.</span></div>':''}`;};
  const metric = (label,value,note,icon='◈',color='')=>`<div class="metric"><div class="metric-top"><span>${text(label)}</span><span class="metric-icon ${color}">${icon}</span></div><div class="metric-value">${text(value)}</div><div class="metric-caption">${text(note)}</div></div>`;
  const metricGrid=cards=>`<div class="metric-grid">${cards.join('')}</div>`;
  const section=(title,caption,right='')=>`<div class="section-heading"><div><h2>${text(title)}</h2><p>${text(caption)}</p></div>${right}</div>`;
  const panel=(title,desc,content,right='')=>`<section class="panel"><div class="panel-head"><div><h2>${text(title)}</h2><p>${text(desc)}</p></div>${right}</div>${content}</section>`;
  const category = (page,title,caption,icon)=>`<button class="feature-card" type="button" data-page="${page}"><span class="feature-icon">${icon}</span><h3>${text(title)}<span class="arrow">→</span></h3><p>${text(caption)}</p></button>`;
  const link=(page,label='Ver detalhes →')=>`<button class="tiny-link" type="button" data-page="${page}">${text(label)}</button>`;
  const progress=(percent,warning=false)=>`<div class="progress ${warning?'amber':''}" role="progressbar" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100"><div class="p-${percent}"></div></div>`;
  const chart=()=>`<div class="chart"><div class="chart-side"><span>30</span><span>20</span><span>10</span><span>0</span></div><div class="chart-area">${DEMO.trends.map(t=>`<div class="chart-col"><div class="bar b-${t.demands}"></div><div class="bar alt b-${t.deliveries}"></div><label>${text(t.month)}</label></div>`).join('')}</div></div><div class="legend"><span><i></i>Demandas simuladas</span><span><i class="alt"></i>Entregas simuladas</span></div>`;
  const health=()=>[['Automações ativas',Math.round(DEMO.automations.filter(x=>x.status==='Ativa').length/DEMO.automations.length*100),'Automações'],['Incidentes resolvidos',Math.round(DEMO.incidents.filter(x=>x.status==='Resolvido').length/DEMO.incidents.length*100),'Incidentes'],['Infraestrutura em operação',Math.round(DEMO.machines.filter(x=>x.status==='Online').length/DEMO.machines.length*100),'Laboratório']].map(([name,pct])=>`<div class="health-row"><div class="health-label"><span>${text(name)}</span><span>${pct}%</span></div>${progress(pct,pct<65)}</div>`).join('');
  const activity=()=>[
    ['INC-104','Alerta de capacidade registrado','Incidente fictício · Tecnologia','11 dez'],
    ['REQ-208','Ambiente de laboratório em atualização','Requisição fictícia · Tecnologia','11 dez'],
    ['INC-101','Análise de fila em andamento','Incidente fictício · Operações','10 dez'],
    ['REQ-204','Checklist técnico em revisão','Requisição fictícia · Tecnologia','10 dez']
  ].map(([id,title,sub,when])=>`<div class="activity"><span class="activity-icon">◇</span><div><strong>${text(title)}</strong><p>${text(id)} · ${text(sub)}</p></div><time>${text(when)}</time></div>`).join('');
  function home(){const active=DEMO.automations.filter(x=>x.status==='Ativa');return `
    <div class="hero"><div><span class="eyebrow">BEM-VINDO AO WORKSPACE · 100% FICTÍCIO</span><h1>Transformando processos.<br>Conectando possibilidades.</h1><p>Explore uma plataforma consultiva de processos e automação, da estratégia à sustentação, com dados criados exclusivamente para esta demonstração.</p><div class="hero-actions"><button class="button primary" data-page="automations">Explorar portfólio <span>→</span></button><button class="button secondary" data-guide="1">Como funciona ↗</button></div></div><div class="hero-insignia" aria-hidden="true">✧</div></div>
    ${metricGrid([metric('Automações cadastradas',DEMO.automations.length,'Portfólio demonstrativo','▣'),metric('Processos mapeados',DEMO.processes.length,'Jornadas fictícias','♧','teal'),metric('Agentes em catálogo',DEMO.agents.length,'Conceitos não executáveis','✧','purple'),metric('Horas estimadas / mês',amount(active.reduce((sum,x)=>sum+x.saved,0)),'Valor exclusivamente ilustrativo','◷','orange')])}
    <div class="panel-grid">${panel('Evolução do portfólio','Últimos 6 períodos · volumes fictícios',chart(),link('indicators','Mais indicadores →'))}${panel('Saúde operacional','Métricas calculadas somente dos exemplos',health(),link('monitoring','Ver monitoramento →'))}</div>
    <div class="panel-grid">${panel('Atividade recente','Eventos fictícios para ilustrar a experiência',`<div class="activity-list">${activity()}</div>`,link('incidents','Abrir incidentes →'))}${panel('Conheça a plataforma','Navegue pelas principais jornadas da demonstração',`<div class="compact-cards"><div class="mini-card"><span class="eyebrow">CATÁLOGOS</span><strong>3</strong><p>Automações, processos e agentes.</p></div><div class="mini-card"><span class="eyebrow">OPERAÇÃO</span><strong>2</strong><p>Incidentes e requisições.</p></div><div class="mini-card"><span class="eyebrow">BASE</span><strong>0</strong><p>Conexões externas.</p></div></div>`)}</div>
    ${section('Explore por área','Cada módulo representa uma jornada consultiva, sem ações reais.')}
    <div class="category-grid">${category('automations','Automações','Catálogo, detalhes e filtros por status e área.','▣')}${category('processes','Processos','Etapas e responsáveis de fluxos fictícios.','♧')}${category('agents','Agentes','Conceitos ilustrativos de inteligência artificial.','✧')}${category('operation','Sustentação','Visão da operação e acompanhamento de filas.','◉')}${category('machines','Infraestrutura','Ativos e dependências demonstrativas.','▦')}${category('governance','Gestão (beta)','Indicadores e princípios de governança.','◈')}</div>`;}
  function operation(){const open=DEMO.incidents.filter(x=>x.status!=='Resolvido');return pageHead('operation',`<button class="button secondary" data-page="incidents">Ver incidentes →</button>`)+
    metricGrid([metric('Automações ativas',DEMO.automations.filter(x=>x.status==='Ativa').length,'Em operação fictícia','▣'),metric('Incidentes em acompanhamento',open.length,'Cenários de laboratório','⚠','orange'),metric('Incidentes resolvidos',DEMO.incidents.length-open.length,'Exemplos concluídos','✓','teal'),metric('Requisições abertas',getRows('requests').filter(x=>x.status!=='Concluída').length,'Inclui simulações nesta aba','▤','purple')])+`<div class="panel-grid">${panel('Saúde da operação','Resumo derivado de registros fictícios',health())}${panel('Pontos de atenção','Cenários que exemplificam a atuação do suporte',`<div class="activity-list">${activity()}</div>`)}</div>`+
    section('Jornadas de sustentação','Escolha uma fila para consultar registros.')+`<div class="category-grid">${category('incidents','Incidentes','Severidade, status e histórico da ocorrência.','⚠')}${category('requests','Requisições','Solicitações e abertura local simulada.','▤')}${category('monitoring','Monitoramento','Sinais e tendências exclusivamente visuais.','◈')}</div>`;}
  function monitoring(){return pageHead('monitoring')+metricGrid([
    metric('Execuções previstas (demo)','1.248','Volume fictício do mês','▤'),metric('Disponibilidade simulada','98,6%','Sem medições externas','◈','teal'),metric('Alertas em análise',DEMO.incidents.filter(x=>x.status==='Em análise').length,'Registros de exemplo','⚠','orange'),metric('Janelas de manutenção','1','Agenda de laboratório inventada','◷','purple')])+`<div class="panel-grid">${panel('Ciclo mensal ilustrativo','Volumes sem relação com qualquer ambiente real',chart())}${panel('Sinais de atenção','Acompanhamento inteiramente simulado',health())}</div><div class="note"><strong>Como interpretar:</strong> este cockpit é apenas uma visualização; não observa robôs, máquinas, filas ou sistemas reais.</div>`;}
  function indicators(){const active=DEMO.automations.filter(x=>x.status==='Ativa');const saved=active.reduce((s,a)=>s+a.saved,0);const mean=active.reduce((s,a)=>s+(a.success||0),0)/active.length;return pageHead('indicators')+
    metricGrid([metric('Horas/mês estimadas',amount(saved),'Hipótese ilustrativa de ganho','◷'),metric('Taxa de sucesso média',`${mean.toFixed(1).replace('.',',')}%`,'Média de valores sintéticos','◈','teal'),metric('Entregas (6 períodos)',DEMO.trends.reduce((s,v)=>s+v.deliveries,0),'Somente dados fictícios','✓','purple'),metric('Processos publicados',DEMO.processes.filter(x=>x.status==='Publicado').length,'Fluxos demonstrativos','♧','orange')])+`<div class="panel-grid">${panel('Demandas x entregas','Evolução sintética · nenhuma ligação com dados reais',chart())}${panel('Dicionário de indicadores','Fórmulas desta demonstração',`<div class="activity-list"><div class="activity"><div><strong>Horas mensais</strong><p>Soma do campo horas estimadas das automações ativas.</p></div></div><div class="activity"><div><strong>Taxa de sucesso</strong><p>Média simples dos percentuais de exemplos ativos.</p></div></div><div class="activity"><div><strong>Processos publicados</strong><p>Contagem de exemplos com status Publicado.</p></div></div></div>`)}</div>`;}
  function governance(){return pageHead('governance')+`<div class="note"><strong>Diretrizes conceituais:</strong> conteúdo editorial da demonstração, não uma política corporativa ou documento normativo.</div>`+section('Princípios de governança','Um modelo de referência fictício para organizar iniciativas.')+`<div class="policy-grid">${[
    ['01','Priorização transparente','Avaliar esforço, impacto, riscos e alinhamento antes de iniciar novas iniciativas.'],
    ['02','Rastreabilidade','Manter identificação, situação, responsável e documentação das soluções.'],
    ['03','Segurança por desenho','Aplicar acesso mínimo, revisão de integrações e segregação de ambientes.'],
    ['04','Sustentação contínua','Definir tratamento de incidentes, responsabilidades e indicadores operacionais.'],
    ['05','Controle de mudanças','Testar alterações, registrar aprovações e preservar versões anteriores.'],
    ['06','Supervisão humana de IA','Avaliar riscos, limitações e revisão dos resultados de agentes antes do uso real.']
  ].map(([n,title,desc])=>`<div class="policy-card"><span>${n}</span><h3>${text(title)}</h3><p>${text(desc)}</p></div>`).join('')}</div><div class="panel panel-spaced"><div class="panel-head"><div><h2>Ciclo de governança demonstrativo</h2><p>Etapas que ilustram uma trajetória de uma iniciativa.</p></div></div><div class="timeline">${['Ideia','Avaliação','Desenho','Validação','Operação','Melhoria'].map((x,i)=>`${i?'<span class="timeline-arrow">→</span>':''}<span class="timeline-step">${i+1}. ${text(x)}</span>`).join('')}</div></div>`;}
  function team(){return pageHead('team')+`<div class="note"><strong>Perfis criados para esta demo:</strong> todos os nomes, times e atribuições são fictícios. Não representam colaboradores reais.</div>`+section('Uma equipe multidisciplinar','Exemplo de papéis complementares dentro de um chapter de processos e automação.')+`<div class="team-grid">${DEMO.team.map(p=>`<div class="member"><span class="member-avatar">${text(p.avatar)}</span><strong>${text(p.name)}</strong><p>${text(p.role)}</p><div class="eyebrow">FOCO</div><div class="small">${text(p.focus)}</div><span class="badge neutral">${text(p.squad)}</span></div>`).join('')}</div>`;}
  const tableCols={
    automations:[['Iniciativa','name'],['Área','area'],['Tecnologia','tech'],['Status','status'],['Responsável','owner'],['Sucesso','success']],
    processes:[['Processo','name'],['Área','area'],['Status','status'],['Responsável','owner'],['Etapas','stepsCount'],['Atualização','updated']],
    agents:[['Agente','name'],['Área','area'],['Tecnologia','tech'],['Status','status'],['Responsável','owner']],
    incidents:[['Ocorrência','name'],['Área','area'],['Severidade','severity'],['Status','status'],['Responsável','owner'],['Data','date']],
    requests:[['Solicitação','name'],['Área','area'],['Tipo','type'],['Status','status'],['Prioridade','priority'],['Data','date']],
    machines:[['Recurso','name'],['Ambiente','environment'],['Status','status'],['CPU ilustrativa','cpu'],['Memória ilustrativa','memory'],['Responsável','owner']],
    applications:[['Aplicação','name'],['Categoria','kind'],['Área','area'],['Status','status'],['Responsável','owner']]
  };
  const getStatus=r=>r.status||'';
  const options=(values,base,selected)=>[base,...new Set(values)].map(v=>`<option value="${text(v)}" ${v===selected?'selected':''}>${text(v)}</option>`).join('');
  const listPage=page=>{const rows=getRows(page),d=defs[page];let extra='';
    if(page==='agents') extra='<div class="note"><strong>Agentes ilustrativos:</strong> as fichas simulam possíveis experiências, mas nenhum modelo de IA, conta ou serviço externo é acionado.</div>';
    if(page==='machines') extra='<div class="note"><strong>Inventário sintético:</strong> os nomes e percentuais são exemplos. Não há IPs, hosts reais, conexões remotas nem ações administrativas.</div>';
    if(page==='requests') extra='<div class="note"><strong>Simule uma abertura:</strong> clique em “Nova solicitação”. Ela aparecerá na lista apenas até esta página ser recarregada.</div>';
    return pageHead(page,`<button type="button" class="button secondary" data-export="${page}">↓ Exportar CSV fictício</button>${page==='requests'?'<button type="button" class="button primary" data-open-form="1">＋ Nova solicitação</button>':''}`)+extra+
    `<div class="context-bar"><p>Catálogo de ${text(d.label.toLowerCase())} · registros inteiramente fictícios</p><div class="context-chips"><span class="chip"><b>${rows.length}</b> registros de exemplo</span><span class="chip">Sem conexão externa</span></div></div>
    <div class="toolbar"><label class="search-box"><span>⌕</span><input id="search" type="search" placeholder="Buscar por nome, ID, área..." aria-label="Buscar registros" value="${text(store.search)}"></label><select id="area-filter" class="filter-select" aria-label="Filtrar por área">${options(rows.map(x=>x.area).filter(Boolean),'Todas as áreas',store.area)}</select><select id="status-filter" class="filter-select" aria-label="Filtrar por status">${options(rows.map(getStatus),'Todos os status',store.status)}</select><button class="button small-button" type="button" data-clear="1">Limpar filtros</button><span class="toolbar-count" id="table-count"></span></div>
    <div class="table-shell"><div class="table-scroll"><table><thead><tr>${tableCols[page].map(([label])=>`<th scope="col">${text(label)}</th>`).join('')}<th scope="col">Detalhes</th></tr></thead><tbody id="rows-body"></tbody></table></div><div class="table-footer"><span>Conteúdo de portfólio · modo demonstrativo</span><span id="table-footer-count"></span></div></div>`;
  };
  function filtered(page){const q=store.search.toLocaleLowerCase('pt-BR').trim();return getRows(page).filter(row=>(!q||Object.values(row).filter(v=>typeof v==='string'||typeof v==='number').some(v=>String(v).toLocaleLowerCase('pt-BR').includes(q)))&&(store.area==='Todas as áreas'||row.area===store.area)&&(store.status==='Todos os status'||row.status===store.status));}
  function formatCell(key,row){const value=row[key];if(key==='name')return `<div class="cell-primary">${text(value)}</div><div class="cell-sub mono">${text(row.id)}</div>`;if(['status','severity','priority'].includes(key))return badge(value);if(key==='success')return value===null?'<span class="muted">—</span>':`${String(value).replace('.',',')}%`;if(['cpu','memory'].includes(key))return `<span class="mono">${value}%</span>`;return text(value??'—');}
  function renderRows(){const page=store.page;if(!tableCols[page])return;const rows=filtered(page);const body=$('#rows-body');if(!body)return;body.innerHTML=rows.length?rows.map(row=>`<tr>${tableCols[page].map(([,key])=>`<td>${formatCell(key,row)}</td>`).join('')}<td><button type="button" class="table-action" data-detail="${text(page)}" data-id="${text(row.id)}" aria-label="Ver detalhes de ${text(row.name)}">Explorar →</button></td></tr>`).join(''):`<tr><td colspan="${tableCols[page].length+1}"><div class="empty-state"><strong>Nenhum registro encontrado.</strong>Altere os filtros ou limpe a busca para continuar.</div></td></tr>`;
    $('#table-count').textContent=`${rows.length} de ${getRows(page).length} registros`;$('#table-footer-count').textContent=`Exibindo ${rows.length}`;
  }
  function renderPage(){const main=$('#main'),page=store.page;$('#crumb').textContent=defs[page].label;document.title=`${defs[page].label} | NEXO Demo`;
    if(page==='home')main.innerHTML=home();else if(tableCols[page])main.innerHTML=listPage(page);else if(page==='operation')main.innerHTML=operation();else if(page==='monitoring')main.innerHTML=monitoring();else if(page==='indicators')main.innerHTML=indicators();else if(page==='governance')main.innerHTML=governance();else if(page==='team')main.innerHTML=team();
    if(tableCols[page])renderRows();
  }
  function detail(page,id){const row=getRows(page).find(r=>r.id===id);if(!row)return;lastFocused=document.activeElement;const drawer=$('#detail-drawer');$('#drawer-body').innerHTML=`<div class="drawer-meta">${text(row.id)} · ${text(defs[page].label)} · registro fictício</div><h2 id="drawer-title">${text(row.name)}</h2>${badge(row.status)}<div class="drawer-intro">${text(row.description)}</div><div class="drawer-section"><h3>Ficha consultiva</h3>${[['Área',row.area],['Responsável',row.owner],['Situação',row.status],['Tecnologia',row.tech],['Frequência',row.frequency],['Execução prevista',row.execution],['Sistema ilustrativo',row.system],['Prioridade',row.priority],['Severidade',row.severity],['Tipo',row.type],['Data',row.date],['Última atualização',row.updated],['Ambiente',row.environment],['Função',row.kind],['Modelo',row.model],['Risco / ressalva',row.risk],['CPU ilustrativa',row.cpu!=null?`${row.cpu}%`:null],['Memória ilustrativa',row.memory!=null?`${row.memory}%`:null],['Taxa ilustrativa',row.success!=null?`${row.success}%`:null],['Horas estimadas/mês',row.saved!=null?`${row.saved} h`:null]].filter(([,v])=>v!==undefined&&v!==null).map(([k,v])=>`<div class="kv"><span>${text(k)}</span><span>${text(v)}</span></div>`).join('')}</div>
    ${row.steps?.length?`<div class="drawer-section"><h3>Etapas ilustrativas</h3><ol class="drawer-list">${row.steps.map((s,i)=>`<li>${i+1}. ${text(s)}</li>`).join('')}</ol></div>`:''}
    ${row.skills?.length?`<div class="drawer-section"><h3>Possibilidades demonstradas</h3><ul class="drawer-list">${row.skills.map(s=>`<li>◇ ${text(s)}</li>`).join('')}</ul></div>`:''}
    ${row.applications?.length?`<div class="drawer-section"><h3>Aplicações associadas (fictícias)</h3><ul class="drawer-list">${row.applications.map(s=>`<li>${text(s)}</li>`).join('')}</ul></div>`:''}
    ${row.related?.length?`<div class="drawer-section"><h3>Automações associadas (fictícias)</h3><ul class="drawer-list">${row.related.map(s=>`<li>${text(s)} · ${text(DEMO.automations.find(x=>x.id===s)?.name||'')}</li>`).join('')}</ul></div>`:''}
    <div class="drawer-hint">ℹ️ Esta ficha existe somente para apresentar a experiência de consulta. Nenhum dado é recuperado de uma empresa, conta, base ou servidor real.</div>`;
    $('#drawer-scrim').hidden=false;drawer.hidden=false;$('#close-drawer').focus();store.drawer=id;
  }
  function closeDrawer(){const open=!$('#detail-drawer').hidden;$('#detail-drawer').hidden=true;$('#drawer-scrim').hidden=true;store.drawer=null;if(open&&lastFocused?.isConnected)lastFocused.focus();}
  function openForm(){lastFocused=document.activeElement;$('#modal-backdrop').hidden=false;$('#req-title').focus();}
  function closeForm(){const open=!$('#modal-backdrop').hidden;$('#modal-backdrop').hidden=true;if(open&&lastFocused?.isConnected)lastFocused.focus();}
  let toastTimer;function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),4500);}
  function guide(){toast('Explore os menus laterais, use os filtros, abra fichas e simule uma requisição. Todos os dados são fictícios e nenhuma conexão externa é feita.');}
  function closeMobile(){$('#sidebar').classList.remove('open');$('#mobile-scrim').hidden=true;$('#menu-toggle').setAttribute('aria-expanded','false');}
  function exportCsv(page){
    if(!tableCols[page])return;
    const rows=filtered(page),keys=['id',...tableCols[page].map(([,k])=>k),'description'];
    const field=value=>{let raw=String(value??'');if(/^\s*[=+@\-\t\r]/.test(raw))raw="'"+raw;return '"'+raw.replace(/"/g,'""')+'"';};
    const csv=[keys.map(field).join(';'),...rows.map(r=>keys.map(k=>field(r[k])).join(';'))].join('\r\n');
    const blob=new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob);
    const a=document.createElement('a');a.href=url;a.download=`nexo-demo-${page}.csv`;document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);toast(`${rows.length} registros fictícios preparados em CSV.`);
  }

  document.addEventListener('click',e=>{const group=e.target.closest('[data-group]');if(group){const id=group.dataset.group;store.expanded.has(id)?store.expanded.delete(id):store.expanded.add(id);renderNav();return;}
    const page=e.target.closest('[data-page]');if(page){routeTo(page.dataset.page);return;}
    const record=e.target.closest('[data-detail]');if(record){detail(record.dataset.detail,record.dataset.id);return;}
    const exportButton=e.target.closest('[data-export]');if(exportButton){exportCsv(exportButton.dataset.export);return;}
    if(e.target.closest('[data-open-form]')){openForm();return;}
    if(e.target.closest('[data-guide]')){guide();return;}
    if(e.target.closest('[data-clear]')){store.search='';store.area='Todas as áreas';store.status='Todos os status';renderPage();return;}
  });
  document.addEventListener('input',e=>{if(e.target.id==='search'){store.search=e.target.value;renderRows();}});
  document.addEventListener('change',e=>{if(e.target.id==='area-filter'){store.area=e.target.value;renderRows();}if(e.target.id==='status-filter'){store.status=e.target.value;renderRows();}});
  $('#menu-toggle').addEventListener('click',()=>{const open=$('#sidebar').classList.toggle('open');$('#mobile-scrim').hidden=!open;$('#menu-toggle').setAttribute('aria-expanded',String(open));});
  $('#mobile-scrim').addEventListener('click',closeMobile);$('#close-drawer').addEventListener('click',closeDrawer);$('#drawer-scrim').addEventListener('click',closeDrawer);
  $('#close-modal').addEventListener('click',closeForm);$('#cancel-modal').addEventListener('click',closeForm);$('#help-button').addEventListener('click',guide);
  $('#modal-backdrop').addEventListener('click',e=>{if(e.target===$('#modal-backdrop'))closeForm();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#modal-backdrop').hidden)closeForm();else if(!$('#detail-drawer').hidden)closeDrawer();else closeMobile();}
    const dialog=!$('#modal-backdrop').hidden?$('.modal'):!$('#detail-drawer').hidden?$('#detail-drawer'):null;
    if(e.key==='Tab'&&dialog){const focusable=$$('button:not([disabled]),input,select,textarea,a[href]',dialog).filter(x=>!x.closest('[hidden]'));if(!focusable.length)return;const first=focusable[0],last=focusable[focusable.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}
  });
  $('#request-form').addEventListener('submit',e=>{e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;const vals=new FormData(form);const name=String(vals.get('title')).trim();if(!name)return;const next=Math.max(300,...store.draftRequests.map(r=>Number(r.id.split('-')[1])||0))+1;store.draftRequests.unshift({id:`SIM-${next}`,name,area:String(vals.get('area')),type:String(vals.get('type')),status:'Em avaliação',priority:'Média',owner:'Visitante (simulação)',date:'Simulação atual',description:String(vals.get('note')).trim()||'Registro criado localmente para demonstrar o fluxo de solicitações.'});form.reset();closeForm();store.search='';store.area='Todas as áreas';store.status='Todos os status';renderPage();toast('Solicitação fictícia criada apenas nesta aba. Recarregue a página para descartá-la.');});
  window.addEventListener('hashchange',()=>routeTo(location.hash.slice(1)));
  routeTo(location.hash.slice(1)||'home');
})();
