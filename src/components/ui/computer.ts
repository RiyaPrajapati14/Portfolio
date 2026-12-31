import {
  Mesh, OrthographicCamera, PCFSoftShadowMap, Scene, WebGLRenderer,
  type Material, type Texture,
} from 'three'
import { createModel } from './model'
import type { Theme } from '../../theme'

export function mountComputer(host: HTMLElement, setReady: (ready: boolean) => void, theme: Theme) {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('webgl2', {alpha:true, antialias:true})
  if (!context) return
  const renderer = new WebGLRenderer({ canvas, context, alpha:true, antialias:true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFSoftShadowMap
  const scene = new Scene()
  const camera = new OrthographicCamera(-3.49,3.49,2.71,-3.69,.1,30)
  camera.position.z = 10
  const { root, computer, code, star, faces, phosphor, key, blendTheme, setTheme: recolor } = createModel(theme)
  scene.add(root)
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let inView = false
  let frame = 0
  let last = 0
  let pitch = .31
  let yaw = -.49
  let targetPitch = pitch
  let targetYaw = yaw
  let pointer: {id: number, x:number, y:number, yaw:number, pitch:number} | null = null
  let heartUntil = 0
  let hover = 0
  let dirty = true
  let rendered = false
  const draw = (time: number) => {
    frame = 0
    if (!inView || document.hidden) return
    const reduced = motion.matches
    const moving = Math.abs(yaw-targetYaw) + Math.abs(pitch-targetPitch) > .0001
    const index = time < heartUntil ? 2 : (!reduced && time % 5100 > 4900 ? 1 : 0)
    const change = phosphor.map !== faces[index]
    if (change) phosphor.map = faces[index]

    if (dirty || moving || change || (!reduced && time - last > 32)) {
      last = time
      const rate = reduced ? 1 : .22
      yaw += (targetYaw - yaw)*rate
      pitch += (targetPitch - pitch)*rate
      const t = reduced ? 0 : time*.001
      computer.rotation.set(pitch, yaw + (reduced || pointer ? 0 : hover*.034), 0)
      // Keep the keyboard in view when the long side faces the camera.
      const turn = Math.abs(Math.sin((yaw + .49) / 2))
      computer.scale.setScalar(1 - .105 * Math.min(1, turn * 4 + Math.abs(pitch - .31)))
      computer.position.y = .03*Math.sin(t*1.32)
      code.position.y = 1.53 + Math.sin(t*1.22)*.075
      star.position.y = .72 - Math.sin(t*1.25)*.068
      star.rotation.y = -.29 + .22*Math.sin(t*1.3)
      blendTheme(time, reduced)
      renderer.render(scene, camera)
      if (!rendered) {
        setReady(true)
        rendered = true
      }
      dirty = false
    }
    if (!reduced || moving || index === 2) frame = requestAnimationFrame(draw)
  }
  function refresh() {
    dirty = true
    if (!frame) frame = requestAnimationFrame(draw)
  }
  function react() {
    heartUntil = performance.now()+1500
    refresh()
  }
  const limit = (value: number) => Math.max(-.18, Math.min(.63,value))
  canvas.onpointerdown = e => {
    if (pointer || e.button !== 0) return
    canvas.setPointerCapture(e.pointerId)
    pointer = { id:e.pointerId, x:e.clientX, y:e.clientY, yaw, pitch }
    canvas.classList.add('grabbing')
  }
  canvas.onpointermove = e => {
    if (!pointer) {
      hover = e.offsetX / host.clientWidth * 2 - 1
      return
    }
    if (e.pointerId !== pointer.id) return
    targetYaw = pointer.yaw + (e.clientX-pointer.x)*5/host.clientWidth
    targetPitch = limit(pointer.pitch + (e.clientY-pointer.y)*.004)
    refresh()
  }
  canvas.onpointerleave = () => { hover = 0 }
  canvas.onpointerup = e => {
    if (pointer?.id === e.pointerId && Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y) < 6) react()
  }
  canvas.onlostpointercapture = () => {
    pointer = null
    canvas.classList.remove('grabbing')
  }
  canvas.onkeydown = e => {
    switch(e.key) {
      case 'ArrowLeft': targetYaw -= .25; break
      case 'ArrowRight': targetYaw += .25; break
      case 'ArrowUp': targetPitch = limit(targetPitch-.1); break
      case 'ArrowDown': targetPitch = limit(targetPitch+.1); break
      case 'Home': targetYaw = -.49; targetPitch = .31; break
      case 'Enter': case ' ': react(); break
      default: return
    }
    e.preventDefault()
    refresh()
  }
  canvas.tabIndex = 0
  canvas.setAttribute('role','group')
  canvas.setAttribute('aria-label','3D computer. Drag or use arrow keys to rotate. Home resets the view. Press Enter for a heart.')
  host.appendChild(canvas)
  const resize = new ResizeObserver(() => {
    renderer.setSize(host.clientWidth, host.clientHeight, false)
    cancelAnimationFrame(frame)
    dirty = true
    draw(performance.now())
  })
  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting
    refresh()
  })
  resize.observe(host)
  visibility.observe(host)
  motion.addEventListener('change', refresh)
  document.addEventListener('visibilitychange', refresh)
  canvas.addEventListener('webglcontextlost', () => {
    rendered = false
    cancelAnimationFrame(frame)
    frame = 0
    setReady(false)
  })
  canvas.addEventListener('webglcontextrestored', refresh)
  function dispose() {
    resize.disconnect()
    visibility.disconnect()
    cancelAnimationFrame(frame)
    document.removeEventListener('visibilitychange', refresh)
    motion.removeEventListener('change', refresh)
    const textures = new Set<Texture>(faces)
    const materials = new Set<Material>()
    root.traverse(child => {
      if (child instanceof Mesh) {
        child.geometry.dispose()
        materials.add(child.material)
        if (child.material.map) textures.add(child.material.map)
      }
    })
    materials.forEach(mat => mat.dispose())
    textures.forEach(texture => texture.dispose())
    key.shadow.dispose()
    renderer.dispose()
    canvas.remove()
  }
  return {
    dispose,
    setTheme(next: Theme) {
      recolor(next)
      refresh()
    },
  }
}