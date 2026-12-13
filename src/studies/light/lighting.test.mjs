import { test } from 'node:test'
import assert from 'node:assert/strict'
import { initialLight, shade, boundaryPath, shadowEdge } from './lighting.ts'

test('the cast shadow guide follows grazing rays on the table, omitting the arc hidden by the ball', () => {
  const rad = Math.PI / 180
  for (const azimuth of [-180, -90, -45, 0, 60, 90, 133]) {
    for (const elevation of [15, 18, 40, 60, 90]) {
      const a = azimuth * rad, e = elevation * rad
      const { path, cropped } = shadowEdge({ ...initialLight, azimuth, elevation })
      if (azimuth === 0 && elevation === 18) {
        assert.equal(path, '')
        continue
      }
      if (Math.abs(azimuth) === 90 && elevation === 15) assert.ok(cropped)
      if (elevation === 90) assert.ok(!cropped)
      const points = path.split(/[ML]/).slice(1)
      assert.ok(points.length > 2)
      for (const point of points) {
        const [px, py] = point.split(' ').map(Number)
        const x = (px - 500) * .006, v = (py - 220) * .006
        const z = (v - Math.cos(18 * rad)) / Math.sin(18 * rad)
        assert.ok(x * x + v * v >= 1 - .0001)
        // Distance from the sphere centre to the ray through this table point.
        const side = x * Math.cos(a) - z * Math.sin(a)
        const along = x * Math.sin(a) + z * Math.cos(a)
        assert.ok(Math.abs(Math.hypot(side, along * Math.sin(e) + Math.cos(e)) - 1) < .00015)
      }
    }
  }
})

function render(overrides = {}, view = 'natural', width = 320) {
  const data = new Uint8ClampedArray(width * (width / 2) * 4)
  shade(data, width, width / 2, { ...initialLight, ...overrides }, view)
  return data.filter((_, index) => index % 4 === 1)
}

test('the visible terminator lies on the tangent great circle', () => {
  const rad = Math.PI / 180
  const sin = Math.sin(18 * rad), cos = Math.cos(18 * rad)
  for (const azimuth of [-180, -90, -45, 0, 30, 90, 133]) {
    for (const elevation of [18, 20, 45, 60, 89, 90]) {
      const path = boundaryPath({ ...initialLight, azimuth, elevation })
      if (azimuth === 0 && elevation === 18) {
        assert.equal(path, '')
        continue
      }
      const lx = Math.sin(azimuth * rad) * Math.cos(elevation * rad)
      const ly = Math.sin(elevation * rad)
      const lz = Math.cos(azimuth * rad) * Math.cos(elevation * rad)
      const points = path.slice(1).split('L')
      assert.ok(points.length > 2)
      for (const point of points) {
        const [px, py] = point.split(' ').map(Number)
        const x = (px - 500) * 6 / 1000, up = (220 - py) * 6 / 1000
        const z2 = 1 - x * x - up * up
        assert.ok(z2 >= -0.0001)
        const front = Math.sqrt(Math.max(0, z2))
        const y = up * cos + front * sin, z = front * cos - up * sin
        // Rounded SVG coordinates lose precision near the rim.
        assert.ok(Math.abs(x * lx + y * ly + z * lz) < (front < 0.04 ? 0.01 : 0.001))
      }
    }
  }
})

test('lighting mirrors across the vertical axis and top light ignores azimuth', () => {
  for (const diameter of [1, 8, 32]) {
    const left = render({ azimuth: -63, diameter })
    const right = render({ azimuth: 63, diameter })
    for (let i = 0; i < left.length; i++) {
      const mirror = i + 319 - 2 * (i % 320)
      assert.ok(Math.abs(left[i] - right[mirror]) <= 5) // paper grain
    }
  }
  assert.deepEqual(render({ elevation: 90 }), render({ elevation: 90, azimuth: 130 }))
})

test('the paper exercises compare sampled tones and count grouped values', () => {
  const white = render({}, 'natural', 1000)
  const black = render({ whiteCloth: false }, 'natural', 1000)
  const point = (x, y) => 1000 * y + x
  const light = point(435, 125), boundary = point(641, 201)
  const bounce = point(585, 340), shadow = point(710, 340)
  assert.ok(Math.abs(white[light] - black[light]) < 5)
  assert.ok(white[shadow] < white[light])
  assert.ok(white[bounce] > white[boundary] && black[bounce] < black[boundary])
  assert.equal(new Set(render({}, 'three')).size, 3)
  assert.equal(new Set(render({}, 'two')).size, 2)
})

test('the shadow softens as the lamp grows and retreats as it rises', () => {
  // Cross the cast shadow from the right silhouette to the lit table.
  const cut = (diameter, elevation = 45) =>
    render({ diameter, elevation }).slice(108 * 320 + 218, 108 * 320 + 292)
  const transition = pixels => pixels.filter(value => value > 95 && value < 155).length
  const small = cut(1)
  assert.ok(transition(cut(32)) > transition(cut(8)))
  assert.ok(transition(cut(8)) > transition(small))
  assert.ok(cut(1, 80)[0] > small[0] + 60)
})
