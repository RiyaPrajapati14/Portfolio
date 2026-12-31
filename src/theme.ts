export const themeDuration = 1300
export const defaultColor = '#1253d3'
export const tangerine = '#ff713d'
export type Mode = 'dark' | 'light'
export const hexColor = /^#[0-9a-f]{6}$/i
const key = 'riya-theme-color'

export function savedMode(): Mode {
  return document.documentElement.dataset.mode === 'light' ? 'light' : 'dark'
}

export function savedColor() {
  try {
    const value = localStorage.getItem(key)
    if (value && hexColor.test(value)) return value.toLowerCase()
  } catch { /* Storage can be disabled in private browsing. */ }
  return defaultColor
}

function luminance([r, g, b]: number[]) {
  const linear = (channel: number) => {
    const s = channel / 255
    return s <= .04045 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4
  }
  return .2126 * linear(r) + .7152 * linear(g) + .0722 * linear(b)
}

export function themeColors(color: string) {
  const channels = [1, 3, 5].map(start => parseInt(color.slice(start, start + 2), 16))
  const [r, g, b] = channels
  const high = Math.max(...channels)
  const low = Math.min(...channels)
  const range = high - low
  const hue = !range ? 0 : 60 * (high === r ? (g-b)/range : high === g ? 2 + (b-r)/range : 4 + (r-g)/range)

  // The button keeps the chosen color. Text needs separate contrast on pale and dark surfaces.
  function readableAccent(onLight: boolean) {
    const rgb = [...channels]
    while (onLight ? luminance(rgb) > .15 : luminance(rgb) < .26) {
      rgb.forEach((v, i) => { rgb[i] = Math.round(v + ((onLight ? 0 : 255) - v) * .08) })
    }
    return '#' + rgb.map(v => v.toString(16).padStart(2,'0')).join('')
  }
  const lightText = luminance(channels) < .18
  return {
    color, accent: readableAccent(false), lightAccent: readableAccent(true), lightText,
    fallback: color === defaultColor ? 'none' :
      `hue-rotate(${hue - 220}deg) saturate(${Math.min(1,range/128)})`,
  }
}

export type Theme = ReturnType<typeof themeColors>

export function applyTheme(theme: Theme, mode: Mode) {
  const root = document.documentElement
  // The first paint uses the saved palette immediately, including after a reload.
  const previous = root.style.getPropertyValue('--selected')
  if (previous && (previous !== theme.color || root.dataset.mode !== mode)) {
    root.style.setProperty('--theme-duration', themeDuration + 'ms')
  }
  root.dataset.mode = mode
  root.style.setProperty('--accent', mode === 'light' ? theme.lightAccent : theme.accent)
  root.style.setProperty('--tint', theme.accent)
  root.style.setProperty('--selected', theme.color)
  root.style.setProperty('--button-text', theme.lightText ? '#fff' : '#000')
  root.style.setProperty('--fallback', theme.fallback)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', mode === 'light' ? '#f9faff' : '#101117')
  try {
    localStorage.setItem('riya-theme-mode', mode)
    if (theme.color === defaultColor) localStorage.removeItem(key)
    else localStorage.setItem(key, theme.color)
  } catch { /* The theme still works for the current visit. */ }
}