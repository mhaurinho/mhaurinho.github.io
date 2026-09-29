// Conteúdo do portfólio — edite aqui para atualizar o site.

export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/mauro-andrade-5a782147/',
  github: 'https://github.com/mhaurinho',
  githubRepos: 'https://github.com/mhaurinho?tab=repositories',
  githubProjects: 'https://github.com/mhaurinho?tab=projects',
  email: 'maurolpx@hotmail.com',
  cv: '/cv.pdf',
  cvEn: '/cv-en.pdf',
}

export const ROLES = [
  'BUSINESS ANALYST',
  'ANALISTA DE DADOS',
  'POWER BI · SQL · PYTHON',
  'IA APLICADA & AGENTES',
  'GOOGLE GEMINI AMBASSADOR',
]

export const STATS = [
  { value: '9+', label: 'anos em operações, supply chain e dados' },
  { value: '20+', label: 'anos de trajetória profissional' },
  { value: '5', label: 'formações — graduação, 2 pós, MBA e ADS' },
  { value: '2026', label: 'Estudante Embaixador Google Gemini' },
]

export const PERFIL = {
  resumo:
    'Business Analyst e Analista de Dados com experiência em operações comerciais, supply chain, inteligência de negócios e automação de processos no agronegócio, na indústria e no comércio. Conecto áreas de negócio, tecnologia e liderança para transformar dados dispersos em indicadores, diagnósticos e ações práticas.',
  itens: [
    { label: 'LOCALIZAÇÃO', value: 'Região Metropolitana de Goiânia, GO' },
    { label: 'FOCO', value: 'BI · Automação · IA Aplicada · Operações Comerciais' },
    { label: 'COMUNIDADE', value: 'Google Gemini Student Ambassador 2026 · SCTI Goiás' },
    { label: 'IDIOMAS', value: 'Português nativo · Inglês profissional' },
    { label: 'BUSCANDO', value: 'Projetos de impacto com dados e IA' },
  ],
}

export const EXPERIENCIAS = [
  {
    empresa: 'Google',
    cargo: 'Estudante Embaixador Google Gemini',
    periodo: 'ago/2026 — atual',
    local: 'Programa Estudantes Embaixadores do Google 2026',
    atual: true,
    pontos: [
      'Comunidade educacional nacional de capacitação prática em Google Gemini, IA generativa e liderança estudantil.',
      'Criação e teste de prompts estruturados (papel, contexto, ação, tom e formato) e avaliação de respostas em conversas multi-turno.',
      'Produção e compartilhamento de conteúdo e boas práticas de uso responsável de IA.',
    ],
    tags: ['Gemini', 'Prompt Engineering', 'IA Generativa', 'Avaliação de LLM'],
  },
  {
    empresa: 'Rede JS Peças',
    cargo: 'Analista de Dados',
    periodo: 'dez/2025 — atual',
    local: 'Goiânia, GO',
    atual: true,
    pontos: [
      'Integração e organização de dados de múltiplas fontes com foco em consistência, rastreabilidade e qualidade.',
      'Dashboards interativos de compras, vendas, carteira de clientes, risco de estoque e performance comercial.',
      'Análises exploratórias, estatística e data mining para priorizar ações operacionais e comerciais.',
      'Uso de IA e automação para acelerar análises e rotinas do dia a dia.',
    ],
    tags: ['Power BI', 'SQL / Dremio', 'Python', 'Agentes de IA'],
  },
  {
    empresa: 'Corteva Agriscience',
    cargo: 'Business Analyst',
    periodo: 'fev/2021 — jul/2025',
    local: 'Goiânia, GO',
    pontos: [
      'Gestão ponta a ponta de Demand to Cash (D2C) e Order to Delivery (OTD): backlog, lead time, OTIF, nível de serviço e aging de pedidos.',
      'Planejamento de cotas e demanda para Row Crops/Seeds (Pioneer), apoiando o Demand Forecast por filial e centro de faturamento.',
      'Ponto focal regional em modelo de Control Tower, integrando comercial, logística, operações, customer service e liderança.',
      'Redistribuição de produtos entre filiais na região MAPITOPA-BA para reduzir rupturas e gargalos.',
      'Coordenação de POPs e mapeamento de workflows com foco em padronização e controle.',
    ],
    tags: ['SAP S/4HANA', 'Salesforce', 'S&OP', 'Control Tower', 'Power BI'],
  },
  {
    empresa: 'Laboratório Teuto',
    cargo: 'Assistente Administrativo de Comércio Exterior',
    periodo: 'jun/2017 — jul/2021',
    local: 'Anápolis, GO',
    pontos: [
      'Atendimento a clientes internacionais, prospecção de mercados e gestão de pedidos de exportação.',
      'Follow-up logístico nacional e internacional de embarques marítimos e aéreos com base em Incoterms.',
      'Documentação de exportação (pró-forma, packing list, commercial invoice, certificado de origem) e third-party compliance.',
    ],
    tags: ['Comércio Exterior', 'Logística', 'Incoterms', 'Compliance'],
  },
]

export const ANTERIORES = [
  { empresa: 'Embrase Segurança & Serviços', cargo: 'Controle de Acesso', periodo: '2014 — 2017' },
  { empresa: 'Supermarket Cuca', cargo: 'Atendimento ao Cliente', periodo: '2013 — 2014' },
  { empresa: 'Exército Brasileiro', cargo: 'Soldado — Estado-Maior', periodo: '2008 — 2012' },
  { empresa: 'Bequisa Indústria Química', cargo: 'Aprendiz — Contabilidade', periodo: '2004 — 2007' },
]

export const STACK = [
  { grupo: 'BI & Analytics', icon: '◧', itens: ['Power BI', 'DAX', 'Power Query', 'Excel avançado', 'KPI design', 'Storytelling com dados'] },
  { grupo: 'Dados & Integração', icon: '⬡', itens: ['SQL', 'Dremio', 'Python', 'Pandas', 'ETL/ELT', 'Modelagem analítica'] },
  { grupo: 'IA & LLMs', icon: '✦', itens: ['Google Gemini', 'Claude API', 'OpenAI', 'LangChain', 'CrewAI', 'RAG', 'Prompt Engineering', 'Agentes de IA'] },
  { grupo: 'Automação', icon: '⟳', itens: ['n8n', 'RPA', 'Make.com', 'GitHub Actions', 'Low-code'] },
  { grupo: 'Sistemas', icon: '▣', itens: ['SAP S/4HANA', 'Salesforce', 'SharePoint', 'Microsoft 365', 'ERP'] },
  { grupo: 'Negócio & Supply Chain', icon: '◈', itens: ['S&OP', 'Demand Forecast', 'D2C', 'OTD', 'Control Tower', 'Agronegócio'] },
]

export const PROJETOS = [
  {
    titulo: 'ReciclaChain',
    desc: 'Smart city na blockchain Stellar para incentivar a reciclagem com recompensas on-chain. Projeto do Stellar Starbase Hackathon.',
    tags: ['Stellar', 'TypeScript', 'Web3'],
    link: 'https://mhaurinho.github.io/stellar/',
    repo: 'https://github.com/mhaurinho/stellar',
  },
  {
    titulo: 'LitterWatch',
    desc: 'Projeto final do FastCamp EMC/UFG: dados sintéticos gerados no Blender, detecção com YOLO e contagem de visitas à caixa de areia.',
    tags: ['Python', 'YOLO', 'Visão Computacional', 'Blender'],
    repo: 'https://github.com/mhaurinho/litterwatch-dados-sinteticos',
  },
  {
    titulo: 'Agentes de IA & Automação',
    desc: 'Orquestração de agentes LLM com ferramentas, memória e contexto para automatizar análises e relatórios de negócio.',
    tags: ['LLM Agents', 'MCP', 'Python', 'n8n'],
  },
  {
    titulo: 'Power BI + IA',
    desc: 'Dashboards de compras, vendas, carteira, risco de estoque e performance comercial, com insights gerados por IA generativa.',
    tags: ['Power BI', 'DAX', 'SQL', 'IA Generativa'],
  },
  {
    titulo: 'CryptoGO',
    desc: 'Plataforma educacional gamificada sobre blockchain e Web3, unindo desenvolvimento, conteúdo assistido por IA e UX.',
    tags: ['Web3', 'Gamificação', 'IA'],
  },
  {
    titulo: 'RAG Document Pipeline',
    desc: 'Q&A corporativo sobre documentos com extração, indexação semântica e busca por embeddings.',
    tags: ['LangChain', 'FAISS', 'Claude API', 'RAG'],
  },
]

export const FORMACAO = [
  { sigla: 'USP / ESALQ', curso: 'MBA em Data Science, Analytics e IA', nivel: 'MBA', ano: 'previsão 2027' },
  { sigla: 'ADS', curso: 'Análise e Desenvolvimento de Sistemas', nivel: 'GRADUAÇÃO', ano: 'em andamento' },
  { sigla: 'IFMT', curso: 'Pós em Agribusiness / Operações do Agronegócio', nivel: 'PÓS-GRADUAÇÃO', ano: '2026' },
  { sigla: 'IFMG', curso: 'Pós em Gestão, Tecnologia e Inovação', nivel: 'PÓS-GRADUAÇÃO', ano: '2025' },
  { sigla: 'UEG', curso: 'Bacharelado em Administração', nivel: 'GRADUAÇÃO', ano: '2017 — 2022' },
]
