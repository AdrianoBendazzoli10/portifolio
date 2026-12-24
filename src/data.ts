export const github = 'https://github.com/AdrianoBendazzoli10'
export const linkedin = 'https://www.linkedin.com/in/adrianobendazzoli/'
export const avatar = 'https://avatars.githubusercontent.com/u/227902664?v=4'

export type Project = {
  title: string; description: string; tags: string[]; repo: string; kind: 'barber' | 'sofa' | 'books' | 'valid'; live?: string; image?: string
}
export const projects: Project[] = [
  { title: 'Vapt Sofá Clean', description: 'Site institucional responsivo para uma empresa de higienização de estofados, com solicitação de orçamento.', tags: ['HTML', 'CSS', 'JavaScript'], repo: 'vapt-sofa-clean', kind: 'sofa', live: 'https://adrianobendazzoli10.github.io/vapt-sofa-clean/' },
  { title: 'Barbearia Alto Padrão', description: 'Sistema de agendamento para barbearias, com controle de horários, autenticação e painel administrativo.', tags: ['Next.js', 'TypeScript', 'Full Stack'], repo: 'barbearia_alto_padrao', kind: 'barber', image: 'https://raw.githubusercontent.com/AdrianoBendazzoli10/barbearia_alto_padrao/main/public/hero-barbearia.png' },
  { title: 'API de Livros', description: 'API REST para cadastro, consulta, edição e exclusão de livros com integração a um banco de dados.', tags: ['Python', 'FastAPI', 'MySQL'], repo: 'api-livros', kind: 'books' },
  { title: 'VALID', description: 'Meu TCC: plataforma que usa OCR e visão computacional para identificar possíveis indícios de adulteração documental.', tags: ['React', 'Python', 'OCR'], repo: 'valid-front', kind: 'valid' },
]

export const milestones = [
  { date: '2024', title: 'Início da formação', detail: 'Início do curso técnico em Informática para Internet na ETEC Prof. Maria Cristina Medeiros.' },
  { date: '2025', title: 'Projetos práticos', detail: 'Desenvolvimento de aplicações web e aprofundamento em programação e banco de dados.' },
  { date: '2026', title: 'Entrega do TCC', detail: 'Conclusão do VALID, projeto de análise documental com OCR e inteligência artificial.' },
  { date: '2026', title: 'Novos desafios', detail: 'Formação técnica concluída, novos projetos e busca pela primeira oportunidade em tecnologia.' },
]

export const skills = [
  ['react','React'], ['js','JavaScript'], ['python','Python'], ['php','PHP'], ['mysql','MySQL'], ['github','GitHub'], ['figma','Figma'],
]
