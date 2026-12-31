import { useEffect, useLayoutEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Linkedin, Menu, Moon, Sun, X } from 'lucide-react'
import { HeroSection } from './components/sections/HeroSection'
import { ProjectsSection } from './components/sections/ProjectsSection'
import { AboutSection } from './components/sections/AboutSection'
import { SkillsSection } from './components/sections/SkillsSection'
import { profile } from './data/work'
import { ThemePicker } from './components/ui/ThemePicker'
import { applyTheme, savedColor, savedMode, themeColors, type Mode } from './theme'

const sections = ['Home', 'Projects', 'About', 'Skills']

type HeaderProps = {
  color: string
  onColor: (color: string) => void
  mode: Mode
  onMode: (mode: Mode) => void
}

function Header({color, onColor, mode, onMode}: HeaderProps) {
  const light = mode === 'light'
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')

  function switchMode(button: HTMLButtonElement) {
    const next = light ? 'dark' : 'light'
    setOpen(false)
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onMode(next)
      return
    }
    const {left, top, width, height} = button.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    const style = document.documentElement.style
    style.setProperty('--switch-origin', x + 'px ' + y + 'px')
    style.setProperty('--switch-radius', Math.ceil(radius) + 'px')
    document.startViewTransition(() => flushSync(() => onMode(next)))
  }

  useEffect(() => {
    const update = () => {
      const items = [...sections, 'Contact'].filter(name =>
        document.getElementById(name.toLowerCase())!.getBoundingClientRect().top < innerHeight * 0.35
      )
      setActive(items[items.length - 1] || 'Home')
    }
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    update()
    window.addEventListener('scroll', update)
    window.addEventListener('keydown', close)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('keydown', close)
    }
  }, [])

  return <header>
    <div className="wrap header-row">
      <a href="#home" className="wordmark" aria-label="Riya Prajapati home" onClick={() => setOpen(false)}>RP<span>.</span></a>
      <nav className={open ? 'open' : ''} id="navigation" aria-label="Main">
        {sections.map(name => <a key={name} href={'#' + name.toLowerCase()}
          aria-current={active === name ? 'location' : undefined}
          onClick={() => setOpen(false)}>{name}</a>)}
      </nav>
      <button type="button" className="mode-switch" role="switch" aria-label="Light mode"
        aria-checked={light} title={light ? 'Switch to dark mode' : 'Switch to light mode'}
        onClick={event => switchMode(event.currentTarget)}>
        <span className="mode-track" aria-hidden="true">
          <Moon size={15}/><Sun size={16}/>
          <span className="mode-knob"><Moon size={16}/><Sun size={17}/></span>
        </span>
      </button>
      <ThemePicker color={color} onChange={onColor} onOpen={() => setOpen(false)}/>
      <a className="talk" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={17}/></a>
      <button type="button" className="menu" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}
        aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
    {open && <div className="scrim" onClick={() => setOpen(false)}/>}
  </header>
}

function Contact() {
  const [message, setMessage] = useState('')
  useEffect(() => {
    if (!message) return
    const timer = window.setTimeout(() => setMessage(''), 2800)
    return () => clearTimeout(timer)
  }, [message])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setMessage('Email copied')
    } catch {
      setMessage('Select the address to copy it')
    }
  }

  return <footer id="contact">
    <div className="wrap">
      <div className="section-title"><h2>Let’s talk<span>.</span></h2></div>
      <p>Have a project in mind or an opportunity to share?</p>
      <div className="address">
        <a href={'mailto:' + profile.email}>{profile.email}</a>
        <button className="circle" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
          {message === 'Email copied' ? <Check/> : <Copy/>}
        </button>
        <small role="status">{message}</small>
      </div>
      <div className="footer-line">
        <small>© {new Date().getFullYear()} Riya Prajapati</small>
        <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
        <a href="#home">Back to top <ArrowUp size={17}/></a>
      </div>
    </div>
  </footer>
}

export default function App() {
  const [theme, setTheme] = useState(() => themeColors(savedColor()))
  const [mode, setMode] = useState(savedMode)
  useLayoutEffect(() => applyTheme(theme, mode), [theme, mode])
  return <>
    <Header mode={mode} onMode={setMode} color={theme.color} onColor={color => setTheme(themeColors(color))}/>
    <main>
      <HeroSection theme={theme}/>
      <ProjectsSection/>
      <AboutSection/>
      <SkillsSection/>
    </main>
    <Contact/>
  </>
}