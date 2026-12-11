# NEXO Studio — Processos & Automação (demonstração pública)

Demonstração independente de um portal consultivo para portfólio profissional. O projeto utiliza identidade fictícia **NEXO Studio**, dados sintéticos e navegação interativa para exemplificar a gestão de processos, automações, agentes, sustentação, infraestrutura e governança.

**Não é a aplicação corporativa original.** Foi reconstruído como site estático independente, sem copiar cadastros internos, nomes de colaboradores, endereços, tokens, contas de serviço ou rotas de integrações. Não existe conexão com sistemas corporativos ou externos.

## Explorar a plataforma

- **Visão Geral:** KPIs calculados dos dados fictícios, saúde operacional, evolução e visão do portfólio.
- **Portfólio:** listas de Automações, Processos e Agentes, pesquisa, filtros e detalhes interativos.
- **Sustentação:** cockpit de Operação, Incidentes e Requisições com visualização por status e prioridades.
- **Infraestrutura:** inventário fictício de Máquinas Virtuais e Aplicações, com relações de dependência demonstrativas.
- **Gestão (beta):** Monitoramento, Indicadores, Governança e Equipe, com selo de funcionalidade em construção.
- **Simulação:** criar uma requisição somente na memória da página, exportar CSV sintético, inspecionar registros e limpar filtros.

O botão “Nova solicitação” **não envia informações** e não cria registros externos. A requisição simulada é descartada ao recarregar a página.

## Executar localmente

Opção simples: abrir `index.html` no navegador. Para testar a mesma experiência de servidor estático:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Visitar `http://127.0.0.1:8000`. Nenhuma instalação de pacotes é necessária.

## Publicar no GitHub e Vercel

1. Crie um repositório **novo e público**, contendo **somente os arquivos desta pasta**: `index.html`, `styles.css`, `data.js`, `app.js`, `vercel.json` e `README.md`.
2. Faça o commit dos arquivos, sem incluir HTML, imagens, planilhas, links ou backups do ambiente corporativo.
3. No Vercel, selecione **Add New → Project**, importe esse repositório.
4. Framework Preset: **Other**; Root Directory: raiz; **Build Command: vazio**; **Output Directory: vazio/padrão**. Inicie o deploy.
5. Valide pelo navegador se as seções funcionam, se a aba Network não registra solicitações a APIs e se os cabeçalhos de segurança são aplicados.

O `vercel.json` aplica CSP restritiva, proíbe iframes, acessos de rede via JavaScript e submissões de formulários. O site não usa bibliotecas/CDNs externas, analytics, APIs, cookies, sessões, autenticação, armazenamento persistente ou env vars.

## Estrutura

```text
chapter-demo/
├── index.html    # Estrutura e acessibilidade
├── styles.css    # Layout responsivo e design system
├── data.js       # TODOS os dados são sintéticos
├── app.js        # Navegação e interações no navegador
├── vercel.json   # Cabeçalhos de segurança no deploy
└── README.md     # Documentação
```

## Limites e segurança

- Esta versão **não executa automações**, não administra robôs/servidores, não consulta aplicações reais e não comunica com nenhum endpoint.
- Qualquer novo recurso, imagem, script, plugin ou integração incorporado posteriormente deve passar por uma nova revisão de segurança antes de publicação.
- Os nomes, métricas, IDs e eventos apresentados são exemplos criados para esta demonstração e **não representam resultados reais de uma organização**.
- A versão interna original, suas planilhas e a documentação que contenha dados corporativos **não devem fazer parte deste repositório**.

Projeto demonstrativo para portfólio de produto, automação, governança, UX e desenvolvimento front-end.
