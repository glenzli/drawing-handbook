// Run with node --test src/studies/perspective/projection.test.mjs (Node 22.18+).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { A, B, H, HEIGHT, WIDTH, projectView } from './projection.ts'

function close(a, b) {
  assert.ok(Math.abs(a - b) < 1e-7)
}

function converges([x, y], [u, v], vp) {
  // Zero cross product: the extended physical edge must hit the drawn point.
  close((x - vp[0]) * (v - y), (y - vp[1]) * (u - x))
}

test('raising the eye reveals the roof without tilting the building', () => {
  const below = projectView({ yaw: 32, pitch: 0, eye: 1.6 })
  const above = projectView({ yaw: 32, pitch: 0, eye: 6 })
  assert.equal(below.visibleRoof, false)
  assert.equal(above.visibleRoof, true)
  close(below.horizon, above.horizon)
  assert.equal(above.vertical, null)
})

test('the entire slider domain preserves the projection and framing', () => {
  for (let yaw = 0; yaw <= 65; yaw++) {
    for (let pitch = -18; pitch <= 18; pitch++) {
      for (let e = 5; e <= 60; e++) {
        const { point, front, side, vertical, horizon } = projectView({ yaw, pitch, eye: e / 10 })
        const corner = point(-A, H, -B)
        assert.equal(front === null, yaw === 0)
        assert.equal(vertical === null, pitch === 0)
        assert.equal(Math.sign(horizon - HEIGHT / 2), Math.sign(pitch))
        close(side[1], horizon)
        converges(corner, point(-A, H, B), side)
        if (front) {
          close(front[1], horizon)
          converges(corner, point(A, H, -B), front)
        } else close(corner[1], point(A, H, -B)[1])
        if (vertical) {
          assert.equal(Math.sign(vertical[1] - HEIGHT / 2), -Math.sign(pitch))
          converges(corner, point(-A, 0, -B), vertical)
        } else close(corner[0], point(-A, 0, -B)[0])

        for (const x of [-A, A]) for (const y of [0, H]) for (const z of [-B, B]) {
          const [px, py] = point(x, y, z)
          assert.ok(px > 0 && px < WIDTH && py > 0 && py < HEIGHT)
        }
      }
    }
  }
})
