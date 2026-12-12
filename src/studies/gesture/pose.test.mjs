import { test } from 'node:test'
import assert from 'node:assert/strict'
import { stance } from './pose.ts'

const length = ([x, y], [u, v]) => Math.hypot(x - u, y - v)
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, `${a} ≠ ${b}`)

test('arms and the supporting leg keep their lengths as the free leg bends', () => {
  const straight = Math.hypot(203, 12)
  for (let shift = -100; shift <= 100; shift++) {
    for (const limb of stance(shift).limbs) {
      const { sign, shoulderJoint, elbow, wrist, socket, knee, ankle } = limb
      close(length(shoulderJoint, elbow), 75)
      close(length(elbow, wrist), 64)
      const projected = length(socket, knee) + length(knee, ankle)
      if (sign * shift >= 0) {
        close(projected, straight)
        close(ankle[1], 427)
      } else {
        assert.ok(projected < straight)
        assert.ok(ankle[1] < 427)
      }
    }
  }
})

test('weight transfer mirrors the joints, lifting the hip and lowering the shoulder on the same side', () => {
  for (let shift = 0; shift <= 100; shift++) {
    const { limbs: [left, right], notch } = stance(shift)
    const mirror = stance(-shift).limbs[0]
    for (const key of ['shoulderJoint', 'elbow', 'wrist', 'socket', 'knee', 'ankle']) {
      close(right[key][0], -mirror[key][0])
      close(right[key][1], mirror[key][1])
    }
    assert.ok(notch[0] >= 0 && notch[0] < right.ankle[0])
    assert.equal(Math.sign(right.shoulderJoint[1] - left.shoulderJoint[1]), Math.sign(shift))
    assert.equal(Math.sign(left.socket[1] - right.socket[1]), Math.sign(shift))
  }
})
