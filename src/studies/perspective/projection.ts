/** Metres, with Y up. The façade lies on the plane z = -B. */
export const A = 4.05
export const B = 2.7
export const H = 4.05
export const WIDTH = 840
export const HEIGHT = 510
const RADIUS = 13
const FOCAL_LENGTH = 590
const radians = Math.PI / 180

export type View = { yaw: number; pitch: number; eye: number }
export type Point = [number, number]

export function projectView({ yaw, pitch, eye }: View) {
  const c = Math.cos(yaw * radians)
  const s = Math.sin(yaw * radians)
  const u = Math.cos(pitch * radians)
  const v = Math.sin(pitch * radians)

  // Orbit at a fixed distance, then tilt about the camera's local horizontal.
  const pinhole = (x: number, y: number, z: number): Point => {
    const forward = RADIUS + x * s + z * c
    const depth = forward * u + (y - eye) * v
    return [(x * c - z * s) / depth, (forward * v - (y - eye) * u) / depth]
  }

  // Expand the field of view only if a corner would leave the teaching plate.
  let f = FOCAL_LENGTH
  for (const x of [-A, A]) {
    for (const y of [0, H]) {
      for (const z of [-B, B]) {
        const [, dy] = pinhole(x, y, z)
        f = Math.min(f, (HEIGHT / 2 - 22) / Math.abs(dy))
      }
    }
  }
  const point = (x: number, y: number, z: number): Point => {
    const [dx, dy] = pinhole(x, y, z)
    return [WIDTH / 2 + f * dx, HEIGHT / 2 + f * dy]
  }

  // Limits for the three mutually perpendicular directions. null means
  // parallel image lines, not a vanishing point just beyond the frame.
  const horizon = HEIGHT / 2 + f * v / u
  const front: Point | null = s === 0 ? null : [WIDTH / 2 + f * c / (s * u), horizon]
  const side: Point = [WIDTH / 2 - f * s / (c * u), horizon]
  const vertical: Point | null = v === 0 ? null : [WIDTH / 2, HEIGHT / 2 - f * u / v]
  return {
    point, horizon, front, side, vertical,
    widened: f < FOCAL_LENGTH,
    visibleSide: RADIUS * s > A,
    visibleRoof: eye > H,
  }
}
export type Projection = ReturnType<typeof projectView>
