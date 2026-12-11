# Chapter Processos & Automação

**Plataforma digital de governança, processos e automação**  
**Projeto de portfólio profissional | Tiago Silva**

> Da necessidade de centralizar informações dispersas à construção de uma experiência integrada para consultar automações, processos, aplicações, infraestrutura e indicadores.

## Sobre o projeto

O **Chapter Processos & Automação** é uma plataforma web concebida para reunir, organizar e relacionar informações do ecossistema de processos e automações. A solução nasceu da necessidade de reduzir a fragmentação de dados entre ferramentas, dar visibilidade ao portfólio e apoiar a governança e a sustentação das iniciativas.

Este repositório apresenta uma **versão demonstrativa independente**, criada para o portfólio profissional. Os dados são fictícios, e a demonstração não depende de serviços corporativos, credenciais ou endpoints internos.

## O desafio

Informações sobre automações, processos, responsáveis, aplicações, ambientes e resultados operacionais costumam estar distribuídas entre listas, planilhas, ferramentas de atendimento e documentos. Essa dispersão dificulta encontrar contexto, compreender relacionamentos e acompanhar indicadores em uma visão única.

## A solução

Uma interface web responsiva, organizada por módulos, que permite explorar catálogos, filtros, páginas de detalhes, indicadores e relações entre entidades. A demonstração foi reconstruída para ilustrar a experiência da plataforma original sem expor dados ou conexões corporativas.

## Explore a demonstração

A versão pública inclui **13 páginas demonstrativas**, distribuídas pelas seguintes áreas:

| Área | O que demonstra |
| --- | --- |
| **Visão Geral** | Dashboard com indicadores e gráficos. |
| **Portfólio > Automações** | Catálogo de iniciativas, filtros e detalhes. |
| **Portfólio > Processos** | Fluxos e etapas dos processos. |
| **Portfólio > Agentes** | Exemplos de iniciativas de inteligência artificial. |
| **Sustentação** | Visões de operação, incidentes e requisições. |
| **Infraestrutura** | Máquinas virtuais, aplicações e seus relacionamentos. |
| **Gestão (beta)** | Monitoramento, indicadores, governança e equipe. |

A demonstração inclui navegação responsiva, exportação CSV e simulação local de solicitações. **Nenhuma operação demonstrativa envia dados a sistemas reais.**

## Principais características

- Navegação responsiva com menu organizado por áreas.
- Cards, tabelas, filtros e páginas de detalhamento.
- Relacionamentos ilustrativos entre automações, aplicações e infraestrutura.
- Indicadores gerenciais de produtividade, volume, processamento e exceções.
- Separação entre visões consolidadas e registros transacionais.
- Dados locais fictícios para explorar a experiência sem autenticação corporativa.
- Evolução incremental do projeto original, com versionamento e registro de alterações.

## Arquitetura: solução original x demonstração

### Solução original (ambiente interno)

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

A arquitetura interna utiliza atualização centralizada das fontes e relacionamentos entre entidades para apoiar a consulta e a governança.

### Demonstração pública (este repositório)

```text
Dados fictícios locais
         |
  HTML / CSS / JavaScript
         |
  Navegação, filtros e indicadores
         |
     Hospedagem estática
```

**Não há conexão com SharePoint, Power Automate, APIs corporativas ou ambientes internos.** A versão pública demonstra a experiência de uso, não a operação dos sistemas originais.

## Tecnologias e conceitos

- **Frontend:** HTML, CSS e JavaScript.
- **Arquitetura interna:** Power Automate e contratos JSON.
- **Fontes internas:** Microsoft Lists, SharePoint, Excel e outras fontes autorizadas.
- **Transformação de dados:** Power Query e consolidação de indicadores.
- **Modelagem:** processos, automações, aplicações, responsáveis e infraestrutura.
- **UX/UI:** navegação contextual, componentes responsivos e visualizações gerenciais.
- **Publicação da demonstração:** GitHub e Vercel.

## Executar localmente

1. Extraia os arquivos do pacote demonstrativo para uma pasta.
2. Confirme que o arquivo **`index.html`** está na raiz do projeto.
3. Abra `index.html` no navegador. Se preferir servir o conteúdo por HTTP, execute na pasta:

```bash
python -m http.server 8080 --bind 127.0.0.1
```

4. Acesse `http://127.0.0.1:8080`.

Mantenha os arquivos auxiliares e seus caminhos relativos conforme a estrutura do pacote.

## Publicar no GitHub e Vercel

1. Crie um repositório dedicado **somente à versão demonstrativa**.
2. Envie os arquivos extraídos, incluindo `index.html` e este `README.md`, para a raiz do repositório (ou ajuste o diretório raiz da implantação).
3. Importe o repositório na Vercel.
4. Configure-o como site estático; não é necessária uma etapa de build se os arquivos já estiverem prontos.
5. Faça o deploy e teste a página inicial, os menus, filtros e páginas de detalhe.

Se surgir `404 NOT_FOUND`, confirme o repositório selecionado, a pasta raiz e a presença de `index.html` no commit publicado.

## Segurança e privacidade

A demonstração foi preparada com estas premissas:

- Dados **100% fictícios**.
- Ausência de tokens, credenciais, URLs de gatilhos e APIs corporativas.
- Ausência de conexões com sistemas internos e de acesso administrativo.
- Funcionamento inteiramente local/estático.
- Política de segurança de conteúdo restritiva.

Antes de cada publicação, revise também o histórico Git, comentários, arquivos auxiliares e configurações. **Não publique a versão corporativa original no mesmo repositório.**

## Evolução do projeto

A construção original ocorreu de forma incremental: estruturação do portfólio, integração de fontes, detalhamento das automações, relacionamentos com aplicações e ambientes e criação de visões gerenciais. A área de **Gestão (beta)** representa funcionalidades em evolução.

A versão pública foi concebida separadamente para demonstrar essas capacidades com segurança, sem afirmar que simulações locais representam dados ou operações reais.

## Competências demonstradas

- Levantamento de necessidades e desenho de soluções digitais.
- Modelagem de dados e integração entre sistemas.
- Automação de fluxos e transformação de dados.
- Desenvolvimento frontend e experiência do usuário.
- Construção de indicadores para governança e tomada de decisão.
- Evolução incremental, validação e documentação técnica.
- Separação entre ambientes corporativos e demonstrações públicas seguras.

## Autoria

**Tiago Silva**  
**Lead Chapter Processos & Automação**

## Aviso

Este repositório é uma **demonstração profissional**. Não representa um produto oficial da organização, não concede acesso a ambientes corporativos e não contém dados operacionais reais. Marcas e nomes de terceiros, quando mencionados, pertencem a seus respectivos titulares.
