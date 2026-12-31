import { ArrowDown, Github, Linkedin, Rotate3d } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { profile } from '../../data/work'
import type { Theme } from '../../theme'

function Desktop({ theme }: { theme: Theme }) {
  const controller = useRef<ReturnType<typeof import('../ui/computer').mountComputer>>(undefined)
  const current = useRef(theme)
  useEffect(() => {
    current.current = theme
    controller.current?.setTheme(theme)
  }, [theme])
  const host = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const [previewReady, setPreviewReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    import('../ui/computer').then(({ mountComputer }) => {
      if (!cancelled && host.current) {
        controller.current = mountComputer(host.current, setReady, current.current)
      }
    }).catch(() => setReady(false))
    return () => {
      cancelled = true
      controller.current?.dispose()
      controller.current = undefined
    }
  }, [])

  return <div className="desktop">
    <div className={'scene' + (ready ? ' interactive' : '')} ref={host}>
      {!ready && !previewReady && <div className="loading-computer" aria-hidden="true"><i/><i/></div>}
      <img onLoad={() => setPreviewReady(true)} onError={() => setPreviewReady(true)} src="/desktop.webp" width="1200" height="1100" alt="A smiling retro computer with a mechanical keyboard" />
    </div>
    {ready && <div className="drag"><Rotate3d size={17}/> Drag to rotate</div>}
  </div>
}

export function HeroSection({ theme }: { theme: Theme }) {
  return <section id="home">
    <div className="wrap intro">
      <div className="hero-copy">
        <p className="status"><i/> Open to opportunities</p>
        <h1>Riya<br/>Prajapati<span>.</span></h1>
        <p className="role">Full-stack Developer <span>&amp;</span> ML Enthusiast</p>
        <p className="description">I build web apps, from a storefront for handmade gifts to a home price simulator.</p>
        <div className="actions">
          <a className="primary" href="#projects">View projects <ArrowDown size={18}/></a>
          <a className="circle" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Github/></a>
          <a className="circle" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><Linkedin/></a>
        </div>
      </div>
      <Desktop theme={theme}/>
    </div>
  </section>
}