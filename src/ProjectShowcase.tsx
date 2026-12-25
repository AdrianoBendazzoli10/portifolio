/// <reference types="vite/client" />
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, TouchEvent } from 'react'
import { github, projects } from './data'
import type { Project } from './data'
import { projectDetails } from './projectDetails'
import { Icon } from './Icon'
import { ProjectVisual } from './ProjectVisual'

const recordings = import.meta.glob<string>('./videos/*.{mp4,webm}', { eager: true, import: 'default', query: '?url' })
const offsets = [-3, -2, -1, 0, 1, 2, 3]
const wrap = (index: number) => (index % projects.length + projects.length) % projects.length

function ProjectCard({ project, featured, onOpen }: {
  project: Project; featured: boolean; onOpen: () => void
}) {
  return <article className={'project-card'+(featured?' featured':'')}>
    <ProjectVisual project={project}/>
    <div className="project-info">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
      <div className="project-links">
        <a href={github+'/'+project.repo} target="_blank" rel="noreferrer" aria-label={'Código de '+project.title}><Icon name="github" size={16}/> Código</a>
        {project.live && <a href={project.live} target="_blank" rel="noreferrer">Visitar <Icon name="arrow" size={14}/></a>}
      </div>
    </div>
    <button type="button" className="project-open" onClick={onOpen} aria-label={'Ver detalhes de '+project.title} aria-haspopup="dialog">
      <span>Detalhes <Icon name="arrow" size={14}/></span>
    </button>
  </article>
}

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [closing, setClosing] = useState(false)
  const [videoError, setVideoError] = useState(false)
  const detail = projectDetails[project.kind]
  const videoSrc = detail.videoUrl || recordings['./videos/'+project.repo+'.mp4'] || recordings['./videos/'+project.repo+'.webm']

  useLayoutEffect(()=>{
    const dialog = ref.current
    if (!dialog) return
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.showModal()
    return ()=>{
      if (dialog.open) dialog.close()
      document.body.style.overflow = previous
      trigger?.focus({ preventScroll:true })
    }
  },[])

  useEffect(()=>{
    if (!closing) return
    const timeout = window.setTimeout(onClose, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 190)
    return ()=>window.clearTimeout(timeout)
  },[closing,onClose])

  const close = () => {
    if (closing) return
    ref.current?.querySelector('video')?.pause()
    setClosing(true)
  }
  return <dialog ref={ref} className={'project-dialog'+(closing?' closing':'')} aria-labelledby="dialog-project-title"
    onCancel={event=>{event.preventDefault();close()}}
    onClick={event=>{
      if(event.target!==event.currentTarget)return
      const rect=event.currentTarget.getBoundingClientRect()
      if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)close()
    }}>
    <div className="dialog-shell">
      <header className="dialog-header">
        <div><p className="dialog-category">{detail.category}</p><h2 id="dialog-project-title">{project.title}</h2></div>
        <button type="button" autoFocus className="icon-button dialog-close" aria-label="Fechar detalhes do projeto" onClick={close}><Icon name="close" size={22}/></button>
      </header>
      <div className="dialog-content">
        <section className="dialog-video-section" aria-label="Demonstração do projeto">
          {videoSrc && !videoError ? <video className="demo-video" src={videoSrc} controls playsInline preload="metadata" onError={()=>setVideoError(true)} aria-label={'Demonstração de '+project.title}/>
          : <div className="video-placeholder">
              <ProjectVisual project={project}/>
              <div className="video-placeholder-content">
                <div className="video-symbol" aria-hidden="true"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m10 8 6 4-6 4Z" strokeLinejoin="round"/></svg></div>
                <strong>{videoError?'Vídeo indisponível':'Vídeo de demonstração em breve'}</strong>
                <span>{videoError?'Não foi possível carregar a gravação.':'Aqui será exibida a gravação do sistema em funcionamento.'}</span>
              </div>
            </div>}
        </section>
        <div className="dialog-summary">
          <section><h3>Sobre o projeto</h3><p>{detail.overview}</p></section>
          <section><h3>Como funciona</h3><p>{detail.workflow}</p></section>
          <section><h3>Principais funcionalidades</h3><ul className="dialog-features">{detail.features.map(feature=><li key={feature}><Icon name="check" size={17}/><span>{feature}</span></li>)}</ul></section>
          <section><h3>Tecnologias utilizadas</h3><div className="tags dialog-tags">{detail.technologies.map(tag=><span key={tag}>{tag}</span>)}</div></section>
          {detail.notes && <p className="dialog-note">{detail.notes}</p>}
          <div className="dialog-actions">
            <a className="button primary" href={github+'/'+project.repo} target="_blank" rel="noreferrer"><Icon name="github" size={18}/> Ver código-fonte <Icon name="arrow" size={16}/></a>
            {project.live && <a className="button secondary" href={project.live} target="_blank" rel="noreferrer">Visitar projeto <Icon name="arrow" size={16}/></a>}
            {detail.extraRepo && <a className="button secondary" href={github+'/'+detail.extraRepo.path} target="_blank" rel="noreferrer">{detail.extraRepo.label} <Icon name="arrow" size={16}/></a>}
          </div>
        </div>
      </div>
    </div>
  </dialog>
}

export function ProjectShowcase() {
  const [active, setActive] = useState(1)
  const [shift, setShift] = useState(0)
  const [selected, setSelected] = useState<Project|null>(null)
  const [compact, setCompact] = useState(()=>window.matchMedia('(max-width:650px)').matches)
  const drag = useRef<{x:number;y:number}|null>(null)
  const skipClickUntil = useRef(0)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const closeProject = useRef(()=>setSelected(null)).current

  useEffect(()=>{
    const media=window.matchMedia('(max-width:650px)')
    const sync=()=>setCompact(media.matches)
    media.addEventListener('change',sync)
    return ()=>media.removeEventListener('change',sync)
  },[])

  useEffect(()=>{
    if(shift===0)return
    const timeout=window.setTimeout(()=>{
      setActive(previous=>wrap(previous+shift))
      setShift(0)
    },window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:440)
    return ()=>window.clearTimeout(timeout)
  },[shift])

  const move = (delta:number) => {
    if(shift!==0||delta===0)return
    setShift(delta)
  }
  const goTo = (index:number) => {
    let delta=wrap(index-active)
    if(delta>projects.length/2)delta-=projects.length
    move(delta)
  }
  const touchStart = (event:TouchEvent) => {
    if(event.touches.length===1)drag.current={x:event.touches[0].clientX,y:event.touches[0].clientY}
  }
  const touchEnd = (event:TouchEvent) => {
    if(!drag.current)return
    const dx=event.changedTouches[0].clientX-drag.current.x
    const dy=event.changedTouches[0].clientY-drag.current.y
    drag.current=null
    if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4){
      skipClickUntil.current=Date.now()+400
      move(dx<0?1:-1)
    }
  }
  const current=wrap(active+shift)
  return <section id="projetos" className="projects section" aria-labelledby="projects-title">
    <div className="projects-heading">
      <div className="section-heading"><h2 id="projects-title" ref={headingRef}>Projetos</h2><span/></div>
      <div className="arrow-group"><button className="icon-button" onClick={()=>move(-1)} aria-label="Projeto anterior" aria-disabled={shift!==0}><Icon name="left" size={17}/></button><button className="icon-button" onClick={()=>move(1)} aria-label="Próximo projeto" aria-disabled={shift!==0}><Icon name="right" size={17}/></button></div>
    </div>
    <div className="carousel" aria-roledescription="carrossel" aria-label="Projetos desenvolvidos" onKeyDown={event=>{
      if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();move(event.key==='ArrowLeft'?-1:1)}
    }}>
      <button className="side-arrow icon-button" onClick={()=>move(-1)} aria-label="Projeto anterior" aria-disabled={shift!==0}><Icon name="left"/></button>
      <div className="project-window" onTouchStart={touchStart} onTouchEnd={touchEnd} onTouchCancel={()=>{drag.current=null}}>
        <div className={'project-track'+(shift!==0?' moving':'')} style={{'--shift':shift} as CSSProperties}>
          {offsets.map(offset=>{
            const project=projects[wrap(active+offset)]
            const visible=Math.abs(offset-shift)<=(compact?0:1)
            return <div className={'slide '+(offset===shift?'active':'neighbor')} key={offset} aria-hidden={!visible} inert={!visible}>
              <ProjectCard project={project} featured={offset===shift} onOpen={()=>{
                if(Date.now()<skipClickUntil.current||shift!==0)return
                setSelected(project)
              }}/>
            </div>
          })}
        </div>
      </div>
      <button className="side-arrow icon-button" onClick={()=>move(1)} aria-label="Próximo projeto" aria-disabled={shift!==0}><Icon name="right"/></button>
    </div>
    <div className="indicators" aria-label="Selecionar projeto">{projects.map((project,index)=><button key={project.title} className={index===current?'dot current':'dot'} aria-label={'Mostrar '+project.title} aria-current={index===current?'true':undefined} onClick={()=>goTo(index)}/>)}</div>
    <span className="sr-only" aria-live="polite">{projects[current].title}</span>
    {selected&&<ProjectDialog key={selected.repo} project={selected} onClose={closeProject}/>}
  </section>
}
