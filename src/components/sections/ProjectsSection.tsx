import { useRef, useState, type PointerEvent } from 'react'
import { ArrowUpRight, ChevronDown, Github, Flower2, Home, ShoppingBag, Wallet, X } from 'lucide-react'
import { profile, projects, type Project } from '../../data/work'

function tiltPreview(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const el = event.currentTarget
  const rect = el.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width
  const y = (event.clientY - rect.top) / rect.height
  el.style.setProperty('--tilt-x', (0.5 - y) * 12 + 'deg')
  el.style.setProperty('--tilt-y', (x - 0.5) * 16 + 'deg')
  el.style.setProperty('--spot-x', x * 100 + '%')
  el.style.setProperty('--spot-y', y * 100 + '%')
}

function Preview({ art }: { art: Project['art'] }) {
  return <div className={'preview ' + art} onPointerMove={tiltPreview} aria-hidden="true">
    {art === 'home' && <div className="sample property">
      <b><Home/> PropValue</b>
      <div className="building">
        <div/><div/><div/>
      </div>
      <small>Estimated property value</small>
      <strong>₹1.28 Cr</strong>
      <span>Koramangala, Bengaluru</span>
    </div>}
    {art === 'gifts' && <div className="sample boutique">
      <b><Flower2/> EverAura Creations <ShoppingBag/></b>
      <div className="shop-art">
        <strong>Handmade<br/><em>with love.</em></strong>
        <div className="gift-box"><i/><i/></div>
      </div>
    </div>}
    {art === 'finance' && <div className="sample spending">
      <b><Wallet/> FinFlow</b>
      <small>Total balance</small><strong>₹42,350</strong>
      <svg viewBox="0 0 300 90">
        <defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#76f9bb" stopOpacity=".5"/><stop offset="1" stopColor="#76f9bb" stopOpacity="0"/></linearGradient></defs>
        <path d="M0 63 22 55 38 60 72 35 87 36 102 49 126 40 142 20 157 28 170 27 192 47 208 39 214 28 245 13 260 22 286 6 300 0V90H0" fill="url(#area)"/>
        <path d="M0 63 22 55 38 60 72 35 87 36 102 49 126 40 142 20 157 28 170 27 192 47 208 39 214 28 245 13 260 22 286 6 300 0" fill="none" stroke="#76f9bb" strokeWidth="2.5"/>
      </svg>
    </div>}
  </div>
}

function ProjectDetails({ project, close }: { project: Project, close: () => void }) {
  const dialog = useRef<HTMLDialogElement | null>(null)
  return <dialog ref={node => {
    if (node && !node.open) node.showModal()
    dialog.current = node
  }} aria-labelledby="project-name" onClose={close} onClick={e => {
    if (e.target === e.currentTarget) dialog.current?.close()
  }}>
    <div className="details-inner">
      <button aria-label="Close details" className="circle" onClick={() => dialog.current?.close()}><X/></button>
      <small>{project.category}</small>
      <h2 id="project-name">{project.name}</h2>
      <p>{project.summary}</p>
      <p>{project.detail}</p>
      <div className="tags">{project.tools.map(t => <span key={t}>{t}</span>)}</div>
      <a className="primary" href={profile.github + '/' + project.repo} target="_blank" rel="noreferrer">View on GitHub <ArrowUpRight size={18}/></a>
    </div>
  </dialog>
}

export function ProjectsSection() {
  const [expanded, setExpanded] = useState(false)
  const [selected, setSelected] = useState<Project | null>(null)
  return <section id="projects" className="wrap section">
    <div className="section-title">
      <h2>Selected projects<span>.</span></h2>
      <a className="github" href={profile.github + '?tab=repositories'} target="_blank" rel="noreferrer">
        <Github size={18}/><span>View GitHub</span> <ArrowUpRight size={17}/>
      </a>
    </div>
    <div className="cards">
      {projects.slice(0, 3).map(project => <button key={project.repo} className="project-card"
        onClick={() => setSelected(project)} aria-haspopup="dialog">
        <Preview art={project.art}/>
        <span className="card-name">{project.name} <ArrowUpRight size={22}/></span>
        <span className="summary">{project.summary}</span>
        <span className="tags">{project.tools.map(t => <span key={t}>{t}</span>)}</span>
      </button>)}
    </div>
    <div id="other-projects" hidden={!expanded}>
      {projects.slice(3).map(project => <button className="project-row" key={project.repo}
        onClick={() => setSelected(project)} aria-haspopup="dialog">
        {project.name}<small>{project.category}</small><ArrowUpRight/>
      </button>)}
    </div>
    <button className="more" aria-expanded={expanded} aria-controls="other-projects" onClick={() => setExpanded(!expanded)}>
      {expanded ? 'Show fewer projects' : 'Show all 7 projects'} <ChevronDown size={17}/>
    </button>
    {selected && <ProjectDetails project={selected} close={() => setSelected(null)}/>}
  </section>
}