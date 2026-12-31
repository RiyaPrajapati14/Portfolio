import {
  CanvasTexture, CatmullRomCurve3, Color, DirectionalLight,
  ExtrudeGeometry, Group, HemisphereLight, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PlaneGeometry, Shape, SRGBColorSpace, TubeGeometry, Vector3,
  type BufferGeometry, type Material,
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { tangerine, themeDuration, type Theme } from '../../theme'

function painted(w: number, h: number, paint: (context: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  paint(canvas.getContext('2d')!)
  const map = new CanvasTexture(canvas)
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 4
  return map
}

function paintFace(ctx: CanvasRenderingContext2D, expression: 'smile' | 'blink' | 'heart') {
  const background = ctx.createRadialGradient(370, 280, 16, 384, 280, 435)
  background.addColorStop(0, '#292931')
  background.addColorStop(.7, '#1e1e23')
  background.addColorStop(1, '#09090e')
  ctx.fillStyle = background
  ctx.fillRect(0, 0, 768, 576)
  ctx.shadowColor = '#ffffff'
  ctx.shadowBlur = 30
  ctx.fillStyle = '#ffffff'
  const pixels = (x: number, y: number, w: number, h: number) => {
    for (let i = 0; i < 2; i++) ctx.fillRect(384 + x * 16, 288 + y * 16, w * 16, h * 16)
  }
  if (expression === 'heart') {
    const rows = [3, 5, 6, 6, 6, 5, 4, 3, 2, 1]
    rows.forEach((r, i) => {
      const gap = i < 2 ? 2 - i : 0
      for (const side of [-1, 1]) pixels(side === -1 ? -r*1.6 : gap*1.6, (i-5)*1.6, (r-gap)*1.6, 1.6)
    })
  } else {
    for (const x of [-9, 6]) {
      if (expression === 'blink') pixels(x-.5, -3, 4, 1.4)
      else pixels(x, -8, 3, 6)
    }
    pixels(-4, 6, 8, 2)
    for (const s of [-1, 1]) {
      pixels(s * 5 - 1, 4.5, 2, 2)
      pixels(s * 6.75 - 1, 2, 2, 3)
    }
  }
  ctx.shadowBlur = 0
  for (let y = 0; y < 576; y += 6) {
    ctx.fillStyle = 'rgba(8,0,0,.21)'
    ctx.fillRect(0, y, 768, 2)
  }
  const shine = ctx.createLinearGradient(230, 0, 345, 510)
  shine.addColorStop(0, '#ffead738')
  shine.addColorStop(.42, '#fff6ed03')
  shine.addColorStop(.43, '#ffffff00')
  shine.addColorStop(1, '#ffa5740a')
  ctx.fillStyle = shine
  ctx.fillRect(0, 0, 768, 576)
}

export function createModel(theme: Theme) {
  const root = new Group()
  const computer = new Group()
  root.add(computer)
  const plastic = (color: string, roughness = .5) => new MeshStandardMaterial({ color, roughness })
  const cream = plastic('#ffdcb4')
  const ivory = plastic('#fff1d8')
  const shell = plastic('#d3b79c')
  const clay = plastic('#9d806a')
  const accent = plastic('#ff580d', .32)
  const graphite = plastic('#322a29')
  const dark = plastic('#191316')
  
  const add = (parent: Group, geometry: BufferGeometry, material: Material, x: number, y: number, z: number) => {
    const item = new Mesh(geometry, material)
    item.position.set(x, y, z)
    item.castShadow = item.receiveShadow = true
    parent.add(item)
    return item
  }
  const box = (group: Group, material: Material, size: number[], position: number[], r = .03) =>
    add(group, new RoundedBoxGeometry(size[0], size[1], size[2], r > .07 ? 5 : 2, r),
      material, position[0], position[1], position[2])
  const part = (material: Material, size: number[], position: number[], r?: number) =>
    box(computer, material, size, position, r)

  // Injection moulded case with a seam, a smaller rear shell and a recessed CRT.
  part(shell, [3.16, 3.08, 1.87], [0, .43, -.4], .21)
  part(clay, [2.64, 2.63, .48], [0, .48, -1.36], .18)
  part(graphite, [2.99, 2.93, .1], [0, .43, .5])
  part(cream, [3.26, 3.18, .68], [0, .43, .875], .19)
  part(clay, [2.88, 2.3, .23], [0, .68, 1.122], .115)
  part(graphite, [2.795, 2.215, .29], [0, .68, 1.112], .145)
  const expressions = ['smile', 'blink', 'heart'] as const
  const faces = expressions.map(name => painted(768, 576, ctx => paintFace(ctx, name)))
  const phosphor = new MeshBasicMaterial({ map: faces[0] })
  const screen = part(phosphor, [2.665, 2.075, .44], [0, .68, 1.076], .22)
  screen.castShadow = screen.receiveShadow = false
  // The drive and small power light below the display.
  part(clay, [1.18, .155, .055], [.72, -.79, 1.198])
  part(dark, [1.12, .098, .048], [.72, -.79, 1.218])
  part(graphite, [.31, .132, .052], [-1.195, -.79, 1.207])
  const led = new MeshBasicMaterial({ color: '#ff7628' })
  part(led, [.2, .061, .04], [-1.195, -.79, 1.23])
  const badge = painted(256, 96, ctx => {
    ctx.fillStyle = '#4a3429'
    ctx.font = 'bold 65px monospace'
    ctx.fillText('RP-01', 12, 70)
  })
  const label = add(computer, new PlaneGeometry(.51, .19), new MeshBasicMaterial({map:badge, transparent:true}), -.725, -.79, 1.22)
  label.castShadow = false
  for (let i = 0; i < 10; i++) {
    for (const s of [-1, 1]) {
      part(graphite, [.032, .68, .063], [s*1.58, 1.33, .195 - .128*i], .014)
    }
  }
  for (let i = 0; i < 13; i++) {
    part(dark, [.085, .65, .04], [-1.08 + i*.18, 1.1, -1.6])
  }
  part(dark, [.66,.32,.16], [0,-.38,-1.6])
  // Separate the heart from its outline so the ink can fade without repainting the texture.
  const heart = new MeshBasicMaterial({ transparent:true })
  for (const border of [13, 0]) {
    const material = border ? new MeshBasicMaterial({color:'#fff6de', transparent:true}) : heart
    material.map = painted(320, 320, ctx => {
      ctx.fillStyle = '#fff'
      const rows = ['01100110','11111111','11111111','01111110','00111100','00011000']
      rows.forEach((row, i) => [...row].forEach((p, j) => {
        if (p === '1') ctx.fillRect(32 + j*32 - border, 64 + i*32 - border, 32 + border*2, 32 + border*2)
      }))
    })
    const decal = add(computer, new PlaneGeometry(.88,.88),material,border ? 1.585 : 1.587,.075,-.47)
    decal.rotation.set(0, Math.PI/2, -.17)
    decal.castShadow = false
  }
  // Low drive unit, key switches and a mechanical keyboard.
  part(graphite, [2.86, .2, 2.21], [0, -1.195, -.02], .065)
  part(shell, [3.37, .61, 2.72], [0, -1.546, -.02], .131)
  part(cream, [3.4, .64, .38], [0,-1.53,1.246], .098)
  for(let i = 0; i < 14; i++) part(graphite, [.06,.29,.045], [-1.4 + .112*i,-1.526,1.425], .017)
  part(clay, [.84,.33,.065], [1.02,-1.53,1.424], .032)
  part(accent, [.44,.254,.122], [.86,-1.53,1.489], .045)
  part(graphite, [.23,.254,.12], [1.265,-1.53,1.469])
  for(const i of [-1,1]) for(const j of [-1,1]) part(graphite,[.38,.14,.4],[1.25*i,-1.88,.92*j],.04)
  const keyboard = new Group()
  keyboard.position.set(-.31, -1.805, 2.445)
  keyboard.rotation.set(.12, -.055, 0)
  computer.add(keyboard)
  box(keyboard, cream, [3.44,.22,1.22], [0,0,0], .091)
  box(keyboard, graphite, [3.27,.065,1.036], [0,.108,0], .031)
  const layouts = [
    Array(13).fill(1), [1.4, ...Array(10).fill(1), 1.6],
    [1.75, ...Array(9).fill(1), 2.25], [1.3,1.1,1.1,5,1.2,1.1,1.1,1.1],
  ]
  layouts.forEach((keys, row) => {
    let left = -1.585
    keys.forEach((units, i) => {
      const width = units * 3.17 / 13
      const special = (!row && i === 0) || (row === 2 && i === keys.length - 1) || units === 5
      box(keyboard, special ? accent : (units > 1 ? clay : ivory),
        [width-.019, .162, .213], [left+width/2, .19, row*.24-.36], .032)
      left += width
    })
  })
  const cable = (points: number[][], mat: Material, radius: number) => {
    const curve = new CatmullRomCurve3(points.map(p => new Vector3(...p)))
    add(computer, new TubeGeometry(curve, points.length*7, radius, 9), mat, 0,0,0)
  }
  cable([[1.4,-1.57,-.65],[2.2,-1.67,-.75],[2.7,-1.78,-.33],[2.65,-1.88,.24],[2.01,-1.83,.8],[2,-1.85,1.84]],accent,.045)
  part(cream,[.62,.386,.89],[2,-1.8,2.14],.193)
  part(clay,[.028,.12,.31],[2,-1.65,1.98],.014)
  part(accent,[.083,.092,.177],[2,-1.598,2],.039)
  cable([[-.7,-1.55,1.23],[-.63,-1.65,1.6],[-.3,-1.7,1.86]],graphite,.045)

  // Batch the small plastic pieces by material so the keys and vents draw together.
  computer.updateMatrixWorld(true)
  for (const material of [cream, shell, clay, graphite, dark, accent, ivory]) {
    const pieces: Mesh[] = []
    computer.traverse(child => {
      if (child instanceof Mesh && child.material === material) pieces.push(child)
    })
    const geometry = mergeGeometries(pieces.map(piece => {
      const shape = piece.geometry.index ? piece.geometry.toNonIndexed() : piece.geometry
      return shape.applyMatrix4(piece.matrixWorld)
    }))
    pieces.forEach(piece => {
      piece.removeFromParent()
      piece.geometry.dispose()
    })
    add(computer, geometry, material, 0,0,0)
  }

  const code = new Group()
  function angle(side: number) {
    const shape = new Shape()
    shape.moveTo(side*.31,.235)
    shape.lineTo(side*.57,0)
    shape.lineTo(side*.31,-.235)
    shape.lineTo(side*.24,-.153)
    shape.lineTo(side*.419,0)
    shape.lineTo(side*.24,.153)
    shape.closePath()
    add(code, new ExtrudeGeometry(shape, {depth:.11, bevelSize:.018, bevelThickness:.017, bevelSegments:4}), accent,0,0,0)
  }
  angle(-1)
  angle(1)
  box(code,accent,[.144,.72,.153],[0,0,.05],.028).rotation.z = -.3
  code.position.set(-2.75, 1.53, .75)
  code.rotation.set(.15,.4,.23)
  root.add(code)

  const star = new Group()
  const spark = new Shape()
  spark.moveTo(0,.4)
  spark.quadraticCurveTo(.055,.055,.32,0)
  spark.quadraticCurveTo(.055,-.055,0,-.4)
  spark.quadraticCurveTo(-.055,-.055,-.32,0)
  spark.quadraticCurveTo(-.055,.055,0,.4)
  add(star, new ExtrudeGeometry(spark, {depth:.087, bevelSize:.021, bevelThickness:.03, bevelSegments:5}), accent,0,0,0)
  star.rotation.set(.18,-.29,-.2)
  star.position.set(2.64,.72,1)
  root.add(star)

  const key = new DirectionalLight('#fff3e6', 2.13)
  key.position.set(-4,6,4)
  key.castShadow = true
  key.shadow.mapSize.set(1024,1024)
  Object.assign(key.shadow.camera, { top:4, bottom:-4, left:-4, right:4, near:1, far:17 })
  key.shadow.normalBias = .018
  key.shadow.bias = -.0004
  key.shadow.radius = 3
  const rim = new DirectionalLight('#ff7d32', 3.9)
  rim.position.set(3, 2,-3)
  const fill = new DirectionalLight('#ffe9de', .5)
  fill.position.set(1,1, 5)
  const sky = new HemisphereLight('#ffede4', '#ff9869', 1.04)
  root.add(key, rim, fill, sky)

  function updateMaterials() {
    const original = theme.color === tangerine
    const tint = new Color(theme.accent)
    accent.color.set(original ? '#ff580d' : theme.color).lerp(tint, theme.lightText ? .4 : 0)
    phosphor.color.set(original ? '#ff923f' : theme.accent)
    heart.color.set(original ? '#fb541a' : theme.color)
    led.color.set(original ? '#ff7628' : theme.accent)
    rim.color.set(original ? '#ff7d32' : theme.accent)
    key.color.set(original ? '#fff3e6' : '#fffdf8')
    fill.color.set(original ? '#ffe9de' : '#ffffff')
    sky.color.set(original ? '#ffede4' : '#fffafa')
    sky.groundColor.set(original ? '#ff9869' : theme.accent)
    cream.color.set(original ? '#ffdcb4' : '#f8f4f2').lerp(tint, original ? 0 : .12)
    shell.color.set(original ? '#d3b79c' : '#b8b6b6').lerp(tint, original ? 0 : .1)
  }
  updateMaterials()

  // Capture the colors currently on screen, including partway through a previous blend.
  const colors = [accent.color, phosphor.color, heart.color, led.color, rim.color, key.color,
    fill.color, sky.color, sky.groundColor, cream.color, shell.color]
  const tracks = colors.map(color => ({color, start:color.clone(), end:color.clone()}))
  let started: number | undefined
  function setTheme(next: Theme) {
    if (theme.color === next.color) return
    theme = next
    tracks.forEach(({color, start}) => start.copy(color))
    updateMaterials()
    tracks.forEach(({color, start, end}) => {
      end.copy(color)
      color.copy(start)
    })
    started = performance.now()
  }

  function blendTheme(time: number, reduced: boolean) {
    if (started === undefined) return
    const t = reduced ? 1 : Math.max(0, Math.min(1, (time - started) / themeDuration))
    const progress = t * t * (3 - 2 * t)
    tracks.forEach(({color, start, end}) => color.lerpColors(start, end, progress))
    rim.intensity = 3.9 + .75 * Math.sin(Math.PI * progress)
    if (t === 1) started = undefined
  }
  return { root, computer, code, star, faces, phosphor, key, setTheme, blendTheme }
}