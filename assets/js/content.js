/* ============================================================
   content.js — todo o conteúdo do site, em PT e EN.
   Editar aqui é a única coisa necessária para atualizar a página.
   ============================================================ */

const CONFIG = {
  name: 'Murilo Soares',
  email: 'soaresmurilor@gmail.com',
  github: 'https://github.com/SoaresM-dev',
  githubUser: 'SoaresM-dev',
  linkedin: 'https://www.linkedin.com/in/murilo-soares-dev/',
  location: { pt: 'Brasil · remoto ou híbrido', en: 'Brazil · remote or hybrid' }
};

/* ---------- números ----------
   Toda contagem que muda com a CI sai daqui, para a página e o terminal
   nunca mostrarem dois números diferentes para a mesma coisa. Conferidos
   em 27/11/2026: Yla PDV no main 831d6a6 (check, e2e-linux e a mutação de
   23/11), Painel Único no main de 06/11, Aiden e consulta-cnpj em 11/09. */
const NUMEROS = {
  pdv: { testes: 1764, e2e: 89, mutacao: 91.49 },
  painelUnico: { testes: 898, fluxo: 29 },
  aiden: { testes: 525, skills: 27 },
  cnpj: { testes: 35 },
  sql: { consultas: 10 }
};

/** Número no formato de cada idioma: 1.764 em PT, 1,764 em EN. */
function fmtN(n, lang, casas = 0) {
  return new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'pt-BR', {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas
  }).format(n);
}

/* ---------- textos estáticos ---------- */
const I18N = {
  pt: {
    'nav.skip': 'Pular para os projetos',
    'nav.about': 'Sobre', 'nav.stack': 'Stack', 'nav.projects': 'Projetos',
    'nav.path': 'Trajetória', 'nav.contact': 'Contato', 'nav.search': 'Buscar',
    'nav.pdv': 'Yla PDV',

    'hero.status': 'Disponível para estágio · início imediato',
    'hero.h1a': 'Construo sistemas',
    'hero.h1b': 'sob medida para demandas reais.',
    'hero.lede': 'Estudante de Análise e Desenvolvimento de Sistemas. Fiz o Yla PDV, um frente de caixa para Windows que vende sem internet e está em uso em lojas desde outubro de 2026.',
    'hero.ctaProjects': 'Ver projetos',
    'hero.copyMail': 'Copiar e-mail',

    'sec.pdv': 'em produção',
    'sec.about': 'sobre', 'sec.stack': 'stack', 'sec.projects': 'projetos',
    'sec.path': 'trajetória', 'sec.contact': 'contato',

    'pdv.titulo': 'Yla PDV',
    'pdv.lede': 'Frente de caixa para Windows que vende sem internet. Está em uso em lojas desde outubro de 2026. O código é fechado, então as telas abaixo foram recriadas para mostrar como ele funciona.',
    'pdv.etiqueta': 'telas recriadas a partir do sistema · dados fictícios',

    'about.title': 'Aprendi a programar resolvendo problemas que eu tinha.',
    'about.p1': 'Comecei pelo lado do negócio: sites e campanhas de tráfego pago para clientes reais, onde a única métrica que importava era conversão. Isso me ensinou a olhar software pelo resultado, não pela quantidade de código.',
    'about.p2': `Hoje curso Análise e Desenvolvimento de Sistemas e construo sistemas sob medida. O principal é o Yla PDV: um frente de caixa em Electron e React que guarda cada venda num SQLite cifrado e sincroniza com um servidor em Fastify e Postgres quando a internet volta. Ele está em uso em lojas desde outubro de 2026 e roda ${fmtN(NUMEROS.pdv.testes, 'pt')} testes na CI.`,
    'about.p3': 'Procuro um estágio ou vaga júnior num time onde eu possa entender o problema antes de escrever o código, e aprender com quem já faz isso há mais tempo.',
    'about.f1k': 'formação',      'about.f1v': 'ADS · em curso',
    'about.f3k': 'foco',          'about.f3v': 'Full-stack: TypeScript, React, Node.js e Python',
    'about.f4k': 'idiomas',       'about.f4v': 'Português nativo · Inglês avançado',
    'about.f5k': 'buscando',      'about.f5v': 'Estágio ou júnior · remoto ou híbrido',

    'stack.title': 'O que eu uso, e onde usei.',
    'stack.lede': 'Sem barra de porcentagem. Clique numa tecnologia para ver só os projetos em que ela aparece.',

    'projects.title': 'Projetos reais, com números.',
    'projects.filtering': 'filtrando por',
    'projects.clear': 'limpar',
    'projects.empty': 'nenhum projeto com essa tecnologia ainda.',
    'projects.others': 'Outros trabalhos',
    'proj.problem': 'Problema', 'proj.solution': 'Solução', 'proj.result': 'Resultado',
    'demo.close': 'Fechar',
    'demo.loading': 'Carregando a demonstração…',
    'demo.failed': 'Não foi possível carregar a demonstração.',
    'demo.retry': 'Tentar de novo',
    'demo.about': 'Sobre esta demonstração',
    'proj.more': 'Ler detalhes', 'proj.less': 'Recolher',
    'proj.repo': 'Repositório', 'proj.demo': 'Demo',

    'path.title': 'Como cheguei até aqui.',

    'contact.title': 'Procuro estágio em desenvolvimento.',
    'contact.lede': 'Se você tem uma vaga, uma dúvida sobre algum projeto ou quer o código de alguma coisa daqui, é só chamar. Respondo rápido.',
    'contact.mail': 'E-mail', 'contact.copy': 'copiar',

    'foot.built': 'Construído à mão · HTML, CSS e JavaScript · sem framework',
    'toast.copied': 'E-mail copiado para a área de transferência',
    'toast.failed': 'Não consegui copiar. O e-mail é ' + CONFIG.email,

    'palette.go': 'Ir para', 'palette.open': 'Abrir', 'palette.action': 'Ação',
    'palette.none': 'nenhum comando encontrado'
  },

  en: {
    'nav.skip': 'Skip to projects',
    'nav.about': 'About', 'nav.stack': 'Stack', 'nav.projects': 'Projects',
    'nav.path': 'Path', 'nav.contact': 'Contact', 'nav.search': 'Search',
    'nav.pdv': 'Yla PDV',

    'hero.status': 'Available for an internship · can start now',
    'hero.h1a': 'I build custom software',
    'hero.h1b': 'for real-world needs.',
    'hero.lede': 'Systems Analysis and Development student. I built Yla PDV, a Windows point-of-sale app that keeps selling offline and has been in use in stores since October 2026.',
    'hero.ctaProjects': 'See projects',
    'hero.copyMail': 'Copy e-mail',

    'sec.pdv': 'in production',
    'sec.about': 'about', 'sec.stack': 'stack', 'sec.projects': 'projects',
    'sec.path': 'path', 'sec.contact': 'contact',

    'pdv.titulo': 'Yla PDV',
    'pdv.lede': 'A Windows point-of-sale app that keeps selling without internet. In use in stores since October 2026. The code is closed source, so the screens below were recreated to show how it works.',
    'pdv.etiqueta': 'screens recreated from the system · fictional data',

    'about.title': 'I learned to code by solving problems I actually had.',
    'about.p1': 'I started on the business side: websites and paid-traffic campaigns for real clients, where the only metric that mattered was conversion. That taught me to judge software by outcome, not by lines of code.',
    'about.p2': `I study Systems Analysis and Development and build custom software. The main one is Yla PDV: an Electron and React point-of-sale app that keeps every sale in an encrypted SQLite database and syncs with a Fastify and Postgres server when the internet comes back. It has been in use in stores since October 2026 and runs ${fmtN(NUMEROS.pdv.testes, 'en')} tests in CI.`,
    'about.p3': 'I am looking for an internship or junior role on a team where I can understand the problem before writing the code, and learn from people who have been doing this longer.',
    'about.f1k': 'education',   'about.f1v': 'Systems Analysis & Development · in progress',
    'about.f3k': 'focus',       'about.f3v': 'Full-stack: TypeScript, React, Node.js and Python',
    'about.f4k': 'languages',   'about.f4v': 'Portuguese native · advanced English',
    'about.f5k': 'looking for', 'about.f5v': 'Internship or junior · remote or hybrid',

    'stack.title': 'What I use, and where I used it.',
    'stack.lede': 'No percentage bars. Click a technology to see only the projects it shows up in.',

    'projects.title': 'Real projects, with numbers.',
    'projects.filtering': 'filtering by',
    'projects.clear': 'clear',
    'projects.empty': 'no project with that technology yet.',
    'projects.others': 'Other work',
    'proj.problem': 'Problem', 'proj.solution': 'Solution', 'proj.result': 'Result',
    'demo.close': 'Close',
    'demo.loading': 'Loading the demo…',
    'demo.failed': 'The demo could not be loaded.',
    'demo.retry': 'Try again',
    'demo.about': 'About this demo',
    'proj.more': 'Read details', 'proj.less': 'Collapse',
    'proj.repo': 'Repository', 'proj.demo': 'Demo',

    'path.title': 'How I got here.',

    'contact.title': 'I am looking for a development internship.',
    'contact.lede': 'If you have an opening, a question about any project, or want the code behind something here, just reach out. I answer fast.',
    'contact.mail': 'E-mail', 'contact.copy': 'copy',

    'foot.built': 'Hand-built · HTML, CSS and JavaScript · no framework',
    'toast.copied': 'E-mail copied to clipboard',
    'toast.failed': 'Copy failed. The address is ' + CONFIG.email,

    'palette.go': 'Go to', 'palette.open': 'Open', 'palette.action': 'Action',
    'palette.none': 'no command found'
  }
};

/* ---------- linha que digita no hero ---------- */
const TYPED = {
  pt: ['Desenvolvedor full-stack', 'TypeScript · React · Node.js', 'Python · FastAPI · PostgreSQL', 'Estudante de ADS'],
  en: ['Full-stack developer', 'TypeScript · React · Node.js', 'Python · FastAPI · PostgreSQL', 'CS technology student']
};

/* ---------- terminal do hero ---------- */
const TERM = {
  pt: [
    { t: 'cmd',  v: 'whoami' },
    { t: 'out',  v: 'murilo_soares — desenvolvedor full-stack, estudante de ADS' },
    { t: 'cmd',  v: 'cat foco.txt' },
    { t: 'out',  v: 'sistemas sob medida · back-end · front-end · banco de dados' },
    { t: 'cmd',  v: 'yla-pdv --status' },
    { t: 'ok',   v: `● em uso em lojas   ${fmtN(NUMEROS.pdv.testes, 'pt')} testes   vende sem internet` },
    { t: 'cmd',  v: 'status --vaga' },
    { t: 'ok',   v: '● procurando estágio · remoto ou híbrido' },
    { t: 'cmd',  v: '' }
  ],
  en: [
    { t: 'cmd',  v: 'whoami' },
    { t: 'out',  v: 'murilo_soares — full-stack developer, CS technology student' },
    { t: 'cmd',  v: 'cat focus.txt' },
    { t: 'out',  v: 'custom software · back-end · front-end · databases' },
    { t: 'cmd',  v: 'yla-pdv --status' },
    { t: 'ok',   v: `● in use in stores   ${fmtN(NUMEROS.pdv.testes, 'en')} tests   sells offline` },
    { t: 'cmd',  v: 'status --job' },
    { t: 'ok',   v: '● seeking an internship · remote or hybrid' },
    { t: 'cmd',  v: '' }
  ]
};

/* ---------- métricas do topo ---------- */
const METRICAS = [
  { n: NUMEROS.pdv.testes, rotulo: { pt: 'testes automatizados no Yla PDV', en: 'automated tests in Yla PDV' } },
  { n: NUMEROS.pdv.e2e, rotulo: { pt: 'testes de ponta a ponta', en: 'end-to-end tests' } },
  { n: Math.floor(NUMEROS.pdv.mutacao), sufixo: '%', rotulo: { pt: 'dos mutantes mortos pelos testes', en: 'of mutants killed by the tests' } },
  { texto: { pt: 'offline', en: 'offline' }, rotulo: { pt: 'vende sem internet e sincroniza depois', en: 'sells without internet, syncs later' } }
];

/* ---------- stack ----------
   Cada tecnologia aponta para um projeto da lista. As marcadas com `pagina`
   não filtram projetos: são desta página ou do dia a dia (Git, Claude Code). */
const STACK = [
  { group: { pt: 'Linguagens', en: 'Languages' }, items: [
    { n: 'TypeScript', w: { pt: 'Yla PDV, Painel Único e a API de CNPJ', en: 'Yla PDV, Painel Único and the CNPJ API' } },
    { n: 'Python',     w: { pt: 'Aiden inteiro: pipeline de voz, API e testes', en: 'All of Aiden: voice pipeline, API and tests' } },
    { n: 'SQL',        w: { pt: 'Dez consultas de negócio, conferidas pela CI', en: 'Ten business queries, checked by CI' } },
    { n: 'JavaScript', w: { pt: 'Esta página, sem framework', en: 'This page, no framework' }, pagina: true },
    { n: 'HTML',       w: { pt: 'A estrutura desta página', en: 'The structure of this page' }, pagina: true },
    { n: 'CSS',        w: { pt: 'Layout responsivo desta página, sem framework', en: 'This page layout, responsive and framework-free' }, pagina: true }
  ]},
  { group: { pt: 'Front-end', en: 'Front-end' }, items: [
    { n: 'React',      w: { pt: 'Telas do Yla PDV e do Painel Único', en: 'Yla PDV and Painel Único screens' } },
    { n: 'Electron',   w: { pt: 'O Yla PDV instalado no Windows', en: 'Yla PDV installed on Windows' } },
    { n: 'Next.js',    w: { pt: 'Painel Único, com CSP sem estilo inline', en: 'Painel Único, with a CSP that bans inline styles' } },
    { n: 'Tailwind',   w: { pt: 'Tokens de tema no Yla PDV e no Painel Único', en: 'Theme tokens in Yla PDV and Painel Único' } },
    { n: 'GSAP',      w: { pt: 'Animações de rolagem desta página', en: 'Scroll animations on this page' }, pagina: true },
    { n: 'Lenis',     w: { pt: 'Rolagem suave desta página', en: 'Smooth scrolling on this page' }, pagina: true },
    { n: 'Acessibilidade', w: { pt: 'Navegação por teclado e foco visível nesta página', en: 'Keyboard navigation and visible focus on this page' }, pagina: true },
    { n: 'Design responsivo', w: { pt: 'Esta página, do celular ao monitor', en: 'This page, from phone to desktop' }, pagina: true }
  ]},
  { group: { pt: 'Back-end', en: 'Back-end' }, items: [
    { n: 'Node.js',   w: { pt: 'Servidor do Yla PDV e a API de CNPJ', en: 'Yla PDV server and the CNPJ API' } },
    { n: 'Fastify',   w: { pt: 'Servidor que recebe as vendas do Yla PDV', en: 'The server that receives Yla PDV sales' } },
    { n: 'FastAPI',   w: { pt: 'Servidor do Aiden, com WebSocket', en: 'Aiden server, with WebSocket' } },
    { n: 'WebSocket', w: { pt: 'Estado do Aiden em tempo real no HUD', en: 'Aiden state streamed live to the HUD' } },
    { n: 'Express',   w: { pt: 'A rota da API de CNPJ', en: 'The CNPJ API route' } },
    { n: 'REST',      w: { pt: 'Desenho de rotas e contratos de API', en: 'Route design and API contracts' } },
    { n: 'Ollama',    w: { pt: 'LLM local em CPU, sem chamada em nuvem', en: 'Local CPU LLM, zero cloud calls' } }
  ]},
  { group: { pt: 'Dados', en: 'Data' }, items: [
    { n: 'PostgreSQL', w: { pt: 'Servidor do Yla PDV, Painel Único com RLS e as dez consultas', en: 'Yla PDV server, Painel Único with RLS and the ten queries' } },
    { n: 'SQLite',     w: { pt: 'Banco local cifrado do Yla PDV e memória do Aiden', en: 'Yla PDV encrypted local database and Aiden memory' } },
    { n: 'MySQL',      w: { pt: 'As dez consultas portadas para o segundo dialeto', en: 'The ten queries ported to a second dialect' } },
    { n: 'Drizzle',    w: { pt: 'Acesso ao banco no Painel Único', en: 'Database access in Painel Único' } },
    { n: 'Modelagem',  w: { pt: 'Modelo em estrela e normalização', en: 'Star schema and normalization' } }
  ]},
  { group: { pt: 'Testes', en: 'Testing' }, items: [
    { n: 'Vitest',     w: { pt: `${fmtN(NUMEROS.pdv.testes, 'pt')} testes no Yla PDV e ${fmtN(NUMEROS.painelUnico.testes, 'pt')} no Painel Único`, en: `${fmtN(NUMEROS.pdv.testes, 'en')} tests in Yla PDV and ${fmtN(NUMEROS.painelUnico.testes, 'en')} in Painel Único` } },
    { n: 'Playwright', w: { pt: `${NUMEROS.pdv.e2e} testes de ponta a ponta no Yla PDV`, en: `${NUMEROS.pdv.e2e} end-to-end tests in Yla PDV` } },
    { n: 'Stryker',    w: { pt: 'Teste de mutação no Yla PDV, com corte em 80%', en: 'Mutation testing in Yla PDV, with an 80% threshold' } },
    { n: 'pytest',     w: { pt: `${NUMEROS.aiden.testes} testes no Aiden`, en: `${NUMEROS.aiden.testes} tests in Aiden` } }
  ]},
  { group: { pt: 'Ferramentas', en: 'Tooling' }, items: [
    { n: 'GitHub Actions', w: { pt: 'CI em todos os projetos', en: 'CI on every project' } },
    { n: 'Docker',      w: { pt: 'Ambiente do Painel Único', en: 'Painel Único environment' } },
    { n: 'Git',         w: { pt: 'Fluxo diário, histórico limpo', en: 'Daily workflow, clean history' }, pagina: true },
    { n: 'Claude Code', w: { pt: 'Par de programação no dia a dia', en: 'Daily pair-programming' }, pagina: true }
  ]}
];

/* ---------- projetos ---------- */
const PROJECTS = [
  {
    id: 'yla-pdv',
    demo: true,
    // O "Demo" deste card rola até a seção de destaque em vez de abrir o modal.
    demoAncora: 'yla-pdv',
    featured: true,
    year: '2026',
    status: { key: 'live', pt: 'em uso em lojas', en: 'in use in stores' },
    status2: { key: 'closed', pt: 'código fechado', en: 'closed source' },
    name: 'Yla PDV',
    tagline: {
      pt: 'Frente de caixa para Windows que vende sem internet e sincroniza com o servidor quando a rede volta.',
      en: 'A Windows point-of-sale app that keeps selling without internet and syncs with the server when the network comes back.'
    },
    tags: ['TypeScript', 'React', 'Electron', 'Tailwind', 'SQLite', 'Node.js', 'Fastify', 'PostgreSQL', 'Vitest', 'Playwright', 'Stryker'],
    stats: [
      { v: { pt: fmtN(NUMEROS.pdv.testes, 'pt'), en: fmtN(NUMEROS.pdv.testes, 'en') }, l: { pt: 'testes na CI', en: 'tests in CI' } },
      { v: String(NUMEROS.pdv.e2e), l: { pt: 'de ponta a ponta', en: 'end-to-end' } },
      { v: { pt: fmtN(NUMEROS.pdv.mutacao, 'pt', 2) + '%', en: fmtN(NUMEROS.pdv.mutacao, 'en', 2) + '%' }, l: { pt: 'dos mutantes mortos', en: 'of mutants killed' } },
      { v: 'offline', l: { pt: 'vende sem internet', en: 'sells without internet' } }
    ],
    problem: {
      pt: 'Quando a internet cai, o caixa no balcão não pode parar. Eu queria um frente de caixa que continuasse vendendo sem rede e não perdesse nenhuma venda no caminho até o servidor.',
      en: 'When the internet drops, the register at the counter cannot stop. I wanted a point-of-sale app that keeps selling without a network and does not lose a single sale on its way to the server.'
    },
    solution: {
      pt: 'Aplicativo de desktop em Electron, com React e TypeScript. Cada venda vai primeiro para um SQLite cifrado com SQLCipher, com busca FTS5, e vira um fato com número de sequência sem buraco. Quando a rede volta, o caixa envia o que guardou para um servidor em Fastify, Postgres 16 e pg-boss, numa VPS. Os contratos em Zod são os mesmos no caixa e no servidor. A atualização chega assinada por um canal próprio, e os erros vão para o Sentry.',
      en: 'A desktop app in Electron, with React and TypeScript. Every sale goes first into a SQLite database encrypted with SQLCipher, with FTS5 search, and becomes a fact with a gapless sequence number. When the network comes back, the register sends what it kept to a Fastify, Postgres 16 and pg-boss server on a VPS. The Zod contracts are the same on the register and on the server. Updates arrive signed through their own channel, and errors go to Sentry.'
    },
    result: {
      pt: `Em uso em lojas desde outubro de 2026. A CI roda ${fmtN(NUMEROS.pdv.testes, 'pt')} testes com Vitest e ${NUMEROS.pdv.e2e} de ponta a ponta com Playwright. Toda semana, uma rodada de mutação com o Stryker troca pedaços do código para ver se algum teste reclama; abaixo de 80% de mutantes mortos, a CI fica vermelha. A última rodada deu ${fmtN(NUMEROS.pdv.mutacao, 'pt', 2)}%.`,
      en: `In use in stores since October 2026. CI runs ${fmtN(NUMEROS.pdv.testes, 'en')} tests with Vitest and ${NUMEROS.pdv.e2e} end-to-end tests with Playwright. Every week, a Stryker mutation run changes pieces of the code to see whether any test complains; below 80% of mutants killed, CI goes red. The last run scored ${fmtN(NUMEROS.pdv.mutacao, 'en', 2)}%.`
    },
    links: []
  },
  {
    id: 'aiden',
    demo: true,
    featured: true,
    year: '2026',
    status: { key: 'live', pt: 'código aberto', en: 'open source' },
    // Segunda etiqueta: o repositório é público, mas o projeto continua em
    // curso — a v4.5 mede uso e cinco decisões seguem em aberto.
    status2: { key: 'wip', pt: 'em desenvolvimento', en: 'in progress' },
    name: 'Aiden',
    tagline: {
      pt: 'Assistente de voz em português rodando 100% offline numa máquina sem GPU.',
      en: 'Portuguese voice assistant running 100% offline on a GPU-less machine.'
    },
    tags: ['Python', 'FastAPI', 'WebSocket', 'pytest', 'Ollama', 'SQLite'],
    stats: [
      { v: String(NUMEROS.aiden.testes), l: { pt: 'testes', en: 'tests' } },
      { v: String(NUMEROS.aiden.skills), l: { pt: 'skills', en: 'skills' } },
      { v: { pt: '8,5s', en: '8.5s' }, l: { pt: 'até a 1ª resposta', en: 'to first answer' } },
      { v: '0',   l: { pt: 'chamadas em nuvem', en: 'cloud calls' } }
    ],
    problem: {
      pt: 'Todo assistente de voz decente depende de nuvem: latência, custo por requisição e o seu áudio saindo da máquina. Eu queria um que rodasse inteiro no meu computador, em português — e o computador é CPU-only, com 15,7 GB de RAM e sem CUDA.',
      en: 'Every decent voice assistant depends on the cloud: latency, per-request cost, and your audio leaving the machine. I wanted one that ran entirely on my computer, in Portuguese — and that computer is CPU-only, 15.7 GB of RAM, no CUDA.'
    },
    solution: {
      pt: `Pipeline completo de voz, do microfone ao alto-falante: wake word treinada localmente → transcrição com faster-whisper → roteador de intenção com ${NUMEROS.aiden.skills} skills → LLM local via Ollama → síntese com Piper → HUD na tela alimentado por WebSocket. Servidor em FastAPI, arquitetura em interfaces trocáveis e uma suíte de ${NUMEROS.aiden.testes} testes que roda a cada alteração. Cada decisão de engenharia fica registrada num log de decisões que hoje tem 169 KB.`,
      en: `A full voice pipeline, microphone to speaker: locally trained wake word → faster-whisper transcription → intent router with ${NUMEROS.aiden.skills} skills → local LLM via Ollama → Piper synthesis → an on-screen HUD fed over WebSocket. FastAPI server, swappable interfaces, and a ${NUMEROS.aiden.testes}-test suite that runs on every change. Every engineering decision is recorded in a decision log now 169 KB long.`
    },
    result: {
      pt: 'Tempo até a primeira resposta caiu de 14,8s para 8,5s (−42%) e a taxa de erro de transcrição de 31% para 24,7%, na mesma máquina e sem trocar hardware. Roda sem console, sobe com o Windows e desliga por comando de voz.',
      en: 'Time to first answer dropped from 14.8s to 8.5s (−42%) and word error rate from 31% to 24.7%, on the same machine, with no hardware change. Runs without a console, starts with Windows, shuts down by voice.'
    },
    links: [
      { href: 'https://github.com/SoaresM-dev/aiden', label: { pt: 'Repositório', en: 'Repository' } }
    ]
  },
  {
    id: 'painel-unico',
    demo: false,
    featured: false,
    year: '2026',
    status: { key: 'live', pt: 'em produção', en: 'in production' },
    status2: { key: 'closed', pt: 'código fechado', en: 'closed source' },
    name: 'Painel Único',
    tagline: {
      pt: 'SaaS que junta vendas, estoque, maquininha, banco e planilhas de uma loja num painel só.',
      en: 'A SaaS that puts the sales, stock, card machine, bank and spreadsheets of a small retailer in one dashboard.'
    },
    tags: ['TypeScript', 'Next.js', 'React', 'Tailwind', 'PostgreSQL', 'Drizzle', 'Vitest', 'Docker'],
    stats: [
      { v: String(NUMEROS.painelUnico.testes), l: { pt: 'testes na CI', en: 'tests in CI' } },
      { v: String(NUMEROS.painelUnico.fluxo), l: { pt: 'testes de fluxo', en: 'flow tests' } }
    ],
    problem: {
      pt: 'Quem tem loja pequena acompanha o negócio em vários lugares: o sistema de vendas, o app da maquininha, o banco e a planilha. Juntar tudo para saber como foi o dia toma um tempo que falta.',
      en: 'Small-store owners follow the business in several places: the sales system, the card machine app, the bank and a spreadsheet. Pulling it all together to see how the day went takes time they do not have.'
    },
    solution: {
      pt: 'Multi-tenant em Next.js 16, React 19 e Tailwind 4, com um worker separado que usa pg-boss para buscar os dados de cada fonte. O isolamento entre clientes fica no próprio Postgres, com políticas RLS por tenant, e o acesso ao banco passa pelo Drizzle. Os contratos em Zod são compartilhados entre o site e o worker, e testes de arquitetura travam as fronteiras entre os pacotes.',
      en: 'Multi-tenant on Next.js 16, React 19 and Tailwind 4, with a separate worker that uses pg-boss to pull data from each source. Isolation between customers lives in Postgres itself, with per-tenant RLS policies, and database access goes through Drizzle. Zod contracts are shared between the web app and the worker, and architecture tests lock the boundaries between packages.'
    },
    result: {
      pt: `Em produção. A CI roda ${NUMEROS.painelUnico.testes} testes e ${NUMEROS.painelUnico.fluxo} testes de fluxo. A CSP não tem unsafe-inline, então nenhuma tela usa estilo inline.`,
      en: `In production. CI runs ${NUMEROS.painelUnico.testes} tests and ${NUMEROS.painelUnico.fluxo} flow tests. The CSP has no unsafe-inline, so no screen uses inline styles.`
    },
    links: []
  },
  {
    id: 'restaurante',
    demo: false,
    featured: false,
    year: '2026',
    status: { key: 'wip', pt: 'em desenvolvimento', en: 'in progress' },
    status2: { key: 'closed', pt: 'código fechado', en: 'closed source' },
    name: { pt: 'Sistema para restaurantes', en: 'Restaurant system' },
    tagline: {
      pt: 'O pedido sai do tablet da mesa, passa pela cozinha e pelo garçom e termina no painel da gerência.',
      en: 'An order leaves the table tablet, goes through the kitchen and the waiter, and ends up on the manager dashboard.'
    },
    tags: ['TypeScript', 'React', 'Tailwind', 'Node.js', 'Fastify', 'PostgreSQL'],
    stats: [],
    problem: {
      pt: 'Num restaurante, o pedido passa por muitas mãos entre a mesa e o caixa. Eu queria que cada etapa visse o mesmo pedido na hora, sem papel no meio.',
      en: 'In a restaurant, an order passes through many hands between the table and the register. I wanted every step to see the same order right away, with no paper in between.'
    },
    solution: {
      pt: 'O cliente faz o pedido no tablet da mesa e ele aparece na tela da cozinha. Quando fica pronto, o garçom recebe o aviso no celular. A conta fecha na própria mesa, e o painel da gerência mostra o movimento do dia.',
      en: 'The customer orders on the table tablet and the order shows up on the kitchen screen. When it is ready, the waiter gets a notice on the phone. The bill closes at the table, and the manager dashboard shows the day as it happens.'
    },
    result: {
      pt: 'Ainda em desenvolvimento. O caminho do pedido, da mesa até a gerência, já funciona na versão de demonstração.',
      en: 'Still in development. The order path, from the table to the manager, already works in the demo version.'
    },
    links: []
  },
  {
    id: 'consulta-cnpj',
    demo: true,
    featured: false,
    year: '2026',
    status: { key: 'live', pt: 'código aberto', en: 'open source' },
    name: { pt: 'Consulta de CNPJ', en: 'CNPJ lookup' },
    tagline: {
      pt: 'API em Node e TypeScript que consulta a Receita Federal — com cache, limite de uso e repetição seletiva.',
      en: 'A Node and TypeScript API that queries the Brazilian tax authority — with caching, rate limiting and selective retry.'
    },
    tags: ['Node.js', 'TypeScript', 'Express', 'REST', 'GitHub Actions'],
    stats: [
      { v: String(NUMEROS.cnpj.testes), l: { pt: 'testes, sem tocar a rede', en: 'tests, no network' } },
      { v: '0', l: { pt: 'dependência de teste', en: 'test dependencies' } },
      { v: '3', l: { pt: 'tentativas com espera crescente', en: 'retries with backoff' } }
    ],
    problem: {
      pt: 'Antes de colocar verba num lead, vale saber com quem se está falando: se a empresa existe, se está ativa, o porte, há quanto tempo abriu. É dado público — mas consumir API de terceiro sem cuidado quebra de formas que não dão erro legível.',
      en: 'Before putting budget behind a lead, it helps to know who you are dealing with: whether the company exists, is active, its size, how old it is. The data is public — but consuming a third-party API carelessly breaks in ways that give no readable error.'
    },
    solution: {
      pt: 'O projeto é pequeno de propósito: uma rota. O que ele mostra é o que se faz quando a chamada de rede falha — timeout explícito, repetição só do que vale a pena repetir (5xx sim, 404 não), espera que dobra a cada tentativa, cache com validade e teto de tamanho, e um limite por IP que protege a cota do fornecedor. O CNPJ é validado pelo dígito verificador antes de tocar a rede.',
      en: 'The project is deliberately small: one route. What it shows is what you do when the network call fails — explicit timeout, retrying only what is worth retrying (5xx yes, 404 no), backoff that doubles each attempt, a cache with TTL and a size cap, and a per-IP limit that protects the provider quota. The CNPJ is validated by check digit before any network call.'
    },
    result: {
      pt: `${NUMEROS.cnpj.testes} testes que não tocam a rede: o cliente do fornecedor recebe o fetch por injeção. Rodam no runner embutido do Node, sem framework, em Node 22 e 24 na CI. Um servidor por teste, depois que dois casos reprovaram por estado compartilhado do limitador.`,
      en: `${NUMEROS.cnpj.testes} tests that never touch the network: the provider client takes fetch by injection. They run on the built-in Node runner, no framework, on Node 22 and 24 in CI. One server per test, after two cases failed from shared rate-limiter state.`
    },
    links: [
      { href: 'https://github.com/SoaresM-dev/consulta-cnpj', label: { pt: 'Repositório', en: 'Repository' } }
    ]
  },
  {
    id: 'sql-trafego',
    demo: true,
    featured: false,
    year: '2026',
    status: { key: 'live', pt: 'código aberto', en: 'open source' },
    name: { pt: 'Modelagem e consultas de tráfego pago', en: 'Paid-traffic modeling and queries' },
    tagline: {
      pt: 'Dez perguntas de reunião de cliente respondidas em SQL, com a saída de cada uma conferida pela CI.',
      en: 'Ten client-meeting questions answered in SQL, with every output checked by CI.'
    },
    tags: ['SQL', 'PostgreSQL', 'MySQL', 'Modelagem', 'GitHub Actions'],
    stats: [
      { v: String(NUMEROS.sql.consultas), l: { pt: 'consultas de negócio', en: 'business queries' } },
      { v: '6', l: { pt: 'tabelas em estrela', en: 'star-schema tables' } },
      { v: '2', l: { pt: 'dialetos rodando na CI', en: 'dialects running in CI' } }
    ],
    problem: {
      pt: 'Repositório de SQL costuma ser um arquivo de consultas que ninguém consegue verificar. Se a semente usa random(), nenhuma saída pode ser comparada com nada — o repositório inteiro vira "confia em mim".',
      en: 'A SQL repo is usually a file of queries nobody can verify. If the seed uses random(), no output can be compared to anything — the whole repo becomes "trust me".'
    },
    solution: {
      pt: 'Modelo em estrela para métricas de tráfego pago, com CHECKs que impedem CTR acima de 100% e receita contada duas vezes. A semente é determinística: os números vêm de md5() convertido para inteiro, sem random() em lugar nenhum. A CI sobe um PostgreSQL 16 e um MySQL 8.4, semeia os dois e compara a saída das dez consultas com arquivos esperados. As consultas usam LAG, ROW_NUMBER com PARTITION BY, SUM OVER, PERCENTILE_CONT, FILTER, NOT EXISTS e HAVING sobre agregado — e o porte para MySQL existe pelo que revelou: três diferenças de dialeto mudam o número do relatório sem dar erro nenhum, e PERCENTILE_CONT simplesmente não existe lá, então a mediana foi reconstruída com funções de janela.',
      en: 'A star schema for paid-traffic metrics, with CHECKs that make CTR above 100% and double-counted revenue impossible. The seed is deterministic: numbers come from md5() cast to integer, with no random() anywhere. CI spins up both PostgreSQL 16 and MySQL 8.4, seeds them and compares all ten query outputs against expected files. The queries use LAG, ROW_NUMBER with PARTITION BY, SUM OVER, PERCENTILE_CONT, FILTER, NOT EXISTS and HAVING over aggregates — and the MySQL port earns its place by what it exposed: three dialect differences change the reported number without raising an error, and PERCENTILE_CONT does not exist there at all, so the median was rebuilt with window functions.'
    },
    result: {
      pt: 'A semente planta de propósito os casos que duas consultas existem para achar — campanha que gasta sem converter e cliente que parou de receber lead — porque consulta que nunca devolve linha não prova nada. A medição de índice está registrada com EXPLAIN ANALYZE, inclusive uma previsão minha que a medição desmentiu.',
      en: 'The seed deliberately plants the cases two of the queries exist to catch — a campaign burning budget without converting, and a client that stopped receiving leads — because a query that never returns a row proves nothing. The index measurement is recorded with EXPLAIN ANALYZE, including a prediction of mine the measurement disproved.'
    },
    links: [
      { href: 'https://github.com/SoaresM-dev/sql-trafego-pago', label: { pt: 'Repositório', en: 'Repository' } }
    ]
  }
];

/* ---------- outros trabalhos (uma linha cada, sem demo) ---------- */
const OUTROS = [
  {
    texto: {
      pt: 'Ajuste fino do Qwen3-TTS 1.7B na minha própria voz, com 241 frases gravadas e um script de treino escrito por mim, rodando no Kaggle.',
      en: 'Fine-tuned Qwen3-TTS 1.7B on my own voice, with 241 recorded sentences and a training script I wrote, running on Kaggle.'
    }
  }
];

/* ---------- destaque do Yla PDV ----------
   Cada capítulo mostra uma tela da janela do PDV. As telas são recriadas
   em HTML, e todo produto e valor delas é fictício, de uma loja genérica. */
const PDV_DESTAQUE = [
  {
    id: 'cadastro', tela: 'cadastro',
    titulo: { pt: 'Produto sem cadastro não trava a fila', en: 'An unregistered product does not hold up the line' },
    funcao: {
      pt: 'Se o código lido não existe, o caixa cadastra o produto ali mesmo e a venda segue.',
      en: 'If the scanned code does not exist, the cashier registers the product right there and the sale goes on.'
    },
    engenharia: {
      pt: 'A busca por nome usa FTS5 num SQLite local, cifrado com SQLCipher. Funciona igual com ou sem internet.',
      en: 'Name search runs on FTS5 in a local SQLite database encrypted with SQLCipher. It works the same with or without internet.'
    }
  },
  {
    id: 'venda', tela: 'venda',
    titulo: { pt: 'Leitor, teclado ou mouse', en: 'Scanner, keyboard or mouse' },
    funcao: {
      pt: 'O leitor lança o item na hora, e as funções do caixa têm atalho de teclado.',
      en: 'The scanner adds the item right away, and the register functions have keyboard shortcuts.'
    },
    engenharia: {
      pt: 'Caixa e servidor validam os dados com os mesmos contratos em Zod, e parte das regras passa por testes de propriedade com fast-check.',
      en: 'The register and the server validate data with the same Zod contracts, and some of the rules go through property tests with fast-check.'
    }
  },
  {
    id: 'troco', tela: 'pagamento',
    titulo: { pt: 'Troco na tela, gaveta aberta', en: 'Change on screen, drawer open' },
    funcao: {
      pt: 'O troco aparece assim que o valor recebido entra, e a gaveta abre em seguida.',
      en: 'The change shows up as soon as the amount received is entered, and the drawer opens right after.'
    },
    engenharia: {
      pt: 'A gaveta abre por um comando enviado ao spooler de impressão do Windows.',
      en: 'The drawer opens through a command sent to the Windows print spooler.'
    }
  },
  {
    id: 'financeiro', tela: 'periodo',
    titulo: { pt: 'O dia e a semana, sem sair do caixa', en: 'The day and the week, without leaving the register' },
    funcao: {
      pt: 'Vendas por período e ticket médio saem direto do caixa.',
      en: 'Sales by period and the average ticket come straight from the register.'
    },
    engenharia: {
      pt: 'Os relatórios saem do banco do próprio caixa, então funcionam sem internet.',
      en: 'Reports come from the register database itself, so they work without internet.'
    }
  },
  {
    id: 'offline', tela: 'rede',
    titulo: { pt: 'Caiu a internet, a venda continua', en: 'The internet drops, the sale goes on' },
    funcao: {
      pt: 'O caixa guarda a venda e mostra quanto falta enviar. Quando a rede volta, ele envia sozinho.',
      en: 'The register keeps the sale and shows what is still waiting to be sent. When the network comes back, it sends it on its own.'
    },
    engenharia: {
      pt: 'Cada venda vira um fato com número de sequência sem buraco. Quando a rede volta, o caixa envia os fatos guardados para o servidor, em Fastify e Postgres.',
      en: 'Every sale becomes a fact with a gapless sequence number. When the network comes back, the register sends the stored facts to the server, built on Fastify and Postgres.'
    }
  }
];

/* Valores em centavos. As contas fecham: os testes conferem. */
const PDV_TELAS = {
  venda: [
    { nome: { pt: 'CABO USB-C 1 M', en: 'USB-C CABLE 1 M' }, qtd: 2, preco: 2500 },
    { nome: { pt: 'GARRAFA TÉRMICA 500 ML', en: 'THERMAL BOTTLE 500 ML' }, qtd: 1, preco: 5990 },
    { nome: { pt: 'CADERNO 96 FOLHAS', en: '96-PAGE NOTEBOOK' }, qtd: 1, preco: 1850 }
  ],
  pagamento: { recebido: 15000, troco: 2160 },
  cadastro: { codigo: '7890000000017', nome: { pt: 'FONE DE OUVIDO P2', en: 'WIRED EARPHONES' }, preco: 3490 },
  periodo: {
    dias: [
      { dia: { pt: 'seg', en: 'Mon' }, valor: 81240 },
      { dia: { pt: 'ter', en: 'Tue' }, valor: 64510 },
      { dia: { pt: 'qua', en: 'Wed' }, valor: 93000 },
      { dia: { pt: 'qui', en: 'Thu' }, valor: 70125 },
      { dia: { pt: 'sex', en: 'Fri' }, valor: 120480 },
      { dia: { pt: 'sáb', en: 'Sat' }, valor: 151730 },
      { dia: { pt: 'dom', en: 'Sun' }, valor: 0 }
    ],
    total: 581085,
    vendas: 122
  },
  rede: [
    { pt: 'Sincronizado há 2 s', en: 'Synced 2 s ago' },
    { pt: 'Sem internet desde 14h02 · 1 venda guardada neste caixa', en: 'Offline since 2:02 pm · 1 sale kept on this register' },
    { pt: 'Enviando…', en: 'Sending…' },
    { pt: 'Sincronizado agora', en: 'Synced just now' }
  ],
  rotulos: {
    semCadastro: { pt: 'Produto sem cadastro', en: 'Unregistered product' },
    nome: { pt: 'Nome', en: 'Name' },
    preco: { pt: 'Preço', en: 'Price' },
    salvarVender: { pt: 'Salvar e vender', en: 'Save and sell' },
    adicionado: { pt: 'Adicionado à venda', en: 'Added to the sale' },
    total: { pt: 'Total', en: 'Total' },
    leia: { pt: 'Leia o código ou busque o produto · F2', en: 'Scan the code or search the product · F2' },
    recebido: { pt: 'Recebido em dinheiro', en: 'Received in cash' },
    troco: { pt: 'Troco', en: 'Change' },
    gaveta: { pt: 'Gaveta aberta', en: 'Drawer open' },
    vendasPeriodo: { pt: 'Vendas por período · esta semana', en: 'Sales by period · this week' },
    totalSemana: { pt: 'Total da semana', en: 'Week total' },
    vendas: { pt: 'Vendas', en: 'Sales' },
    ticket: { pt: 'Ticket médio', en: 'Average ticket' },
    fila: { pt: 'Vendas guardadas neste caixa', en: 'Sales kept on this register' },
    vendaSegue: { pt: 'A venda continua mesmo sem rede.', en: 'Selling goes on even without a network.' },
    porDentro: { pt: 'por dentro', en: 'under the hood' }
  }
};

/* ---------- trajetória ---------- */
const TIMELINE = [
  {
    when: { pt: 'Antes do código', en: 'Before the code' },
    title: { pt: 'Freelance: sites e tráfego pago', en: 'Freelance: websites and paid traffic' },
    body: {
      pt: 'Sites e landing pages para clientes reais, com campanhas de Google e Meta Ads rodando por cima. Aprendi a medir trabalho por resultado antes de aprender a medir por teste.',
      en: 'Websites and landing pages for real clients, with Google and Meta Ads campaigns running on top. I learned to measure work by outcome before I learned to measure it by tests.'
    }
  },
  {
    when: { pt: 'A virada para a engenharia', en: 'The turn to engineering' },
    title: { pt: 'ADS e a Convertta', en: 'College and Convertta' },
    body: {
      pt: 'Entrei em Análise e Desenvolvimento de Sistemas e organizei o trabalho freelance sob a marca Convertta. O lado do negócio virou base para o lado técnico, não substituto dele.',
      en: 'I started a Systems Analysis and Development degree and organized the freelance work under the Convertta brand. The business side became the foundation for the technical one, not a substitute for it.'
    }
  },
  {
    when: { pt: 'O projeto que puxou tudo', en: 'The project that pulled everything' },
    title: { pt: 'Aiden: da v1 à v4', en: 'Aiden: v1 to v4' },
    body: {
      pt: `Pipeline de voz completo em quatro versões: streaming de fala, roteador de intenção, ${NUMEROS.aiden.skills} skills, memória entre sessões e wake word treinada localmente. De 37 para 428 testes, latência de 14,8s para 8,5s.`,
      en: `A full voice pipeline across four versions: speech streaming, intent router, ${NUMEROS.aiden.skills} skills, cross-session memory and a locally trained wake word. From 37 to 428 tests, latency from 14.8s to 8.5s.`
    }
  },
  {
    when: { pt: 'A regra que mudou o rumo', en: 'The rule that changed course' },
    title: { pt: 'Capacidade não exercitada não conta', en: 'Capability not exercised does not count' },
    body: {
      pt: `428 testes contra 16 turnos de uso real. O diagnóstico virou regra: capacidade não exercitada não conta como entregue. A versão seguinte deixou de acrescentar função e passou a medir uso, com ${NUMEROS.aiden.testes} testes, widget na tela e desligamento por voz.`,
      en: `428 tests and ${NUMEROS.aiden.skills} skills against 16 turns of real use. That diagnosis became a rule: capability that is not exercised does not count as delivered. The next version stopped adding features and started measuring use, with ${NUMEROS.aiden.testes} tests, an on-screen widget and voice shutdown.`
    }
  },
  {
    when: { pt: 'Outubro de 2026', en: 'October 2026' },
    title: { pt: 'Yla PDV em uso em lojas', en: 'Yla PDV in use in stores' },
    body: {
      pt: 'O frente de caixa saiu do meu computador e foi para o balcão. Vende sem internet e sincroniza com um servidor próprio quando a rede volta. As atualizações chegam assinadas, por um canal só dele.',
      en: 'The point-of-sale app left my computer and went to the counter. It sells without internet and syncs with its own server when the network comes back. Updates arrive signed, through a channel of its own.'
    }
  },
  {
    when: { pt: 'Agora', en: 'Now' },
    title: { pt: 'Buscando estágio', en: 'Looking for an internship' },
    body: {
      pt: 'Sigo estudando e mantendo o que está em uso. Procuro um time onde eu possa aprender com quem tem mais estrada.',
      en: 'I keep studying and maintaining what is in use. I am looking for a team where I can learn from people with more experience.'
    }
  }
];


/* ---------- rótulos das tecnologias em EN (a chave interna continua em PT) ---------- */
const TAG_LABELS = {
  'Design responsivo': { pt: 'Design responsivo', en: 'Responsive design' },
  'Acessibilidade':    { pt: 'Acessibilidade',    en: 'Accessibility' },
  'Modelagem':         { pt: 'Modelagem',         en: 'Data modeling' }
};
