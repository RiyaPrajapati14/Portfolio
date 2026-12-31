import { useEffect, useRef, useState } from 'react'
import { Check, Palette, Pipette, RotateCcw } from 'lucide-react'
import { defaultColor, hexColor, tangerine, themeDuration } from '../../theme'

const presets = [
  ['Cobalt', defaultColor], ['Tangerine', tangerine], ['Honey', '#ffbe49'], ['Mint', '#47dfac'],
  ['Sky', '#57bcff'], ['Violet', '#ab8cff'], ['Rose', '#ff76ac'],
]

// A translucent wave travels from the control, even when the palette is closed mid-animation.
function colorWave(source: HTMLElement, color: string) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const bounds = source.getBoundingClientRect()
  const x = bounds.left + bounds.width / 2
  const y = bounds.top + bounds.height / 2
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  // Limit overlapping waves when visitors move quickly between swatches.
  document.querySelectorAll('.color-wave').forEach((el, i, all) => {
    if (i < all.length - 1) el.remove()
  })
  const wave = document.createElement('div')
  wave.className = 'color-wave'
  wave.setAttribute('aria-hidden', 'true')
  Object.assign(wave.style, { left: x + 'px', top: y + 'px', color })
  document.body.append(wave)
  const sweep = wave.animate([
    { transform: 'scale(.02)', opacity: 0 },
    { opacity: 1, offset: .19 },
    { opacity: .65, offset: .61 },
    { transform: 'scale(' + radius / 150 + ')', opacity: 0 },
  ], { duration: themeDuration, easing: 'cubic-bezier(.22,.56,.33,1)' })
  sweep.onfinish = sweep.oncancel = () => wave.remove()
}

type Props = {
  color: string
  onChange: (color: string) => void
  onOpen: () => void
}

export function ThemePicker({color, onChange, onOpen}: Props) {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState(color)
  const picker = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    function outside(event: Event) {
      if (!picker.current?.contains(event.target as Node)) setOpen(false)
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  function select(value: string, source?: HTMLElement) {
    setDraft(value)
    const hex = value.startsWith('#') ? value : '#' + value
    if (!hexColor.test(hex) || hex.toLowerCase() === color) return
    if (source) colorWave(source, hex)
    onChange(hex.toLowerCase())
  }

  return <div className="theme-picker" ref={picker}>
    <button ref={trigger} className="circle palette" aria-label="Choose theme color"
      aria-expanded={open} aria-controls="theme-panel" title="Choose theme color"
      onClick={() => {
        if (!open) { onOpen(); setDraft(color) }
        setOpen(!open)
      }}>
      <Palette/>
    </button>
    {open && <div className="theme-panel" id="theme-panel" role="group" aria-label="Theme color">
      <div className="theme-heading">
        <strong>Theme color</strong>
        <button className="reset" onClick={e => select(defaultColor, e.currentTarget)}><RotateCcw size={14}/> Reset</button>
      </div>
      <div className="swatches">
        {presets.map(([name, value]) =>
          <button key={name} title={name} aria-label={name} aria-pressed={value === color}
            style={{backgroundColor: value, color: value === defaultColor ? 'white' : '#111'}} onClick={e => select(value, e.currentTarget)}>
            {color === value && <Check size={17} strokeWidth={2.6}/>}
          </button>
        )}
      </div>
      <div className="custom-row">
        <label><Pipette size={16}/> Custom
          <input type="color" aria-label="Custom theme color" value={color} onChange={e => select(e.target.value)}/>
        </label>
        <input className="hex" value={draft} aria-label="Hex color" spellCheck={false} maxLength={7}
          onFocus={e => e.target.select()} onBlur={() => setDraft(color)}
          onChange={e => select(e.target.value.trim(), e.currentTarget)}
          onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur() }}/>
      </div>
    </div>}
  </div>
}