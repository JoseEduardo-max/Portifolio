export const personal = {
  name: 'José Eduardo',
  fullName: 'José Eduardo de Araújo Ferreira Filho',
  role: 'FullStack Developer & AI Enthusiast',
  subtitle:
    'Desenvolvedor focado em criar experiências modernas, sistemas inteligentes e soluções escaláveis com código limpo e interfaces que encantam.',
  location: 'Fortaleza, CE — Brasil',
  email: 'jeduardoff2@gmail.com',
  phone: '(85) 98650-2586',
  github: 'https://github.com/JoseEduardo-max',
  linkedin: 'https://www.linkedin.com/in/josé-eduardo-araújo/',
}

export const aboutParagraphs = [
  'Sou desenvolvedor FullStack apaixonado por tecnologia, interfaces modernas e inteligência artificial. Busco evoluir constantemente através de projetos reais e desafios técnicos.',
  'Tenho experiência com React, Node.js, APIs REST, bancos de dados e criação de aplicações focadas em experiência do usuário. Recentemente atuei como professor de IA Generativa.',
  'Cursando Ciência da Computação na UECE e sempre em busca do próximo desafio em Fortaleza, CE.',
]

export const aboutStats = [
  { value: '3+',  label: 'Anos de estudo' },
  { value: '10+', label: 'Projetos' },
  { value: '14',  label: 'Tecnologias' },
  { value: '∞',   label: 'Curiosidade' },
]

export const skills = [
  { name: 'React',       abbr: '⚛',   level: 85 },
  { name: 'JavaScript',  abbr: 'JS',   level: 88 },
  { name: 'Node.js',     abbr: 'NJ',   level: 80 },
  { name: 'Python',      abbr: 'PY',   level: 75 },
  { name: 'Java',        abbr: 'JV',   level: 70 },
  { name: 'HTML5',       abbr: 'H5',   level: 92 },
  { name: 'CSS3',        abbr: 'C3',   level: 88 },
  { name: 'Tailwind',    abbr: 'TW',   level: 85 },
  { name: 'PostgreSQL',  abbr: 'PG',   level: 72 },
  { name: 'MySQL',       abbr: 'SQL',  level: 75 },
  { name: 'Git',         abbr: 'GIT',  level: 85 },
  { name: 'APIs REST',   abbr: 'API',  level: 82 },
  { name: 'Jest',        abbr: 'JST',  level: 65 },
  { name: 'C',           abbr: 'C',    level: 68 },
]

export const experiences = [
  {
    id: 1,
    role: 'Professor de IA Generativa',
    company: 'Digital College',
    location: 'Fortaleza, CE',
    period: 'Jan 2026 — Mar 2026',
    bullets: [
      'Ensino de conceitos de IA generativa para turmas presenciais',
      'Apoio e orientação em projetos práticos dos alunos',
      'Mentoria técnica e acompanhamento de desenvolvimento',
    ],
  },
  {
    id: 2,
    role: 'Auxiliar Administrativo / Digitador',
    company: 'Marco Assessoria e Consultoria Social',
    location: 'Fortaleza, CE',
    period: 'Jan 2022 — Dez 2022',
    bullets: [
      'Organização e digitalização de documentos administrativos',
      'Gerenciamento e manutenção de base de informações',
      'Controle e apoio em processos administrativos internos',
    ],
  },
]

export const projects = [
  {
    id: 1,
    title: 'Sistema FAQ CRUD',
    description:
      'Sistema CRUD completo para gerenciamento de perguntas frequentes. Interface intuitiva com backend robusto e API REST bem estruturada.',
    tags: ['React', 'Node.js', 'API REST'],
    github: 'https://github.com/JoseEduardo-max',
    demo: '#',
    accent: '#3b7fff',
  },
  {
    id: 2,
    title: 'Plataforma de Cursos Online',
    description:
      'Sistema EAD completo com gerenciamento de alunos, cursos e acompanhamento de progresso individual via banco de dados relacional.',
    tags: ['Node.js', 'PostgreSQL', 'MariaDB'],
    github: 'https://github.com/JoseEduardo-max',
    demo: '#',
    accent: '#00cfff',
  },
  {
    id: 3,
    title: 'Quiz de Química Interativo',
    description:
      'Quiz gamificado com acessibilidade via VLibras API e feedback inteligente. Interface inclusiva e moderna para estudantes.',
    tags: ['React', 'Tailwind CSS', 'VLibras API'],
    github: 'https://github.com/JoseEduardo-max',
    demo: '#',
    accent: '#8b5cf6',
  },
]

export const education = [
  {
    id: 1,
    abbr: 'UECE',
    institution: 'Universidade Estadual do Ceará',
    course: 'Bacharelado em Ciência da Computação',
    period: '2025 — Cursando',
    ongoing: true,
  },
  {
    id: 2,
    abbr: 'DC',
    institution: 'Digital College',
    course: 'Formação FullStack Developer',
    period: '2024 — 2025',
    ongoing: false,
  },
]
