/** Deterministic texture keeps the paper and brushwork still during comparison. */
export function seeded(seed: number) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

export function clamp(t: number) {
  return Math.max(0, Math.min(1, t))
}

export function smooth(t: number) {
  const u = clamp(t)
  return u * u * (3 - 2 * u)
}

/** A field of soft, irregular pigment deposits on a square lattice. */
export function grain(random: () => number) {
  const values = Float32Array.from({ length: 65536 }, () => random() - 0.5)
  return (x: number, y: number) => {
    const a = Math.floor(x)
    const b = Math.floor(y)
    const dx = smooth(x - a)
    const dy = smooth(y - b)
    const row = (j: number) => {
      const i = (j & 255) * 256
      const left = values[i + (a & 255)]
      return left + dx * (values[i + ((a + 1) & 255)] - left)
    }
    return row(b) * (1 - dy) + row(b + 1) * dy
  }
}
