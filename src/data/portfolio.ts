import type { Lang } from '../context/LanguageContext';

export type ProjectCategory = 'fullstack' | 'frontend' | 'ia';

export interface CaseStudy {
  titulo: string;
  badge: string;
  desafio: string;
  solucao: string;
  aprendizados: string;
}

export interface ProjectItem {
  slug: string;
  nome: string;
  badge: string;
  dominio: string;
  descricao: string;
  tecnologias: string[];
  github: string;
  demo: string;
  preview?: string;
  pdf?: string;
  status: 'concluido' | 'em_andamento';
  statusLabel: string;
  categoria: ProjectCategory;
  featured?: boolean;
  estudoCaso: CaseStudy;
}

export interface SkillGroup {
  titulo: string;
  subtitulo: string;
  descricao: string;
  tecnologias: { nome: string; core?: boolean }[];
}

export interface TimelineItem {
  periodo: string;
  titulo: string;
  organizacao: string;
  descricao: string;
  destaque?: boolean;
}

export interface AchievementItem {
  badge: string;
  titulo: string;
  descricao: string;
  linkLabel?: string;
  linkUrl?: string;
}

export interface FaqItem {
  pergunta: string;
  resposta: string;
}

export const PROFILE = {
  nome: 'Higor do Amaral Fritz',
  nomeCurto: 'higor.fritz',
  subtitulo: 'Full-Stack · IA · Arquitetura Web',
  localizacao: 'Araquari / Joinville · SC (ou 100% Remoto)',
  localizacaoEn: 'Araquari / Joinville · SC, Brazil (or 100% Remote)',
  disponibilidade: 'Disponível para estágio e projetos',
  telefone: '(47) 99656-5013',
  whatsappUrl:
    'https://wa.me/5547996565013?text=Ol%C3%A1%20Higor!%20Vi%20seu%20portf%C3%B3lio%20atualizado%20e%20gostaria%20de%20conversar%20sobre%20uma%20oportunidade.',
  email: 'amarahigor@gmail.com',
  github: 'https://github.com/HigorAmaral',
  linkedin: 'https://www.linkedin.com/in/higor-do-amaral-fritz-727869298/',
  lattes: 'http://lattes.cnpq.br/8038071079841565',
  avatar: 'https://github.com/HigorAmaral.png',
  curriculoUrl: '/docs/curriculo-higor.pdf',
  monografiaUrl: '/docs/projeto-bsi-microprocessos.pdf',
  resumoHero:
    'Graduando em Sistemas de Informação no IFC (Araquari), Técnico em Informática e Cofundador da DATA Jr. Construo sistemas corporativos completos, APIs REST, apps Flutter e soluções aplicadas com Inteligência Artificial.',
  resumoHeroEn:
    'Information Systems undergraduate at IFC (Araquari), IT Technician, and Co-founder at DATA Jr. I build full-scale business systems, REST APIs, Flutter apps, and applied Artificial Intelligence solutions.',
  typewriterRoles: [
    'Sistemas Full-Stack & ERPs',
    'APIs RESTful & Serverless',
    'Inteligência Artificial Aplicada',
    'Interfaces em React, Vue & Flutter',
    'Processos BPMN & Arquitetura Web',
  ],
  typewriterRolesEn: [
    'Full-Stack Systems & ERPs',
    'RESTful & Serverless APIs',
    'Applied Artificial Intelligence',
    'React, Vue & Flutter Interfaces',
    'BPMN Processes & Web Architecture',
  ],
};

export const FOCUS_PILLARS = [
  {
    titulo: 'Sistemas Corporativos & Back-end',
    descricao:
      'Construção de ERPs, PDVs e APIs RESTful com TypeScript, Python/Django REST, Prisma ORM, PostgreSQL e funções serverless na Vercel.',
  },
  {
    titulo: 'Inteligência Artificial Aplicada',
    descricao:
      'Integração de modelos Gemini e fluxos de OCR/análise documental em produtos reais de educação inclusiva, produtividade e processos.',
  },
  {
    titulo: 'Front-end Moderno & Mobile',
    descricao:
      'Interfaces responsivas e animadas com React 19, Vue 3/Nuxt 3 e aplicativos multiplataforma em Flutter seguindo Material Design 3.',
  },
  {
    titulo: 'Gestão, Processos & Pesquisa',
    descricao:
      'Cofundação da Empresa Júnior DATA Jr., modelagem formal de processos em BPMN/5W2H e pesquisa acadêmica com revisão sistemática em LaTeX.',
  },
];

export const FOCUS_PILLARS_EN = [
  {
    titulo: 'Enterprise Systems & Back-end',
    descricao:
      'Building ERPs, POS platforms, and RESTful APIs with TypeScript, Python/Django REST, Prisma ORM, PostgreSQL, and Vercel serverless functions.',
  },
  {
    titulo: 'Applied Artificial Intelligence',
    descricao:
      'Integrating Gemini models and OCR/document-analysis pipelines into real products for inclusive education, productivity, and workflows.',
  },
  {
    titulo: 'Modern Front-end & Mobile',
    descricao:
      'Responsive, animated interfaces using React 19, Vue 3/Nuxt 3, and cross-platform Flutter apps following Material Design 3.',
  },
  {
    titulo: 'Management, Processes & Research',
    descricao:
      'Co-founding Junior Enterprise DATA Jr., formal BPMN/5W2H process modeling, and academic research with systematic LaTeX reviews.',
  },
];

export const SKILLS: SkillGroup[] = [
  {
    titulo: 'Front-end & Motion',
    subtitulo: 'Interfaces Reativas',
    descricao: 'SPAs modernas com foco em fluidez, animações de página, acessibilidade e design systems.',
    tecnologias: [
      { nome: 'React 19', core: true },
      { nome: 'TypeScript', core: true },
      { nome: 'Vite', core: true },
      { nome: 'Framer Motion', core: true },
      { nome: 'Vue 3 / Pinia' },
      { nome: 'Nuxt 3' },
      { nome: 'Tailwind CSS' },
    ],
  },
  {
    titulo: 'Back-end & Serverless',
    subtitulo: 'APIs & Regras de Negócio',
    descricao: 'Arquitetura desacoplada, autenticação JWT, documentação OpenAPI e deploy unificado.',
    tecnologias: [
      { nome: 'Python', core: true },
      { nome: 'Django & DRF', core: true },
      { nome: 'Vercel Functions', core: true },
      { nome: 'Node.js' },
      { nome: 'Prisma ORM' },
      { nome: 'OpenAPI / Swagger' },
      { nome: 'JWT / OAuth2' },
    ],
  },
  {
    titulo: 'Dados, IA & Mobile',
    subtitulo: 'Persistência & Inovação',
    descricao: 'Bancos relacionais em produção, modelos Gemini e apps multiplataforma.',
    tecnologias: [
      { nome: 'PostgreSQL / Neon', core: true },
      { nome: 'Google Gemini', core: true },
      { nome: 'Flutter & Dart', core: true },
      { nome: 'SQLite' },
      { nome: 'OCR / Automação' },
      { nome: 'Material Design 3' },
    ],
  },
  {
    titulo: 'Engenharia & Processos',
    subtitulo: 'Qualidade & Pesquisa',
    descricao: 'Mapeamento organizacional, requisitos, versionamento e conformidade LGPD.',
    tecnologias: [
      { nome: 'BPMN / PEMM', core: true },
      { nome: 'LaTeX Científico', core: true },
      { nome: 'Git & GitHub' },
      { nome: 'GitHub Actions CI' },
      { nome: 'Docker / Linux' },
      { nome: 'LGPD & Segurança' },
    ],
  },
  {
    titulo: 'Comunicação & Idiomas',
    subtitulo: 'Atuação em Equipe',
    descricao: 'Vivência prática industrial, liderança em empresa júnior e leitura técnica fluente.',
    tecnologias: [
      { nome: 'Inglês Intermediário (KNN 4 anos)', core: true },
      { nome: 'Cofundação DATA Jr.' },
      { nome: 'Metodologias Ágeis' },
      { nome: 'Prototipação Figma' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'gestaopro-erp-crm',
    nome: 'GestãoPro — ERP & CRM Corporativo',
    badge: 'Flagship · 22 Módulos Integrados',
    dominio: 'gestao-empresa-one.vercel.app',
    descricao:
      'Sistema empresarial completo com Dashboard executivo, PDV ágil, CRM, Ordens de Serviço com Pix dinâmico, Estoque (WMS), Financeiro, Conciliação OFX, NF-e/NFC-e, PCP fabril, Ponto Eletrônico e trilha de auditoria LGPD.',
    tecnologias: ['TypeScript', 'React 19', 'Next.js 16', 'Prisma ORM', 'PostgreSQL', 'PWA'],
    github: 'https://github.com/HigorAmaral/gestao-empresa',
    demo: 'https://gestao-empresa-one.vercel.app',
    preview: '/previews/gestaopro-erp-crm.png',
    status: 'concluido',
    statusLabel: 'Em produção',
    categoria: 'fullstack',
    featured: true,
    estudoCaso: {
      titulo: 'GestãoPro — ERP & CRM Corporativo (22 Módulos)',
      badge: 'TypeScript · Prisma · PostgreSQL · Auditoria Forense',
      desafio:
        'Unificar em uma única plataforma web todas as rotinas críticas de pequenas e médias empresas — de vendas/PDV e estoque até conciliação bancária OFX, emissão fiscal e folha de ponto — mantendo rastreabilidade e conformidade com a LGPD.',
      solucao:
        'Arquitetura modular com 22 módulos integrados, modelagem relacional tipada com Prisma ORM sobre PostgreSQL (Neon Serverless), geração de Pix dinâmico em Ordens de Serviço, Portal do Colaborador e logs imutáveis de auditoria.',
      aprendizados:
        'Modelagem de domínios corporativos complexos, conciliação financeira, controle granular de permissões (RBAC) e performance em aplicações full-stack de grande porte.',
    },
  },
  {
    slug: 'forno-e-mesa',
    nome: 'Forno & Mesa — Gestão Gastronômica',
    badge: 'PDV · KDS · Cardápio QR · DRE',
    dominio: 'forno-e-mesa.vercel.app',
    descricao:
      'Plataforma completa para Cafeteria, Padaria, Confeitaria e Restaurante com PDV, Cardápio QR isolado por mesa, KDS para cozinha em tempo real, programa de fidelidade e módulo Financeiro/DRE.',
    tecnologias: ['TypeScript', 'React', 'Prisma', 'PostgreSQL', 'PDV & KDS', 'Vercel'],
    github: 'https://github.com/HigorAmaral/forno-e-mesa',
    demo: 'https://forno-e-mesa.vercel.app',
    preview: '/previews/forno-e-mesa.png',
    status: 'concluido',
    statusLabel: 'Em produção',
    categoria: 'fullstack',
    featured: true,
    estudoCaso: {
      titulo: 'Forno & Mesa — Ecossistema PDV, KDS & Financeiro',
      badge: 'Full-Stack · Cardápio QR · DRE',
      desafio:
        'Eliminar gargalos entre salão, caixa e cozinha em estabelecimentos gastronômicos, conectando pedidos feitos diretamente pelo cliente via QR Code ao painel da cozinha (KDS) e ao fechamento financeiro.',
      solucao:
        'Desenvolvimento de fluxos isolados para Cardápio QR, frente de caixa (PDV), tela de preparo (KDS), motor de fidelidade e demonstrativo de resultado (DRE) automatizado sobre PostgreSQL.',
      aprendizados:
        'Orquestração de estados de pedido em tempo real, UX voltada a operação rápida de balcão e consolidação contábil automática.',
    },
  },
  {
    slug: 'marsupi-copiloto-pedagogico',
    nome: 'Marsupi — Copiloto Pedagógico Inclusivo',
    badge: 'Hackathon 24h · IFC Fábrica 2026',
    dominio: 'delta.fabricadesoftware.ifc.edu.br',
    descricao:
      'Plataforma web e mobile construída em maratona de 24h para apoiar professoras do 1º ano: leitura de chamada por foto (OCR), adaptação de atividades (BNCC) com IA e relatórios pedagógicos respeitando a LGPD.',
    tecnologias: ['Python', 'Django REST', 'Google Gemini', 'Vue 3', 'Flutter', 'Celery'],
    github: 'https://github.com/Hackathon-Fabrica-2k26',
    demo: 'https://delta.fabricadesoftware.ifc.edu.br/',
    preview: '/previews/marsupi-copiloto-pedagogico.png',
    status: 'concluido',
    statusLabel: 'Em produção',
    categoria: 'ia',
    featured: true,
    estudoCaso: {
      titulo: 'Marsupi — Copiloto Pedagógico Inclusivo (Hackathon 24H)',
      badge: 'Django REST · Gemini · Vue 3 · Flutter · LGPD',
      desafio:
        'Criar em apenas 24 horas contínuas uma solução web e mobile capaz de auxiliar professoras na adaptação personalizada de atividades escolares e percepção de sinais pedagógicos, sem diagnóstico clínico e com proteção rigorosa de dados infantis.',
      solucao:
        'Backend em Django REST Framework com fila assíncrona Celery e Google Gemini, front-end em Vue 3 + Vuetify e app mobile em Flutter. Implementação de OCR para lista de chamada e consentimento dos responsáveis por código único anonimizado.',
      aprendizados:
        'Entrega de ecossistema multiplataforma sob pressão extrema de tempo, privacidade por design (LGPD) e integração prática de IA generativa.',
    },
  },
  {
    slug: 'data-jr-gestao',
    nome: 'DATA Jr. — Gestão Empresarial & Sheets',
    badge: 'Empresa Júnior · IFC Araquari',
    dominio: 'github.com/HigorAmaral/data-jr-gestao',
    descricao:
      'Sistema de Gestão Financeira, Administrativa, Estoque e sincronização com Google Sheets desenvolvido para estruturar a operação da DATA Jr., empresa júnior cofundada no IFC Campus Araquari.',
    tecnologias: ['JavaScript', 'Google Sheets API', 'Gestão Financeira', 'Estoque', 'Automação'],
    github: 'https://github.com/HigorAmaral/data-jr-gestao',
    demo: '',
    status: 'concluido',
    statusLabel: 'Ativo na EJ',
    categoria: 'fullstack',
    featured: true,
    estudoCaso: {
      titulo: 'DATA Jr. Gestão — Operação Financeira & Administrativa',
      badge: 'Cofundador · Automação Financeira · Google Sheets',
      desafio:
        'Estruturar o controle financeiro mensal/anual, administrativo e de estoque de uma empresa júnior recém-fundada, garantindo transparência para toda a diretoria sem custos de licenças.',
      solucao:
        'Construção de painel web integrado a planilhas automatizadas no Google Sheets com acompanhamento mensal e anual, fluxo de entradas/saídas e rotinas administrativas padronizadas.',
      aprendizados:
        'Tradução de necessidades reais de governança de empresa júnior para software simples, auditável e adotado no dia a dia da equipe.',
    },
  },
  {
    slug: 'processlens',
    nome: 'ProcessLens — Analisador de Processos com IA',
    badge: 'Django REST · Gemini · Nuxt 3',
    dominio: 'github.com/HigorAmaral/processlens',
    descricao:
      'Analisador inteligente de processos e documentos organizacionais com IA generativa, unindo API em Django REST + Google Gemini a uma interface reativa em Nuxt 3.',
    tecnologias: ['Python', 'Django REST', 'Google Gemini', 'Nuxt 3', 'BPMN'],
    github: 'https://github.com/HigorAmaral/processlens',
    demo: '',
    status: 'em_andamento',
    statusLabel: 'Em evolução',
    categoria: 'ia',
    estudoCaso: {
      titulo: 'ProcessLens — Diagnóstico Inteligente de Documentos e Processos',
      badge: 'Python · Django REST · Gemini · Nuxt 3',
      desafio:
        'Reduzir o tempo de leitura, triagem e diagnóstico de gargalos em documentos operacionais e fluxos organizacionais extensos.',
      solucao:
        'Pipeline de ingestão documental em Django REST Framework conectado ao Google Gemini para extração estruturada de etapas, riscos e oportunidades de melhoria, exibidos em Nuxt 3.',
      aprendizados:
        'Engenharia de prompts para saída estruturada, processamento documental no back-end e integração Nuxt 3 + DRF.',
    },
  },
  {
    slug: 'aura-os',
    nome: 'AURA OS 5.0 — Assistente Pessoal',
    badge: 'Quadro Maestri 2D · HUD · Acesso Remoto',
    dominio: 'github.com/HigorAmaral/aura-assistant',
    descricao:
      'Assistente pessoal com Quadro Maestri 2D, HUD flutuante, acesso remoto 4G/5G e mecanismo de auto-update via branch main.',
    tecnologias: ['Python', 'HUD Flutuante', 'Automação', 'Acesso Remoto', 'CI/Auto-Update'],
    github: 'https://github.com/HigorAmaral/aura-assistant',
    demo: '',
    status: 'em_andamento',
    statusLabel: 'Ativo',
    categoria: 'ia',
    estudoCaso: {
      titulo: 'AURA OS 5.0 — Ambiente Pessoal com HUD & Controle Remoto',
      badge: 'Python · Maestri 2D · Auto-Update',
      desafio:
        'Centralizar comandos pessoais, visualização em quadro 2D e acesso remoto seguro mesmo fora da rede local.',
      solucao:
        'Aplicação desktop em Python com HUD flutuante leve, quadro interativo Maestri 2D, ponte segura para acesso 4G/5G e rotina de atualização automática pela branch main.',
      aprendizados:
        'Interfaces overlay de baixa latência, comunicação remota resiliente e ciclos contínuos de auto-atualização.',
    },
  },
  {
    slug: 'swot-kahoot',
    nome: 'SWOT Kahoot — Dinâmica Interativa',
    badge: 'Tempo Real · Sala de Aula IFC',
    dominio: 'swot-kahoot.vercel.app',
    descricao:
      'Plataforma gamificada estilo Kahoot desenvolvida para dinâmica acadêmica sobre Análise SWOT e Funções Administrativas em TI.',
    tecnologias: ['TypeScript', 'React', 'Gamificação', 'Vercel'],
    github: 'https://github.com/HigorAmaral/swot-kahoot',
    demo: 'https://swot-kahoot.vercel.app',
    preview: '/previews/swot-kahoot.png',
    status: 'concluido',
    statusLabel: 'Em produção',
    categoria: 'frontend',
    estudoCaso: {
      titulo: 'SWOT Kahoot — Gamificação para Ensino de Administração em TI',
      badge: 'TypeScript · Tempo Real · Vercel',
      desafio:
        'Tornar o conteúdo de Análise SWOT e Funções Administrativas mais envolvente para turmas presenciais usando celulares em sala.',
      solucao:
        'Sistema web responsivo com fluxo de perguntas cronometradas, pontuação dinâmica e feedback visual imediato hospedado na Vercel.',
      aprendizados:
        'Design de experiências interativas mobile-first para uso simultâneo em sala de aula.',
    },
  },
  {
    slug: 'mobile-template-flutter',
    nome: 'Template Mobile Flutter (Material 3)',
    badge: 'Android / iOS · JWT + OTP',
    dominio: 'github.com/HigorAmaral/Mobile_template',
    descricao:
      'Template arquitetural mobile em Flutter e Dart seguindo Google Material Design 3, com autenticação em duas etapas (JWT + OTP), envio de mídia e integração REST — base do app Marsupi.',
    tecnologias: ['Flutter', 'Dart', 'Material Design 3', 'JWT + OTP', 'Testes'],
    github: 'https://github.com/HigorAmaral/Mobile_template',
    demo: '',
    status: 'concluido',
    statusLabel: 'Template Base',
    categoria: 'frontend',
    estudoCaso: {
      titulo: 'Template Arquitetural Mobile em Flutter & Material 3',
      badge: 'Flutter · Dart · JWT + OTP · Testes',
      desafio:
        'Criar uma base mobile reutilizável, limpa e testável para acelerar entregas multiplataforma com autenticação segura.',
      solucao:
        'Estrutura modular em Flutter/Dart com Material 3, fluxo completo JWT + OTP, upload de arquivos e suíte de testes unitários e de widgets.',
      aprendizados:
        'Arquitetura limpa em Dart, gerenciamento de tokens seguros no mobile e reutilização rápida em hackathons.',
    },
  },
  {
    slug: 'santory-pizzaria',
    nome: 'Santory Pizzaria — Gestão & PDV',
    badge: 'Projeto Integrador · IFC',
    dominio: 'santoryfrontend-1.vercel.app',
    descricao:
      'Ecossistema integrado de gestão, PDV e delivery para pizzaria com SPA em Vue 3 (Vite) na Vercel e backend RESTful em Django no Render, com baixa automática de estoque.',
    tecnologias: ['Vue 3', 'Vite', 'Python', 'Django REST', 'Vercel', 'Render'],
    github: 'https://github.com/Santory-Pizzaria',
    demo: 'https://santoryfrontend-1.vercel.app/login',
    preview: '/previews/santory-pizzaria.png',
    status: 'concluido',
    statusLabel: 'Concluído',
    categoria: 'fullstack',
    estudoCaso: {
      titulo: 'Santory Pizzaria — PDV, Cozinha & Controle de Insumos',
      badge: 'Vue 3 · Django REST · 37 Requisitos Funcionais',
      desafio:
        'Substituir pedidos manuais em papel por um fluxo digital unificado do balcão/delivery até a cozinha e o estoque de ingredientes.',
      solucao:
        'SPA em Vue 3 desacoplada de API Django REST com 5 perfis de acesso (Admin, Atendente, Pizzaiolo, Entregador e Cliente) e baixa automática de insumos.',
      aprendizados:
        'Levantamento completo de requisitos (37 RFs), modelagem DER e trabalho em equipe multi-repositório.',
    },
  },
  {
    slug: 'ecoapack-b2b',
    nome: 'EcoApack — Catálogo Industrial B2B',
    badge: 'React 19 · Configurador & Zoom',
    dominio: 'eco-park-application.vercel.app',
    descricao:
      'Plataforma B2B para indústria de embalagens sustentáveis com catálogo técnico, configurador de cores de corpo e tampa, lupa de zoom e envio de orçamentos via EmailJS.',
    tecnologias: ['React 19', 'JavaScript', 'Bootstrap 5', 'EmailJS', 'Vercel'],
    github: 'https://github.com/HigorAmaral/eco-park-application',
    demo: 'https://eco-park-application.vercel.app',
    preview: '/previews/ecoapack-b2b.png',
    status: 'concluido',
    statusLabel: 'Em produção',
    categoria: 'frontend',
    estudoCaso: {
      titulo: 'EcoApack — Catálogo B2B Interativo',
      badge: 'React 19 · EmailJS · Lupa Óptica',
      desafio:
        'Permitir que compradores B2B inspecionassem detalhes de baldes industriais, simulassem cores e solicitassem cotações rapidamente.',
      solucao:
        'SPA em React 19 com seletor dinâmico de cores, zoom por coordenadas do ponteiro e cotação serverless via EmailJS.',
      aprendizados:
        'Manipulação precisa de eventos de ponteiro, performance visual e UX voltada à conversão B2B.',
    },
  },
  {
    slug: 'pesquisa-bsi-bpmn',
    nome: 'Pesquisa BSI: Microprocessos, BPM & LaTeX',
    badge: 'Pesquisa Científica · 50 Artigos',
    dominio: 'ifc-araquari.edu.br/bsi',
    descricao:
      'Revisão sistemática da literatura em LaTeX ("O Uso do Mapeamento de Processos e Metodologia BPM em Organizações") com triagem de 50 artigos, modelagem BPMN, PEMM, 5W2H e LGPD.',
    tecnologias: ['BPMN / BPM', 'LaTeX', 'Modelo PEMM', 'Matriz 5W2H', 'LGPD'],
    github: '',
    demo: '',
    pdf: '/docs/projeto-bsi-microprocessos.pdf',
    status: 'em_andamento',
    statusLabel: 'Pesquisa 2026',
    categoria: 'ia',
    estudoCaso: {
      titulo: 'Pesquisa Acadêmica — Levantamento Bibliográfico & BPMN (IFC)',
      badge: '50 Artigos · LaTeX · BPMN · PEMM · LGPD',
      desafio:
        'Consolidar evidências científicas sobre BPM em organizações e diagnosticar a maturidade dos microprocessos discentes no IFC.',
      solucao:
        'Triagem sistemática de 50 artigos científicos, coautoria de revisão em LaTeX, modelagem formal de 4 fluxos BPMN e plano de ação 5W2H com requisitos funcionais e conformidade LGPD.',
      aprendizados:
        'Rigor metodológico em pesquisa científica, redação técnica em LaTeX e governança de processos.',
    },
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    periodo: '2026 – Atual',
    titulo: 'Cofundador — DATA Jr. (Empresa Júnior em estruturação)',
    organizacao: 'IFC — Campus Araquari',
    descricao:
      'Estruturação de sistemas e planilhas automatizadas de acompanhamento financeiro mensal e anual, organização de dados, estoque e rotinas administrativas.',
    destaque: true,
  },
  {
    periodo: '2026',
    titulo: 'Pesquisa Acadêmica — Levantamento Bibliográfico e Mapeamento de Processos',
    organizacao: 'IFC — Campus Araquari',
    descricao:
      'Levantamento, leitura e triagem sistemática de 50 artigos científicos; coautor da revisão sistemática em LaTeX "O Uso do Mapeamento de Processos e Metodologia BPM em Organizações".',
  },
  {
    periodo: '2026 – 2029 (Em andamento)',
    titulo: 'Bacharelado em Sistemas de Informação',
    organizacao: 'Instituto Federal Catarinense (IFC) — Campus Araquari',
    descricao:
      '2º semestre em andamento · Período Matutino (08:20 às 12:00), com tardes e noites livres para estágio e projetos.',
  },
  {
    periodo: 'Concluído',
    titulo: 'Técnico em Informática para Internet (Integrado ao Ensino Médio)',
    organizacao: 'Instituto Federal Catarinense (IFC) — Campus Araquari',
    descricao:
      'Formação técnica completa com base sólida em algoritmos, desenvolvimento web full-stack, bancos de dados e projetos integradores.',
  },
  {
    periodo: '2022 – 2023',
    titulo: 'Jovem Aprendiz (Almoxarifado)',
    organizacao: 'TAF Indústria de Plásticos Ltda.',
    descricao:
      'Controle, conferência e organização física de insumos e matérias-primas em estoque, apoio a rotinas logísticas internas e cumprimento de normas operacionais.',
  },
];

export const TIMELINE_EN: TimelineItem[] = [
  {
    periodo: '2026 – Present',
    titulo: 'Co-founder — DATA Jr. (Junior Enterprise)',
    organizacao: 'IFC — Araquari Campus',
    descricao:
      'Structuring automated monthly/annual financial tracking systems and spreadsheets, organizing operational data, inventory, and administrative workflows.',
    destaque: true,
  },
  {
    periodo: '2026',
    titulo: 'Academic Research — Systematic Review & Process Mapping',
    organizacao: 'IFC — Araquari Campus',
    descricao:
      'Systematic screening of 50 scientific papers; co-author of the LaTeX systematic review "The Use of Process Mapping and BPM Methodology in Organizations".',
  },
  {
    periodo: '2026 – 2029 (In progress)',
    titulo: 'B.Sc. in Information Systems',
    organizacao: 'Instituto Federal Catarinense (IFC) — Araquari Campus',
    descricao:
      '2nd semester in progress · Morning classes (08:20–12:00), with full afternoons and evenings available for internships and projects.',
  },
  {
    periodo: 'Completed',
    titulo: 'IT Technician for the Web (Integrated High School)',
    organizacao: 'Instituto Federal Catarinense (IFC) — Araquari Campus',
    descricao:
      'Comprehensive technical training in algorithms, full-stack web development, relational databases, and integrative team projects.',
  },
  {
    periodo: '2022 – 2023',
    titulo: 'Apprentice (Warehouse & Logistics)',
    organizacao: 'TAF Indústria de Plásticos Ltda.',
    descricao:
      'Inventory control, material inspection, internal logistics support, operational record updates, and compliance with industrial safety standards.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    badge: 'Maratona 24h · Destaque',
    titulo: 'Hackathon Fábrica de Software 2026',
    descricao:
      'Desenvolvimento em equipe da plataforma Marsupi com IA (Google Gemini + OCR + Django REST + Vue 3 + Flutter) em 24 horas para apoiar professoras na educação inclusiva.',
    linkLabel: 'Acessar Sistema',
    linkUrl: 'https://delta.fabricadesoftware.ifc.edu.br/',
  },
  {
    badge: 'Liderança & Empreendedorismo',
    titulo: 'Cofundador da DATA Jr. (IFC)',
    descricao:
      'Atuação na criação e estruturação administrativa/financeira da empresa júnior de tecnologia no IFC Campus Araquari, incluindo desenvolvimento de sistema próprio de gestão.',
    linkLabel: 'Ver Repositório',
    linkUrl: 'https://github.com/HigorAmaral/data-jr-gestao',
  },
  {
    badge: 'Pesquisa Científica · LaTeX',
    titulo: 'Revisão Sistemática BPM & Microprocessos',
    descricao:
      'Triagem de 50 artigos científicos, coautoria em LaTeX e mapeamento formal em BPMN com modelo PEMM, matriz 5W2H e requisitos sob conformidade LGPD.',
    linkLabel: 'Abrir Monografia (PDF)',
    linkUrl: '/docs/projeto-bsi-microprocessos.pdf',
  },
  {
    badge: '4 Anos de Formação',
    titulo: 'Inglês Intermediário · KNN Idiomas',
    descricao:
      'Domínio para leitura fluida de documentações técnicas, escrita de código, revisão de literatura internacional e comunicação em times.',
  },
];

export const ACHIEVEMENTS_EN: AchievementItem[] = [
  {
    badge: '24h Marathon · Highlight',
    titulo: 'Software Factory Hackathon 2026',
    descricao:
      'Team-built Marsupi AI platform (Google Gemini + OCR + Django REST + Vue 3 + Flutter) in 24 hours to support elementary teachers in inclusive education.',
    linkLabel: 'Open Live App',
    linkUrl: 'https://delta.fabricadesoftware.ifc.edu.br/',
  },
  {
    badge: 'Leadership & Entrepreneurship',
    titulo: 'Co-founder of DATA Jr. (IFC)',
    descricao:
      'Co-founded the tech junior enterprise at IFC Araquari, structuring financial governance and building its internal management system.',
    linkLabel: 'View Repository',
    linkUrl: 'https://github.com/HigorAmaral/data-jr-gestao',
  },
  {
    badge: 'Scientific Research · LaTeX',
    titulo: 'BPM Systematic Review & Microprocesses',
    descricao:
      'Screened 50 scientific papers, co-authored a LaTeX review, and modeled formal BPMN flows using PEMM, 5W2H, and LGPD compliance.',
    linkLabel: 'Open Thesis (PDF)',
    linkUrl: '/docs/projeto-bsi-microprocessos.pdf',
  },
  {
    badge: '4 Years of Study',
    titulo: 'Intermediate English · KNN Idiomas',
    descricao:
      'Fluent technical reading of documentation, international research papers, code writing, and team communication.',
  },
];

export const FAQS: FaqItem[] = [
  {
    pergunta: 'Qual é a sua disponibilidade de horário para estágio ou vaga júnior?',
    resposta:
      'Minhas aulas do Bacharelado em Sistemas de Informação (IFC Araquari) acontecem no período da manhã (08:20 às 12:00). Tenho total disponibilidade no período da tarde e noite (20h a 30h semanais para estágio, ou formatos flexíveis), presencial/híbrido em Araquari, Joinville e região, ou 100% remoto.',
  },
  {
    pergunta: 'Por que você refez este portfólio sem Next.js, unindo Vite + Vercel Functions?',
    resposta:
      'Para ter controle total sobre transições cinematográficas de página com Framer Motion no cliente (SPA ultra-rápida com React 19 + Vite) e, ao mesmo tempo, manter endpoints REST serverless na pasta api/ (healthz, mural de recados, contato e OpenAPI) dentro de um único repositório com deploy instantâneo na Vercel.',
  },
  {
    pergunta: 'Qual é o seu diferencial técnico além da programação?',
    resposta:
      'Além de construir sistemas completos (como o ERP GestãoPro de 22 módulos e o Forno & Mesa), tenho vivência industrial prática (TAF Plásticos), cofundação de empresa júnior (DATA Jr.) e base formal em mapeamento de processos (BPMN, 5W2H, PEMM) e pesquisa científica em LaTeX.',
  },
  {
    pergunta: 'Você se adapta rápido a outras stacks da empresa?',
    resposta:
      'Sim. Minha formação técnica integrada somada à graduação em Sistemas de Informação e projetos reais em TypeScript/React, Vue/Nuxt, Python/Django e Flutter/Dart me permite absorver rapidamente novas linguagens, frameworks e esteiras DevOps.',
  },
];

export const FAQS_EN: FaqItem[] = [
  {
    pergunta: 'What is your availability for internships or junior developer roles?',
    resposta:
      'My Information Systems classes (IFC Araquari) take place in the morning (08:20–12:00). I am fully available in the afternoons and evenings (20–30h/week for internships or flexible schedules), on-site/hybrid in Araquari/Joinville or 100% remote.',
  },
  {
    pergunta: 'Why rebuild this portfolio with Vite + Vercel Functions instead of Next.js?',
    resposta:
      'To have complete client-side control over page transitions with Framer Motion (fast React 19 + Vite SPA) while keeping serverless REST endpoints in api/ (healthz, guestbook, contact, OpenAPI) inside a single repo for 1-click Vercel deployment.',
  },
  {
    pergunta: 'What sets your profile apart beyond coding?',
    resposta:
      'Besides shipping complete production systems (such as the 22-module GestãoPro ERP and Forno & Mesa), I bring real industrial logistics experience (TAF Plásticos), junior enterprise co-founding (DATA Jr.), and formal BPMN/LaTeX research.',
  },
  {
    pergunta: 'How fast can you adapt to a different company tech stack?',
    resposta:
      'Very fast. Combining an integrated IT Technician degree with Information Systems and production work across TypeScript/React, Vue/Nuxt, Python/Django, and Flutter/Dart makes picking up new stacks and DevOps pipelines straightforward.',
  },
];

export function getTimeline(lang: Lang): TimelineItem[] {
  return lang === 'en' ? TIMELINE_EN : TIMELINE;
}

export function getAchievements(lang: Lang): AchievementItem[] {
  return lang === 'en' ? ACHIEVEMENTS_EN : ACHIEVEMENTS;
}

export function getFaqs(lang: Lang): FaqItem[] {
  return lang === 'en' ? FAQS_EN : FAQS;
}

export function getFocusPillars(lang: Lang) {
  return lang === 'en' ? FOCUS_PILLARS_EN : FOCUS_PILLARS;
}
