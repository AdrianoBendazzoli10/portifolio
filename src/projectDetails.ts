import type { Project } from './data'

export type ProjectDetail = {
  category: string
  overview: string
  workflow: string
  features: string[]
  technologies: string[]
  notes?: string
  extraRepo?: { label: string; path: string }
  videoUrl?: string
}

export const projectDetails: Record<Project['kind'], ProjectDetail> = {
  sofa: {
    category: 'Site institucional',
    overview: 'Desenvolvi um site para a Vapt Sofá Clean, empresa familiar de higienização de estofados que atende Ribeirão Pires e a região do ABC Paulista. A proposta é reunir as informações sobre os serviços em um lugar de fácil acesso e facilitar o primeiro contato de possíveis clientes.',
    workflow: 'O visitante conhece os serviços oferecidos, verifica a área de atendimento e entende como funciona o orçamento. Quando decide solicitar mais informações, é encaminhado ao WhatsApp da empresa, sem precisar preencher um cadastro no site.',
    features: ['Apresentação dos serviços e da empresa.', 'Informações sobre a região de atendimento.', 'Orientações para solicitar um orçamento.', 'Acesso direto ao WhatsApp e ao Instagram.', 'Layout adaptado a celulares e computadores.'],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages'],
  },
  barber: {
    category: 'Aplicação web Full Stack',
    overview: 'Um sistema de agendamento desenvolvido para barbearias, com o objetivo de organizar horários de atendimento e centralizar a gestão dos agendamentos. A aplicação reúne a experiência de quem deseja marcar um horário e as ferramentas administrativas para acompanhar a operação.',
    workflow: 'O fluxo de agendamento conecta a escolha de horários à gestão interna da barbearia. A autenticação permite identificar usuários, enquanto o painel administrativo concentra as informações necessárias para organizar os atendimentos.',
    features: ['Agendamento de horários de atendimento.', 'Gerenciamento dos horários da barbearia.', 'Autenticação de usuários.', 'Painel administrativo para acompanhar as reservas.', 'Interface web integrada às funcionalidades do sistema.'],
    technologies: ['Next.js', 'React', 'TypeScript', 'Desenvolvimento Full Stack'],
  },
  books: {
    category: 'API REST e banco de dados',
    overview: 'Projeto acadêmico desenvolvido para praticar a criação de uma API REST com Python e a integração com um banco de dados relacional. A aplicação permite manter um catálogo de livros, com informações como título, autor, ano de publicação e disponibilidade.',
    workflow: 'As requisições chegam aos endpoints do FastAPI. A camada de acesso aos dados utiliza SQLAlchemy e PyMySQL para consultar ou alterar os registros no MySQL. Uma interface web consome a API e permite interagir com os dados sem precisar enviar requisições manualmente.',
    features: ['Cadastrar, listar, consultar, atualizar e excluir livros (CRUD).', 'Endpoints REST organizados por recurso.', 'Persistência de dados em MySQL.', 'Verificação do estado da API e da conexão com o banco.', 'Interface web para consumir os endpoints.'],
    technologies: ['Python', 'FastAPI', 'MySQL', 'SQLAlchemy', 'PyMySQL', 'HTML', 'CSS', 'JavaScript'],
  },
  valid: {
    category: 'Trabalho de conclusão de curso',
    overview: 'O VALID é uma plataforma de análise documental desenvolvida em grupo durante o técnico em Informática para Internet. O objetivo é auxiliar profissionais que lidam com muitos documentos a identificar possíveis inconsistências e sinais de adulteração, reunindo evidências em uma interface de análise.',
    workflow: 'Após receber o arquivo, o sistema utiliza OCR para extrair informações e verifica características dos documentos, como metadados e, quando aplicável, diferenças de pixels e compressão de imagens. Os dados são organizados em resultados que ajudam o usuário a investigar os alertas e comparar informações.',
    features: ['Recebimento e análise de imagens e documentos PDF.', 'Extração de texto e dados com OCR.', 'Análise de metadados e de possíveis alterações visuais em imagens.', 'Apresentação de alertas e evidências para revisão dos resultados.', 'Geração de relatórios para apoiar a análise documental.'],
    technologies: ['React', 'Vite', 'Python', 'Flask', 'EasyOCR', 'OCR', 'Visão computacional'],
    notes: 'O VALID é uma ferramenta de apoio: um alerta não comprova fraude, e a ausência de alertas não garante autenticidade. A decisão final depende de verificação humana.',
    extraRepo: { label: 'Documentação do TCC', path: 'Tcc' },
  },
}
