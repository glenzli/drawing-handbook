export interface LightSettings {
  azimuth: number
  elevation: number
  diameter: number
  whiteCloth: boolean
  glaze: boolean
}

export type View = 'natural' | 'boundary' | 'three' | 'two'

export const initialLight: LightSettings = {
  azimuth: -45, elevation: 45, diameter: 8, whiteCloth: true, glaze: false,
}

// Unit sphere centred at the origin, table y = -1. The orthographic camera is
// tilted down 18°. Screen and overlay share the same framing, including on drag.
const rad = Math.PI / 180
const eyeY = Math.sin(18 * rad)
const eyeZ = Math.cos(18 * rad)
const radius = 1 / 6
const centreY = 0.44
export const sphere = { x: 500, y: 500 * centreY, r: 1000 * radius }

// Project the sphere along rays from the lamp centre. On the table the
// silhouette is an ellipse with radii 1 and 1/sin(elevation). Only its part
// outside the visible disk belongs on the drawing.
export function shadowEdge(light: LightSettings) {
  const a = light.azimuth * rad, e = light.elevation * rad
  const sin = Math.sin(a), cos = Math.cos(a)
  let path = '', drawing = false, cropped = false
  for (let i = 0; i <= 360; i++) {
    const t = i * Math.PI / 180
    const along = (Math.sin(t) - Math.cos(e)) / Math.sin(e)
    const x = sin * along + cos * Math.cos(t)
    const y = eyeZ + eyeY * (cos * along - sin * Math.cos(t))
    if (x*x + y*y <= 1 + 1e-9) {
      drawing = false
      continue
    }
    const px = sphere.x + x * sphere.r, py = sphere.y + y * sphere.r
    cropped ||= px < 0 || px > 1000 || py < 0 || py > 500
    path += (drawing ? 'L' : 'M') + px.toFixed(2) + ' ' + py.toFixed(2)
    drawing = true
  }
  return { path, cropped }
}

function direction({ azimuth, elevation }: LightSettings) {
  const cos = Math.cos(elevation * rad)
  const x = Math.sin(azimuth * rad) * cos
  const y = Math.sin(elevation * rad)
  const z = Math.cos(azimuth * rad) * cos
  return { x, y, z, up: y * eyeZ - z * eyeY, front: y * eyeY + z * eyeZ }
}

// Orthographic projection of the visible half of n · L = 0, where L
// points to the centre of the light. For an area light this is a guide only.
export function boundaryPath(light: LightSettings) {
  const { x, up, front } = direction(light)
  const length = Math.hypot(x, up)
  if (length < 1e-6) return '' // Front light: the boundary coincides with the rim.
  const scale = 1000 * radius / length
  let path = ''
  for (let i = 0; i <= 96; i++) {
    const angle = i * Math.PI / 96
    const a = scale * Math.cos(angle)
    const b = scale * front * Math.sin(angle)
    const px = 500 - up * a - x * b
    const py = 500 * centreY - x * a + up * b
    path += (i ? 'L' : 'M') + px.toFixed(2) + ' ' + py.toFixed(2)
  }
  return path
}

// At a point on the table the angular distance to the sphere's rim is
// acos(cosSeparation) - asin(invDistance). Only evaluate angles in the
// penumbra. Smooth the disk overlap there; most pixels are fully lit or shaded.
function visibleLight(invDistance: number, cosSeparation: number, halfAngle: number, sine: number, cosine: number) {
  const cosRadius = Math.sqrt(Math.max(0, 1 - invDistance * invDistance))
  if (cosSeparation <= cosRadius * cosine - invDistance * sine) return 1
  if (invDistance >= sine && cosSeparation >= cosRadius * cosine + invDistance * sine) return 0
  const separation = Math.acos(Math.min(1, cosSeparation))
  const angularRadius = Math.asin(invDistance)
  const smaller = Math.min(angularRadius, halfAngle)
  const t = Math.max(0, (separation - Math.abs(angularRadius - halfAngle)) / (2 * smaller))
  return 1 - (smaller / halfAngle) ** 2 * (1 - t * t * (3 - 2 * t))
}

/** Lambert diffuse + optional Blinn highlight. Bounce and contact shading are
 * illustrative approximations. The distant lamp keeps its total power constant. */
export function shade(target: Uint8ClampedArray, width: number, height: number, light: LightSettings, view: View) {
  const { x: lx, y: ly, z: lz, front } = direction(light)
  const half = light.diameter * rad * 0.5
  const sine = Math.sin(half)
  const cosine = Math.cos(half)
  const halfVector = 1 / Math.sqrt(2 + 2 * front)
  const gloss = 280 / (1 + 95 * half * half)
  const cloth = light.whiteCloth ? 0.76 : 0.085
  const scale = 1 / (width * radius)
  const grouped = view === 'three' || view === 'two'
  let p = 0
  for (let j = 0; j < height; j++) {
    const v = (height * centreY - j - 0.5) * scale
    const zTable = -(eyeZ + v) / eyeY
    // Seamless studio sweep. Fade the table into the backdrop in the distance.
    const fade = 1 / (1 + Math.exp(3.5 * (v - 0.54)))
    for (let i = 0; i < width; i++) {
      const x = (i + 0.5 - width / 2) * scale
      const d2 = x * x + v * v
      let intensity: number
      if (d2 < 1) {
        const depth = Math.sqrt(1 - d2)
        const y = v * eyeZ + depth * eyeY
        const z = depth * eyeZ - v * eyeY
        const dot = x * lx + y * ly + z * lz
        // Smooth the positive cosine across the lamp's angular extent.
        const diffuse = Math.abs(dot) >= sine ? Math.max(0, dot) : (dot + sine) ** 2 / (4 * sine)
        // Sky faces the upper hemisphere. A downward-facing point receives
        // more of the cloth's light, except near the occluded contact.
        const sky = 0.04 * (1 + y)
        const height = Math.min(1, (y + 1) * 2)
        const open = height * height * (3 - 2 * height)
        const bounce = cloth * (0.045 + 0.098 * ly) * Math.max(0, 0.64 - y) ** 2 * open
        intensity = sky + 0.91 * diffuse + bounce
        if (light.glaze) intensity *= 0.79
        if (light.glaze && dot > -sine) {
          const normalHalf = Math.max(0, (dot + depth) * halfVector)
          intensity += 0.006 * gloss * normalHalf ** gloss
        }
      } else {
        const inv = 1 / Math.sqrt(1 + x * x + zTable * zTable)
        const separation = (ly - x * lx - zTable * lz) * inv
        const visibility = visibleLight(inv, separation, half, sine, cosine)
        const table = cloth * (0.124 * (1 - inv ** 3) + 0.86 * ly * visibility)
        const backdrop = 0.18 - 0.026 * v + 0.025 * x * lx
        intensity = (table * fade + backdrop * (1 - fade)) * (1 - 0.027 * d2)
      }
      let tone = Math.sqrt(Math.max(0, intensity))
      if (view === 'three') tone = tone < 0.46 ? 0.19 : tone < 0.78 ? 0.57 : 0.98
      if (view === 'two') tone = tone < 0.55 ? 0.12 : 0.98
      // Fine fixed paper grain also avoids banding in the smooth grey passages.
      const seed = Math.imul(i + 37421 * j, 0x27d4eb2d)
      const grain = grouped ? 0 : (((seed ^ (seed >>> 13)) & 255) / 255 - 0.5) * 5
      const grey = 9 + 242 * Math.min(1, tone) + grain
      target[p++] = grey * 1.015
      target[p++] = grey
      target[p++] = grey * 0.967
      target[p++] = 255
    }
  }
}
