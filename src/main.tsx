import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { avatar, github, linkedin, milestones, projects, skills } from './data'
import type { Project } from './data'
import './styles.css'

type IconName = 'left' | 'right' | 'sun' | 'moon' | 'github' | 'linkedin' | 'arrow' | 'menu' | 'close' | 'code' | 'mail' | 'book' | 'check'
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    left: <path d="m15 18-6-6 6-6"/>, right: <path d="m9 18 6-6-6-6"/>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/></>,
    moon: <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z"/>,
    github: <><path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7M15 22v-3.3a2.9 2.9 0 0 0-.8-2.2c2.7-.3 5.6-1.3 5.6-6A4.7 4.7 0 0 0 18.5 7a4.4 4.4 0 0 0-.1-3.3S17.4 3.4 15 5a12.4 12.4 0 0 0-6 0C6.6 3.4 5.6 3.7 5.6 3.7A4.4 4.4 0 0 0 5.5 7a4.7 4.7 0 0 0-1.3 3.3c0 4.6 2.9 5.6 5.6 6a2.9 2.9 0 0 0-.8 2.2V22"/></>,
    linkedin: <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7m0-10v.1M11 17v-7m0 3a3 3 0 0 1 6 0v4"/></>,
    arrow: <path d="M5 12h14m-6-6 6 6-6 6"/>, menu: <path d="M4 6h16M4 12h16M4 18h16"/>, close: <path d="m6 6 12 12M18 6 6 18"/>,
    code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-16-4 20"/>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    book: <><path d="M12 6v15M3 4h4a5 5 0 0 1 5 5 5 5 0 0 1 5-5h4v14h-4a5 5 0 0 0-5 3 5 5 0 0 0-5-3H3Z"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}
function ProjectVisual({ project }: { project: Project }) {
  if (project.image) return <div className="project-visual photo" style={{ backgroundImage: 'linear-gradient(90deg, #10162288, transparent), url('+project.image+')' }}><span>ALTO PADRÃO</span></div>
  if (project.kind === 'valid') return <div className="project-visual valid"><div className="document"><div className="document-lines"><i/><i/><i/><i/></div><span className="scan"><Icon name="check" size={17}/></span></div><strong>VALID<span>Análise documental</span></strong></div>
  if (project.kind === 'books') return <div className="project-visual books"><div className="mini-code"><span>GET <b>/livros</b></span><span>POST <b>/livros</b></span><span>PUT <b>/livros/id</b></span></div><Icon name="book" size={43}/></div>
  return <div className="project-visual sofa"><div className="sofa-word">Vapt<span>Sofá Clean</span></div><div className="sofa-symbol"><i/><i/><i/></div></div>
}
function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  return <article className={'project-card'+(featured?' featured':'')}>
    <ProjectVisual project={project}/>
    <div className="project-info">
      <h3>{project.title}</h3><p>{project.description}</p>
      <div className="tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
      <div className="project-links"><a href={github+'/'+project.repo} target="_blank" rel="noreferrer" aria-label={'Código de '+project.title}><Icon name="github" size={16}/> Código</a>{project.live && <a href={project.live} target="_blank" rel="noreferrer">Visitar <Icon name="arrow" size={14}/></a>}</div>
    </div>
  </article>
}
function SectionHeading({children, id}: {children: ReactNode; id?: string}) {
  return <div className="section-heading"><h2 id={id}>{children}</h2><span/></div>
}
function App() {
  const [theme, setTheme] = useState<'dark'|'light'>(()=>localStorage.getItem('portfolio-theme')==='light'?'light':'dark')
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState(1)
  const [milestone, setMilestone] = useState(2)
  const [photoFailed, setPhotoFailed] = useState(false)
  useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem('portfolio-theme',theme);document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#0b1421':'#f2f6fc')},[theme])
  const move = (delta:number) => setActive(prev=>(prev+delta+projects.length)%projects.length)
  const nav = [['Início','inicio'],['Sobre mim','sobre'],['Projetos','projetos'],['Trajetória','trajetoria'],['Contato','contato']]
  return <>
    <header className="header"><div className="nav-inner">
      <a className="brand" href="#inicio">Adriano<span>.</span></a>
      <button className="mobile-toggle icon-button" aria-label={menu?'Fechar menu':'Abrir menu'} aria-expanded={menu} onClick={()=>setMenu(!menu)}><Icon name={menu?'close':'menu'}/></button>
      <nav className={menu?'nav open':'nav'} aria-label="Navegação principal">{nav.map(([label,id])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{label}</a>)}</nav>
      <div className="theme-switch" aria-label="Tema"><button aria-label="Tema claro" aria-pressed={theme==='light'} onClick={()=>setTheme('light')}><Icon name="sun" size={16}/></button><button aria-label="Tema escuro" aria-pressed={theme==='dark'} onClick={()=>setTheme('dark')}><Icon name="moon" size={16}/></button></div>
    </div></header>
    <main className="main">
      <section id="inicio" className="hero">
        <div className="hero-art" aria-hidden="true"><div className="hero-orbit"/><div className="code-decoration"><Icon name="code" size={32}/></div></div>
        <div className="portrait-area"><div className="portrait-frame"><div className="portrait">{!photoFailed?<img src={avatar} alt="Foto de perfil de Adriano no GitHub" onError={()=>setPhotoFailed(true)}/>:<span>AB</span>}</div></div></div>
        <div className="hero-copy"><p className="eyebrow">DESENVOLVEDOR DE SOFTWARE</p><h1>Olá, eu sou <strong>Adriano.</strong></h1><p>Desenvolvedor apaixonado por transformar ideias em soluções digitais. Aqui você encontra alguns dos meus projetos e um pouco da minha trajetória.</p>
          <div className="skills" aria-label="Tecnologias">{skills.map(([key,label])=><span className="skill" key={key} title={label}><img src={'/icons/'+key+'.svg'} alt={label} width="32" height="32"/></span>)}</div>
          <div className="hero-actions"><a className="button primary" href="#projetos">Ver projetos <Icon name="arrow" size={17}/></a><a className="button secondary" href="#contato">Entre em contato</a></div>
        </div>
        <svg className="hero-wave" viewBox="0 0 480 170" fill="none" aria-hidden="true"><path d="M0 165C78 132 133 48 188 64S167 125 249 93 376 14 480 1" stroke="currentColor" strokeWidth="1.7"/></svg>
      </section>
      <section id="projetos" className="projects section" aria-labelledby="projects-title">
        <div className="projects-heading"><SectionHeading id="projects-title">Projetos</SectionHeading><div className="arrow-group"><button className="icon-button" onClick={()=>move(-1)} aria-label="Projeto anterior"><Icon name="left" size={17}/></button><button className="icon-button" onClick={()=>move(1)} aria-label="Próximo projeto"><Icon name="right" size={17}/></button></div></div>
        <div className="carousel" aria-roledescription="carrossel" aria-label="Projetos desenvolvidos" onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}}}>
          <button className="side-arrow icon-button" onClick={()=>move(-1)} aria-label="Projeto anterior"><Icon name="left"/></button>
          <div className="project-track">{[-1,0,1].map(offset=>{const i=(active+offset+projects.length)%projects.length;return <div className={'slide '+(offset===0?'active':'neighbor')} key={offset}><ProjectCard project={projects[i]} featured={offset===0}/></div>})}</div>
          <button className="side-arrow icon-button" onClick={()=>move(1)} aria-label="Próximo projeto"><Icon name="right"/></button>
        </div>
        <div className="indicators" aria-label="Selecionar projeto">{projects.map((p,i)=><button key={p.title} className={i===active?'dot current':'dot'} aria-label={'Mostrar '+p.title} aria-current={i===active?'true':undefined} onClick={()=>setActive(i)}/>)}</div>
        <span className="sr-only" aria-live="polite">{projects[active].title}</span>
      </section>
      <section id="trajetoria" className="section journey" aria-labelledby="journey-title">
        <SectionHeading id="journey-title">Minha trajetória</SectionHeading>
        <div className="timeline">
          <svg className="timeline-curve" viewBox="0 0 1000 156" preserveAspectRatio="none" aria-hidden="true"><path d="M0 95 C53 65 100 67 147 80 S254 121 347 106 S465 29 558 56 S674 112 761 88 S874 22 1000 64" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
          <div className="timeline-points">{milestones.map((m,i)=><button key={m.title} className={'timeline-point point-'+i+(i===milestone?' selected':'')} onClick={()=>setMilestone(i)} aria-pressed={i===milestone}><span className="point-dot"/><span className="point-title">{m.title}</span><span className="point-date">{m.date}</span></button>)}</div>
        </div>
        <div className="milestone-detail" aria-live="polite"><span>{milestones[milestone].date}</span><div><h3>{milestones[milestone].title}</h3><p>{milestones[milestone].detail}</p></div></div>
      </section>
      <section id="sobre" className="section about"><SectionHeading>Sobre mim</SectionHeading><div className="about-content"><p>Sou Adriano Bendazzoli, técnico em Informática para Internet pela ETEC Prof. Maria Cristina Medeiros. Tenho interesse em desenvolvimento Full Stack, inteligência artificial e engenharia de software. Busco evoluir através de projetos práticos, experiências colaborativas e da minha primeira oportunidade profissional em tecnologia.</p><div className="about-interests"><span>Full Stack</span><span>Inteligência artificial</span><span>APIs</span></div></div></section>
    </main>
    <footer id="contato" className="footer"><div className="footer-inner"><div><a className="brand" href="#inicio">Adriano<span>.</span></a><p>Vamos conversar sobre tecnologia e novos projetos?</p></div><div className="socials"><a href={github} target="_blank" rel="noreferrer"><Icon name="github" size={19}/> GitHub</a><a href={linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" size={19}/> LinkedIn</a></div><small>© {new Date().getFullYear()} Adriano Bendazzoli.</small></div></footer>
  </>
}
createRoot(document.getElementById('root')!).render(<App/>)
