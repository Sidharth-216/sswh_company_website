import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three'

function createCanvasTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  repeatX = 1,
  repeatY = 1,
): CanvasTexture | null {
  if (typeof document === 'undefined') return null
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  draw(ctx, width, height)
  const tex = new CanvasTexture(canvas)
  tex.wrapS = RepeatWrapping
  tex.wrapT = RepeatWrapping
  tex.repeat.set(repeatX, repeatY)
  tex.colorSpace = SRGBColorSpace
  tex.needsUpdate = true
  return tex
}

export interface ProceduralTextureSet {
  concrete: CanvasTexture | null
  timber: CanvasTexture | null
  brushedSteel: CanvasTexture | null
  sand: CanvasTexture | null
  charcoal: CanvasTexture | null
  gravel: CanvasTexture | null
  grass: CanvasTexture | null
  tile: CanvasTexture | null
}

let cachedTextures: ProceduralTextureSet | null = null

export function getProceduralTextures(): ProceduralTextureSet {
  if (cachedTextures) return cachedTextures

  const concrete = createCanvasTexture(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#ddd9ce'
      ctx.fillRect(0, 0, w, h)
      // Subtle architectural concrete formwork panels + speckle
      for (let i = 0; i < 1800; i++) {
        const x = (i * 73) % w
        const y = (i * 137) % h
        const shade = 205 + ((i * 29) % 24)
        ctx.fillStyle = `rgb(${shade}, ${shade - 3}, ${shade - 9})`
        ctx.fillRect(x, y, 2, 2)
      }
      ctx.strokeStyle = 'rgba(130, 138, 132, 0.25)'
      ctx.lineWidth = 2
      ctx.strokeRect(1, 1, w - 2, h / 2 - 2)
      ctx.strokeRect(1, h / 2 + 1, w - 2, h / 2 - 2)
    },
    2,
    2,
  )

  const timber = createCanvasTexture(
    128,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#9b6e46'
      ctx.fillRect(0, 0, w, h)
      for (let x = 0; x < w; x += 16) {
        ctx.fillStyle = x % 32 === 0 ? '#8a5f39' : '#a87a50'
        ctx.fillRect(x, 0, 14, h)
        ctx.fillStyle = 'rgba(42, 26, 12, 0.25)'
        ctx.fillRect(x + 14, 0, 2, h)
      }
    },
    1,
    1,
  )

  const brushedSteel = createCanvasTexture(
    128,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = '#bcc8cf'
      ctx.fillRect(0, 0, w, h)
      for (let y = 0; y < h; y += 2) {
        const v = 178 + ((y * 19) % 28)
        ctx.fillStyle = `rgb(${v}, ${v + 5}, ${v + 10})`
        ctx.fillRect(0, y, w, 1)
      }
    },
    1,
    1,
  )

  const sand = createCanvasTexture(
    128,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = '#cfa96e'
      ctx.fillRect(0, 0, w, h)
      for (let i = 0; i < 1600; i++) {
        const x = (i * 53) % w
        const y = (i * 97) % h
        const v = 185 + ((i * 17) % 45)
        ctx.fillStyle = `rgb(${v}, ${v - 28}, ${v - 76})`
        ctx.fillRect(x, y, 2, 2)
      }
    },
    2,
    1,
  )

  const charcoal = createCanvasTexture(
    128,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = '#2d3237'
      ctx.fillRect(0, 0, w, h)
      for (let i = 0; i < 1400; i++) {
        const x = (i * 41) % w
        const y = (i * 89) % h
        const v = 30 + ((i * 13) % 34)
        ctx.fillStyle = `rgb(${v}, ${v + 3}, ${v + 7})`
        ctx.fillRect(x, y, 3, 3)
      }
    },
    2,
    1,
  )

  const gravel = createCanvasTexture(
    128,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = '#8b908b'
      ctx.fillRect(0, 0, w, h)
      for (let i = 0; i < 480; i++) {
        const x = (i * 67) % w
        const y = (i * 113) % h
        const v = 115 + ((i * 23) % 60)
        ctx.fillStyle = `rgb(${v}, ${v + 2}, ${v - 3})`
        ctx.beginPath()
        ctx.arc(x, y, 2 + (i % 3), 0, Math.PI * 2)
        ctx.fill()
      }
    },
    2,
    1,
  )

  const grass = createCanvasTexture(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#2b5940'
      ctx.fillRect(0, 0, w, h)
      for (let i = 0; i < 2200; i++) {
        const x = (i * 71) % w
        const y = (i * 127) % h
        const g = 85 + ((i * 31) % 45)
        ctx.fillStyle = `rgb(${Math.round(g * 0.48)}, ${g}, ${Math.round(g * 0.62)})`
        ctx.fillRect(x, y, 2, 4)
      }
    },
    6,
    6,
  )

  const tile = createCanvasTexture(
    128,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = '#d6e2ea'
      ctx.fillRect(0, 0, w, h)
      ctx.strokeStyle = 'rgba(130, 155, 175, 0.45)'
      ctx.lineWidth = 2
      for (let p = 0; p < w; p += 32) {
        ctx.beginPath()
        ctx.moveTo(p, 0)
        ctx.lineTo(p, h)
        ctx.moveTo(0, p)
        ctx.lineTo(w, p)
        ctx.stroke()
      }
    },
    4,
    3,
  )

  cachedTextures = {
    concrete,
    timber,
    brushedSteel,
    sand,
    charcoal,
    gravel,
    grass,
    tile,
  }
  return cachedTextures
}
