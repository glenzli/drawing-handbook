export type Point = [number, number]
const rad = Math.PI / 180

// Front elevation. The two soles are fixed, the relaxed knee turns forward.
// "shift" describes a pose, not a measurement of load or centre of mass.
export function stance(shift: number) {
  const lean = shift / 100
  const shoulderAngle = 8 * lean
  const hipAngle = -10 * lean
  const head: Point = [26 * lean, 54]
  const shoulder: Point = [31 * lean, 106]
  const notch: Point = [shoulder[0] + 6 * Math.sin(shoulderAngle * rad), 106 - 6 * Math.cos(shoulderAngle * rad)]
  const hip: Point = [26 * lean, 0]
  const ankleX = 36, ankleY = 427, hipSpacing = 24
  const dx = hipSpacing * Math.cos(hipAngle * rad)
  const dy = hipSpacing * Math.sin(hipAngle * rad)
  // Preserve the projected length of the straight leg when tilting the pelvis.
  const straight = Math.hypot(203, ankleX - hipSpacing)
  const span = ankleX - Math.abs(hip[0]) - dx
  hip[1] = ankleY - Math.sqrt(straight ** 2 - span ** 2) + Math.abs(dy)

  function side(sign: number) {
    const free = Math.max(0, -lean * sign)
    const socket: Point = [hip[0] + sign * dx, hip[1] + sign * dy]
    const ankle: Point = [sign * ankleX, ankleY - 11 * free]
    const knee: Point = [
      socket[0] + 0.51 * (ankle[0] - socket[0]) + sign * 13 * free,
      socket[1] + 0.51 * (ankle[1] - socket[1]) - 3 * free,
    ]
    const shoulderJoint: Point = [
      shoulder[0] + sign * 44 * Math.cos(shoulderAngle * rad),
      shoulder[1] + sign * 44 * Math.sin(shoulderAngle * rad),
    ]
    const upper = sign * (9 + free * 39) * rad
    const lower = sign * (1 - free * 48) * rad
    const elbow: Point = [shoulderJoint[0] + 75 * Math.sin(upper), shoulderJoint[1] + 75 * Math.cos(upper)]
    const wrist: Point = [elbow[0] + 64 * Math.sin(lower), elbow[1] + 64 * Math.cos(lower)]
    return { sign, free, socket, knee, ankle, shoulderJoint, elbow, wrist }
  }

  return { lean, shoulderAngle, hipAngle, head, shoulder, notch, hip, limbs: [side(-1), side(1)] }
}

export type Pose = ReturnType<typeof stance>
