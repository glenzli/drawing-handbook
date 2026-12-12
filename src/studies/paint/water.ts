import { clamp, grain, seeded, smooth } from './texture'

export const sampleWidth = 512
export const sampleHeight = 346
export const lift = 32

function centre(t: number) {
  return 218 - 93 * t - 27 * Math.sin(t * Math.PI * 2.1)
}

function radius(t: number) {
  return (1 - t) * 18 + 46 * Math.sin(Math.PI * Math.pow(t, 0.78))
}

// A teaching model of a wash. Each sample records the nearest part of the
// brush path, the time the brush passed and a fixed absorption pattern.
// Time changes the deposited pigment, never the texture of the support.
export function preparePaper() {
  const w = sampleWidth
  const h = sampleHeight
  const noise = grain(seeded(733))
  const random = seeded(408)
  const pixels = new ImageData(w, h)
  const paper = new Float32Array(w * h)
  const absorption = new Float32Array(w * h)
  const deposit = new Float32Array(w * h)
  const distance = new Float32Array(w * h)
  const time = new Float32Array(w * h)
  for (let y = 0, i = 0; y < h; y++) {
    for (let x = 0; x < w; x++, i++) {
      const t = clamp((x - 106) / 305)
      const dy = y - centre(t)
      const fibre = (random() + random() - 1) * 0.7 + noise(x / 3, y / 2) * 0.45
      const tide = noise(x / 63, y / 53) + 0.5 * noise(x / 18, y / 21)
      const feather = 0.4 * noise(x / 7, y / 8) + 0.18 * noise(x / 3, y / 3)
      const edge = Math.hypot(x - 106 - 305 * t, dy) - radius(t)
      time[i] = t
      paper[i] = 13 * fibre + 4 * tide
      absorption[i] = Math.max(0.26, 0.86 + 0.66 * tide + 0.75 * feather + 0.1 * fibre)
      distance[i] = edge + 3 * fibre + 1.5 * tide + 2.5 * feather
      deposit[i] = 0.72 - 0.21 * t + 0.33 * tide + 0.16 * fibre +
        0.13 * noise(x / 21, dy / 4) + 0.11 * Math.sin(y * 0.071 + x * 0.028)
    }
  }

  return (ctx: CanvasRenderingContext2D, wetness: number, progress: number) => {
    const data = pixels.data
    const duration = lift / 100
    const position = clamp(progress / duration)
    const tip = 106 + position * 305
    const radiusAtTip = radius(position)
    const tipY = centre(position)
    for (let i = 0; i < time.length; i++) {
      const edge = distance[i]
      let colour = 0
      const x = i % w
      if (progress > 0 && edge < 86) {
        const at = duration * time[i]
        const age = clamp((progress - at) / (1 - at))
        const spread = wetness * Math.sqrt(age) * absorption[i]
        const soft = 1.5 + spread * 47
        const d = edge - 28 * spread
        const wash = smooth(0.5 - d / (soft * 2))
        // A narrow darker tide line on dry stock broadens on damp stock.
        const rim = smooth(1 - Math.abs(d + 2) / (4 + 19 * spread))
        const load = deposit[i] + 0.27 * rim + 0.1 * (1 - age)
        colour = clamp(wash * load / (1 + 0.76 * spread))
        if (progress < duration) {
          // Round the leading edge as the brush belly meets the sheet.
          if (x >= tip) {
            const gap = Math.hypot(x - tip, Math.floor(i / w) - tipY) - radiusAtTip
            colour *= smooth(1 - gap / 4)
          }
          colour *= smooth(progress / 0.04)
        }
      }
      const light = paper[i]
      data[i * 4] = 249 + light - 240 * colour
      data[i * 4 + 1] = 246 + light - 136 * colour - 58 * colour * colour
      data[i * 4 + 2] = 234 + light - 85 * colour - 70 * colour * colour
      data[i * 4 + 3] = 255
    }
    ctx.putImageData(pixels, 0, 0)
  }
}
