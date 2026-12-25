import type { Project } from './data'
import { Icon } from './Icon'

export function ProjectVisual({ project }: { project: Project }) {
  if (project.image) return <div className="project-visual photo" style={{ backgroundImage: 'linear-gradient(90deg, #10162288, transparent), url('+project.image+')' }}><span>ALTO PADRÃO</span></div>
  if (project.kind === 'valid') return <div className="project-visual valid"><div className="document"><div className="document-lines"><i/><i/><i/><i/></div><span className="scan"><Icon name="check" size={17}/></span></div><strong>VALID<span>Análise documental</span></strong></div>
  if (project.kind === 'books') return <div className="project-visual books"><div className="mini-code"><span>GET <b>/livros</b></span><span>POST <b>/livros</b></span><span>PUT <b>/livros/id</b></span></div><Icon name="book" size={43}/></div>
  return <div className="project-visual sofa"><div className="sofa-word">Vapt<span>Sofá Clean</span></div><div className="sofa-symbol"><i/><i/><i/></div></div>
}
