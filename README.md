# Chapter Processos & Automação

**Plataforma digital de governança, processos e automação**  

> Da necessidade de centralizar informações dispersas à construção de uma experiência integrada para consultar automações, processos, aplicações, infraestrutura e indicadores.

## Sobre o projeto

O **Chapter Processos & Automação** é uma plataforma web desenvolvida para reunir, organizar e relacionar informações do ecossistema de processos e automações. A solução nasceu da necessidade de reduzir a fragmentação de dados entre diferentes ferramentas, dar visibilidade ao portfólio e apoiar a governança e a sustentação das iniciativas.

Este repositório apresenta uma **versão demonstrativa para fins de portfólio profissional**. A experiência pública deve utilizar dados fictícios ou anonimizados e não deve depender de serviços, credenciais ou endpoints internos.

## O problema

Informações sobre automações, processos, responsáveis, aplicações, ambientes e resultados operacionais costumam estar distribuídas entre listas, planilhas, ferramentas de atendimento e documentos. Isso dificulta encontrar contexto, identificar relações e acompanhar indicadores em uma visão única.

## A solução

Uma interface web responsiva que conecta essas dimensões por meio de uma experiência consultiva, com navegação por módulos, filtros, páginas de detalhe, indicadores e relações entre entidades.

### Módulos desenvolvidos na plataforma original

| Área | Objetivo |
| --- | --- |
| **Visão Geral** | Apresentar uma visão resumida do ecossistema. |
| **Portfólio > Automações** | Consultar iniciativas de automação e seus detalhes. |
| **Portfólio > Processos** | Organizar informações funcionais e de processos. |
| **Portfólio > Agentes** | Separar iniciativas classificadas como IA. |
| **Sustentação** | Consultar informações operacionais, incidentes e requisições. |
| **Infraestrutura > Máquinas Virtuais** | Relacionar ambientes e recursos às automações. |
| **Infraestrutura > Aplicações** | Consultar inventário de aplicações e vínculos com automações. |
| **Gestão (beta)** | Explorar monitoramento, indicadores, governança e outras visões em evolução. |

> A disponibilidade de cada módulo na demonstração pública depende do conteúdo efetivamente incluído no arquivo publicado. Integrações corporativas podem estar desabilitadas ou substituídas por dados demonstrativos.

## Principais características

- Navegação responsiva com menu organizado por áreas.
- Cards, tabelas, filtros e páginas de detalhamento.
- Relacionamento entre automações, aplicações e infraestrutura por identificadores consistentes.
- Visualizações gerenciais de produtividade, volume, processamento e exceções.
- Separação entre indicadores consolidados e registros transacionais.
- Atualização centralizada das fontes na arquitetura interna.
- Evolução incremental com versionamento e registro de alterações.

## Arquitetura da solução original

A plataforma foi concebida com uma camada de apresentação web e integrações corporativas:

```text
Microsoft Lists / SharePoint / Excel / outras fontes autorizadas
                         |
                    Power Automate
                         |
                    Respostas JSON
                         |
                 Interface HTML/CSS/JS
                         |
             Visões, filtros e relacionamentos
```

A versão pública **não deve executar fluxos corporativos**. Seu propósito é demonstrar a experiência de navegação, os conceitos de arquitetura e as capacidades desenvolvidas.

## Tecnologias e conceitos

- **Frontend:** HTML, CSS e JavaScript.
- **Integração corporativa:** Power Automate e APIs/JSON.
- **Fontes utilizadas na solução interna:** Microsoft Lists, SharePoint, Excel e sistemas corporativos autorizados.
- **Transformação de dados:** Power Query e consolidação de indicadores.
- **Modelagem:** processos, automações, aplicações, responsáveis e infraestrutura.
- **Experiência:** interfaces responsivas, navegação contextual e visualizações gerenciais.
- **Publicação da demonstração:** GitHub e Vercel.

## Evolução do projeto

O desenvolvimento foi conduzido de maneira incremental: estruturação do portfólio, integração de fontes, detalhamento das automações, relacionamentos com aplicações e ambientes, e construção de visões gerenciais. A área de Gestão possui funcionalidades em evolução e é sinalizada como **beta**.

## Competências demonstradas

- Levantamento de necessidades e desenho de solução.
- Modelagem de dados e integração entre sistemas.
- Automação de fluxos e transformação de dados.
- Desenvolvimento frontend e experiência do usuário.
- Construção de indicadores para governança e tomada de decisão.
- Evolução incremental, validação e documentação técnica.

## Autoria

**Tiago Silva**  
Lead Chapter Processos & Automação


## Aviso

Este repositório é uma **demonstração profissional**. Não representa um produto oficial da organização, não concede acesso a ambientes corporativos e não deve conter informações confidenciais. Marcas e nomes de terceiros, quando mencionados, pertencem a seus respectivos titulares.
