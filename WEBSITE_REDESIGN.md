# Website Redesign Specification

## 1. Objetivo e contexto

Redesenhar o site pessoal de Rodrigo Santos da Silva, professor de Informática no IFAL Campus Piranhas e doutorando em Ciência da Computação no DCC/UFMG. Transformar a página em um portfólio acadêmico contemporâneo que integre pesquisa, ensino, publicações, software científico e trajetória profissional.

Direção conceitual: **Computational Academic Portfolio**, combinando Academic Minimalist, Bento Grid e AI Research Portfolio, com referências discretas à identidade retrô-computacional existente.

Este documento é uma especificação de intenção, não uma descrição verificada do código atual. Foi elaborado com base nas capturas da página inicial. O agente deve validar a estrutura real do repositório antes de implementar.

## 2. Instruções ao agente

- Leia as instruções existentes no repositório (AGENTS.md, CLAUDE.md ou equivalentes), README, package.json, configuração Astro, rotas, layouts, componentes, estilos e fontes de conteúdo.
- Verifique o estado do Git e preserve alterações locais não relacionadas. Não execute operações destrutivas nem publique alterações remotamente sem autorização.
- Identifique a implementação existente de internacionalização, temas, publicações, métricas, navegação e deploy. Reutilize-a quando adequada.
- Faça um inventário das páginas, dados e funcionalidades atuais; apresente um plano breve e prossiga com a implementação incremental.
- Preserve URLs existentes sempre que possível; se houver mudança indispensável, implemente redirecionamentos compatíveis com o ambiente de hospedagem.
- Não substitua conteúdo factual por exemplos, não invente artigos, disciplinas, métricas, vínculos ou links. Use dados reais do repositório; omita informações indisponíveis e registre pendências.
- Não reescreva o projeto inteiro nem introduza dependências sem necessidade demonstrável.
- Ao concluir, execute os comandos de validação disponíveis e reporte arquivos alterados, decisões, testes e limitações.

## 3. Diagnóstico visual

| Observação nas capturas | Proposta |
|---|---|
| Grandes blocos de azul-petróleo, marrom e cinza escuro | Unificar superfícies e utilizar cores saturadas como acentos |
| Ilustração de computadores ocupa grande parte da primeira dobra | Reduzir a altura do hero e integrar ilustração contextual |
| Navegação por três cards visualmente semelhantes | Criar hierarquia modular com diferentes níveis de destaque |
| Sobre mim com fundo marrom e texto denso | Integrar fotografia, biografia curta e vínculos institucionais |
| Publicações com aparência de listagem bibliográfica simples e espaço lateral ocioso | Criar layout editorial responsivo, com metadados e ações |
| Indicadores bibliométricos isolados no final da página | Integrá-los de forma discreta à produção científica |
| Foco maior no histórico de publicações do que na pesquisa atual | Introduzir seção de pesquisa e projetos |

Preservar a identidade cromática, o caráter pessoal, a fotografia, os links acadêmicos, a navegação bilíngue e o acesso direto às disciplinas.

## 4. Design system

### 4.1. Paleta sugerida

| Token | Dark | Light (proposta) | Uso |
|---|---|---|---|
| background | #0D151B | #F5F8F9 | Fundo geral |
| surface | #17252D | #FFFFFF | Cards |
| surface-alt | #1C3945 | #E8F0F3 | Superfícies secundárias |
| text | #E8F0F2 | #16252D | Texto principal |
| muted | #9DAEB8 | #465C68 | Texto secundário |
| border | #2B3C46 | #CCD9DF | Divisores |
| research | #8ED5DB | #176773 | Pesquisa e tecnologia |
| publications | #F4B95F | #815000 | Publicações |
| teaching | #ED9278 | #A23E29 | Ensino |

Cores claras de acento propostas para uso textual; fundos de badges podem usar variações suaves. Validar contraste real de todas as combinações. Utilizar CSS custom properties sem espalhar hexadecimais pelos componentes. Não usar cores como único indicador semântico.

### 4.2. Tipografia e escala

- Títulos: Space Grotesk; texto: Inter; código e metadados técnicos: JetBrains Mono. Reutilizar fontes existentes caso produzam resultado equivalente com menor custo.
- Fontes de fallback de sistema. Preferir fontes locais/subsets e evitar carregar pesos desnecessários.
- H1: clamp(2rem, 4vw, 3.5rem); H2: 1.75–2.25rem; corpo: 1rem–1.125rem; line-height de leitura: 1.6.
- Largura de texto longo: aproximadamente 65–75 caracteres por linha.
- Espaçamento baseado em múltiplos de 4/8px; seções com 48–96px de espaçamento vertical adaptável.
- Container central de aproximadamente 1120–1200px; padding horizontal de 16–32px.
- Cards com borda discreta, raio de 12–16px e pouca ou nenhuma sombra. Evitar glassmorphism excessivo, gradientes chamativos e estética de dashboard corporativo.

### 4.3. Temas e estados

- Modo escuro e claro concebidos separadamente, respeitando preferência de sistema e seleção persistida.
- Evitar flash de tema incorreto durante carregamento.
- Padronizar hover, active, focus-visible, disabled e estados vazios.
- Preferir ícones lineares consistentes (Lucide ou biblioteca existente); não utilizar emojis como ícones de interface.

## 5. Arquitetura de informação

Navegação proposta: Início | Pesquisa | Publicações | Ensino | Projetos | Currículo/Sobre | Idioma | Tema.

Rotas indicativas, não obrigatórias: `/`, `/research/`, `/publications/`, `/teaching/`, `/projects/`, `/cv/`. Adaptar aos caminhos e convenções de idioma existentes. Manter equivalência entre português e inglês, incluindo metadados e navegação. Preservar links antigos.

## 6. Página inicial

Ordem proposta:

1. Header compacto com nome/marca, navegação, idioma e tema.
2. Hero com identidade, vínculos, proposta de pesquisa e ações principais.
3. Bento Grid com Pesquisa, Publicações, Ensino e Projetos.
4. Sobre mim e vínculos institucionais.
5. Linhas de pesquisa.
6. Publicações selecionadas e indicadores bibliométricos.
7. Disciplinas e projetos em destaque (se existirem dados suficientes).
8. Atualizações acadêmicas (opcional, somente se houver conteúdo mantido).
9. Footer com contatos, links e informações existentes.

### 6.1. Hero

Layout desktop em duas colunas, aproximadamente 60/40, texto à esquerda e visualização à direita. Em mobile, empilhar conteúdo e reduzir/omitir a visualização decorativa se necessário.

Conteúdo sugerido, sujeito à revisão factual:

- Eyebrow: Professor e pesquisador.
- H1: Rodrigo Santos da Silva.
- Subtítulo: Inteligência Artificial, Sistemas Multiagentes e Aprendizado por Reforço.
- Vínculos: IFAL Campus Piranhas / DCC-UFMG.
- CTA primário: Conheça minha pesquisa.
- CTA secundário: Currículo Lattes.
- Links sociais: preservar Google Scholar, Lattes, ResearchGate, LinkedIn, GitHub, ORCID e Email, com nomes acessíveis; evitar excesso de botões de mesmo peso visual.

### 6.2. Visualização do hero

Preferência: SVG animado leve representando veículos/agentes em uma interseção ou rede de comunicação. Elementos: vias, agentes em cores da paleta, trajetórias discretas, linhas de comunicação e pulsos de mensagens. Trata-se de uma ilustração conceitual, não uma simulação científica validada.

Alternativa: grafo de agentes com nós e conexões animadas. Preservar referências à computação retrô em pequenos elementos, sem fazer da ilustração atual o centro da página.

Requisitos: fallback estático, ausência de dependência de WebGL, respeito a prefers-reduced-motion, pausa fora da viewport e ausência de interferência com links. Se a animação durar continuamente, disponibilizar mecanismo de pausa acessível.

### 6.3. Bento Grid

Quatro módulos: Pesquisa, Publicações, Ensino, Projetos. Pesquisa pode ocupar maior área no desktop, sem prejudicar a visibilidade de Ensino. Cada módulo possui título, descrição curta, ícone/mini-ilustração e destino claro. Usar ciano para pesquisa/software, amarelo para publicações e coral para ensino.

Desktop: grid de 2–3 colunas com variação moderada de spans. Mobile: uma coluna e ordem semântica consistente. Não aninhar controles interativos dentro de um card-link.

### 6.4. Sobre mim

Fotografia existente com recorte consistente e sem distorção. Biografia objetiva, vínculos institucionais, interesses e link para currículo. Evitar grandes fundos coloridos.

Texto sugerido: Sou professor de Informática no Instituto Federal de Alagoas e doutorando em Ciência da Computação na Universidade Federal de Minas Gerais. Minha pesquisa investiga como agentes inteligentes podem aprender, comunicar-se e cooperar em ambientes complexos, com ênfase em sistemas de transporte inteligentes.

Preservar também o histórico em educação, saúde e engenharia de software, sem confundir áreas de produção anterior com a linha central atual.

## 7. Pesquisa

Criar seção/página dedicada, distinguindo linhas atuais, problemas científicos e projetos. Sugestões de agrupamento:

- Multi-Agent Reinforcement Learning (MARL): políticas cooperativas e treinamento centralizado com execução descentralizada (CTDE).
- Intelligent Transportation Systems (ITS): veículos conectados e autônomos, negociação de manobras, segurança e comunicação V2X.
- Inverse Reinforcement Learning (IRL): inferência de recompensas a partir de demonstrações, como linha complementar.

Cada item: descrição curta, tópicos técnicos, trabalhos/projetos relacionados quando verificados. Evitar publicar hipóteses inéditas ou resultados não autorizados. Utilizar diagramas SVG originais e figuras científicas com autorização/licença apropriada, em vez de imagens genéricas de banco.

## 8. Publicações

- Página completa com busca por título/autores e filtros por ano, tipo e tema, conforme disponibilidade dos metadados.
- Ordenação cronológica decrescente por padrão, com possibilidade de mudar se útil.
- Destaque para o nome do autor Rodrigo nas listas, preservando autoria e ordem originais.
- Cada publicação: título, autores, venue, ano, tipo e ações DOI/PDF/BibTeX/Resumo/Código quando os dados existirem.
- Cópia de BibTeX com feedback acessível e tratamento de falhas.
- Resumos expansíveis sem obrigar navegação externa, quando houver texto disponível e autorizado.
- Miniaturas opcionais apenas para figuras reais ou diagramas autorais identificados. Não associar imagens genéricas ao conteúdo dos artigos.
- Seleção editorial na home: priorizar representatividade da pesquisa atual, não apenas número de citações; manter configuração explícita de destaque.
- Indicadores Scholar: citações, índice h, índice i10, data de atualização e link para o perfil. Não apresentar os valores das capturas como valores atuais sem verificação. Reutilizar fonte de dados existente e garantir fallback caso indisponível.

## 9. Ensino

Área com identidade própria, navegação eficiente e conteúdo de fácil manutenção.

- Listagem de disciplinas reais, com curso, período ou semestre, descrição e acesso aos materiais.
- Página de disciplina com ementa, cronograma, aulas, slides, exercícios, referências, códigos e projetos, conforme disponibilidade.
- Permitir organização por módulos/aulas e arquivamento de semestres anteriores.
- Links de download claros, formato e tamanho quando disponíveis.
- Suporte a Markdown/MDX, fórmulas e blocos de código com destaque de sintaxe, se necessário.
- Não publicar disciplinas fictícias. Informática Básica, Introdução à Programação, Estruturas de Dados e IA são exemplos de categorias, não confirmação de oferta.
- Não expor dados de estudantes ou materiais privados.

## 10. Projetos de software

Criar página/lista de projetos com descrição, tecnologias, status e links reais para código, documentação, artigos ou demos. Exemplos a validar: IRL-Forge e ambiente experimental de coordenação cooperativa de veículos autônomos (nome público ainda não definido).

Separar projetos em desenvolvimento de projetos publicados. Não inventar URLs, releases, estrelas, métricas ou disponibilidade pública. Projetos privados podem ser omitidos ou descritos sem expor detalhes internos, conforme autorização.

## 11. Currículo e atualizações

Preservar página de currículo e conteúdo existente. Apresentar formação, experiência, vínculos, orientações e demais informações confirmadas em timeline ou seções editoriais. Incluir links Lattes e currículo PDF somente se disponíveis.

Seção de notícias acadêmicas é opcional: data, título, categoria, descrição e link. Não gerar notícias fictícias nem depender de atualizações manuais difíceis de manter.

## 12. Interações e acessibilidade

- Transições discretas de 150–250ms; movimento apenas quando agrega significado.
- Hover de cards sem deslocamentos que alterem o layout; foco de teclado claramente visível.
- Menu mobile acessível, fechamento via Escape e gestão adequada de foco se modal.
- Sem scroll-jacking, animações obrigatórias de entrada ou conteúdo oculto quando JavaScript falha.
- HTML semântico, hierarquia H1–H3, landmarks, skip link, textos alternativos, labels de controles e links descritivos.
- Almejar WCAG 2.2 AA: contraste de texto normal >= 4.5:1, texto grande >= 3:1, componentes conforme critérios aplicáveis. Validar manual e automaticamente quando possível.
- Alvos de toque preferencialmente 44x44px. Testar teclado, zoom de 200%, tema claro/escuro e movimento reduzido.

## 13. Implementação técnica

Manter Astro e a arquitetura atual. Avaliar, sem adoção automática:

| Recurso | Aplicação |
|---|---|
| CSS existente, CSS custom properties ou Tailwind (se já adotado/justificado) | Design system e layout |
| Astro Content Collections | Conteúdo estruturado de publicações, disciplinas e projetos |
| Markdown/MDX | Material didático e conteúdo editorial |
| SVG / Canvas | Visualização do hero |
| CSS/Astro View Transitions | Transições progressivamente aprimoradas |
| Lucide | Ícones consistentes |
| KaTeX | Equações, se necessário |
| Shiki | Código, se necessário |
| Pagefind | Busca global estática, caso o volume justifique |

Componentes conceituais (adaptar nomes ao projeto): Header, MobileNav, ThemeToggle, LanguageSwitcher, Hero, AgentVisualization, BentoGrid, SectionHeading, ProfileSummary, ResearchCard, PublicationCard, PublicationFilters, ScholarMetrics, CourseCard, ProjectCard, Footer.

Evitar hidratação de componentes estáticos; JavaScript cliente apenas onde necessário. Reutilizar dados existentes e definir schemas coerentes com a versão instalada do Astro. Não migrar formato de conteúdo sem benefício claro e preservação dos dados.

Manter SEO: títulos/descriptions localizados, canonical, hreflang quando adequado, Open Graph, sitemap, robots e dados estruturados Person/ScholarlyArticle quando representarem dados reais. Manter configuração de base path e deploy, inclusive GitHub Pages caso seja usada.

Otimizar imagens, dimensões explícitas, lazy loading abaixo da dobra e fontes. Evitar dependência de imagens remotas para elementos essenciais. Metas indicativas (não garantias): LCP <= 2.5s, CLS <= 0.1, INP <= 200ms em condições representativas; medir quando houver ferramentas adequadas.

## 14. Responsividade

Validar larguras de 360, 390, 768, 1024 e 1440px, além de zoom. Sem rolagem horizontal não intencional, textos truncados indevidamente, navegação inacessível ou cards de altura desnecessária. Hero empilhado no mobile; grid de publicações e filtros adaptáveis; tabelas e código com tratamento próprio de overflow.

## 15. Roadmap

| Fase | Prioridade | Entregas |
|---|---|---|
| 0 | Obrigatória | Auditoria do repositório, baseline e inventário |
| 1 | Alta | Tokens, tipografia, superfícies, temas, header/footer |
| 2 | Alta | Hero, Bento Grid, Sobre mim, home responsiva |
| 3 | Alta | Pesquisa, publicações, filtros e métricas |
| 4 | Alta | Ensino e páginas de disciplinas, preservando conteúdo |
| 5 | Média | Projetos, currículo e atualizações opcionais |
| 6 | Média | Visualização animada, microinterações e refinamento |
| 7 | Obrigatória | Testes, revisão visual, acessibilidade, SEO e documentação |

Concentrar inicialmente o redesign na home e componentes compartilhados, mas garantir consistência das demais páginas antes de considerar o trabalho concluído. Preferir mudanças pequenas e verificáveis.

## 16. Critérios de aceitação

- [ ] Build e verificações existentes executam com sucesso, ou falhas preexistentes estão identificadas.
- [ ] Conteúdo, links e rotas anteriores preservados ou redirecionados adequadamente.
- [ ] Português e inglês funcionam nas páginas afetadas, sem textos de interface esquecidos.
- [ ] Temas claro e escuro são coerentes e persistentes.
- [ ] Hero compacto, navegação clara e pesquisa/ensino facilmente localizáveis.
- [ ] Publicações e indicadores utilizam dados reais, sem placeholders fictícios.
- [ ] Filtros e ações de publicação funcionam com teclado e em mobile.
- [ ] Disciplinas e materiais existentes continuam acessíveis.
- [ ] Animações possuem fallback e respeitam preferências de movimento.
- [ ] Layout validado nos viewports especificados, sem overflow indevido.
- [ ] Contraste, foco, semântica e textos alternativos revisados.
- [ ] Nenhuma regressão relevante de desempenho, SEO ou deploy detectada nas verificações disponíveis.
- [ ] Capturas antes/depois em desktop e mobile, nos dois temas, quando houver navegador de teste disponível.
- [ ] Documentação de como manter publicações, disciplinas e projetos atualizada.

## 17. Entrega esperada do agente

Implementação no repositório, acompanhada de resumo das mudanças, arquivos principais, justificativas para desvios desta especificação, comandos/testes executados com resultados, pendências de conteúdo e limitações de validação. Não alegar conformidade ou testes que não tenham sido executados.

A identidade proposta, tokens, fontes e arquitetura são decisões de design sugeridas. O agente pode adaptá-las à implementação existente, desde que preserve a intenção visual, a integridade do conteúdo e os critérios de aceitação.
