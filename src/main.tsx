import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { avatar, github, linkedin, milestones, skills } from './data'
import { Icon } from './Icon'
import { ProjectShowcase } from './ProjectShowcase'
import './styles.css'

function SectionHeading({children, id}: {children: ReactNode; id?: string}) {
  return <div className="section-heading"><h2 id={id}>{children}</h2><span/></div>
}
function App() {
  const [theme, setTheme] = useState<'dark'|'light'>(()=>localStorage.getItem('portfolio-theme')==='light'?'light':'dark')
  const [menu, setMenu] = useState(false)
  const [milestone, setMilestone] = useState(2)
  const [photoFailed, setPhotoFailed] = useState(false)
  useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem('portfolio-theme',theme);document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#0b1421':'#f2f6fc')},[theme])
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
      <ProjectShowcase/>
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
