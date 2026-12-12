import { seeded } from './texture'

type Brush = CanvasRenderingContext2D
const width = 760
const height = 466
const scale = 1.5
export const pearWidth = width * scale
export const pearHeight = height * scale

function tint(brush: Brush, x: number, y: number, r: number, colours: string[]) {
  const paint = brush.createRadialGradient(x, y, 0, x, y, r)
  colours.forEach((c, i) => paint.addColorStop(i / (colours.length - 1), c))
  return paint
}

function shapes() {
  return {
    fruit: new Path2D('M361 118 C339 108 323 119 310 153 C290 213 240 220 232 288 C225 342 268 387 323 389 C342 390 350 382 366 386 C411 391 469 354 474 300 C480 246 445 210 421 179 C396 146 396 105 361 118 Z'),
    leaf: new Path2D('M355 95 C388 53 444 43 479 59 C518 78 519 99 566 114 C519 109 495 141 439 126 C406 117 385 93 355 95 Z'),
  }
}

function stroke(ctx: Brush, d: string, colour: string, weight: number) {
  ctx.strokeStyle = colour
  ctx.lineWidth = weight
  ctx.stroke(new Path2D(d))
}

function draggedPaint(ctx: Brush, count: number, x: number, y: number, w: number, h: number, direction: number) {
  const random = seeded(count)
  for (let i = 0; i < count; i++) {
    const left = x + random() * w
    const top = y + random() * h
    const length = 7 + random() * 78
    const angle = direction + (random() - 0.5) * 0.28
    ctx.strokeStyle = random() < 0.6 ? '#160f0916' : '#ffe8bf0e'
    ctx.lineWidth = random() ** 3 * 9 + 0.6
    ctx.beginPath()
    ctx.moveTo(left, top)
    ctx.lineTo(left + length * Math.cos(angle), top + length * Math.sin(angle))
    ctx.stroke()
  }
}

function backdrop(ctx: Brush) {
  ctx.fillStyle = tint(ctx, 206, 218, 548, ['#8e7856', '#494638', '#1e2622', '#171c1c'])
  ctx.fillRect(0, 0, width, height)
  draggedPaint(ctx, 2900, -40, -20, width, 350, -0.42)

  const cloth = ctx.createLinearGradient(0, 280, width, 443)
  cloth.addColorStop(0, '#baa37e')
  cloth.addColorStop(0.38, '#967d5b')
  cloth.addColorStop(0.72, '#69513b')
  cloth.addColorStop(1, '#48362b')
  ctx.save()
  ctx.clip(new Path2D('M0 301L760 299V466H0Z'))
  ctx.fillStyle = cloth
  ctx.fillRect(0, 295, width, 180)
  draggedPaint(ctx, 1300, -50, 299, width + 40, 180, 0.02)
  ctx.fillStyle = '#3224177a'
  ctx.fillRect(0, 444, width, 28)
  stroke(ctx, 'M0 445L595 442L760 445', '#d5b88271', 2)
  ctx.restore()

  // Soft cast shadow, and a second narrow contact shadow.
  for (const [x, y, rx, ry] of [[466, 366, 221, 51], [365, 381, 142, 21]]) {
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(1, ry / rx)
    ctx.fillStyle = tint(ctx, 0, 0, rx, ['#1d1511f5', '#241b15eb', '#2c211999', '#38281900'])
    ctx.fillRect(-rx, -rx, rx * 2, rx * 2)
    ctx.restore()
  }
}

function drawLeaf(ctx: Brush, leaf: Path2D) {
  stroke(ctx, 'M350 105Q367 85 391 82', '#39342a', 5)
  ctx.save()
  ctx.clip(leaf)
  ctx.fillStyle = tint(ctx, 434, 48, 116, ['#ada890', '#656554', '#33352e'])
  ctx.fill(leaf)
  const vein = 'M356 94Q413 63 493 98Q530 114 565 114'
  ctx.fillStyle = '#1b1e18a1'
  ctx.fill(new Path2D(vein + 'V145H355Z'))
  stroke(ctx, vein, '#d2c49899', 2)
  for (let i = 0; i < 8; i++) {
    const x = 378 + i * 17
    const y = 82 + (x - 416) ** 2 * 0.0024
    stroke(ctx, `M${x} ${y}q14 -15 36 -33M${x} ${y}q9 11 33 35`, '#e1d9b434', 1.3)
  }
  draggedPaint(ctx, 180, 354, 40, 185, 85, 0.25)
  ctx.restore()
}

function drawFruit(ctx: Brush, fruit: Path2D) {
  ctx.save()
  ctx.clip(fruit)
  const wash = (x: number, y: number, r: number, colours: string[]) => {
    ctx.fillStyle = tint(ctx, x, y, r, colours)
    ctx.fill(fruit)
  }
  wash(289, 203, 230, ['#faf4d9', '#e5d9bb', '#bfb095', '#736657', '#392f2b', '#5f493c'])
  wash(323, 153, 83, ['#fffbe8a6', '#c9bb9600'])
  wash(365, 121, 28, ['#40342fef', '#78635100'])
  wash(276, 262, 109, ['#fff9de7a', '#ffefbd00'])
  wash(462, 362, 85, ['#dab5818e', '#b4906600'])
  wash(353, 403, 114, ['#251b18cc', '#44332800'])
  const random = seeded(91)
  ctx.lineCap = 'round'
  // Dabs follow the turning surface rather than a horizontal screen texture.
  for (let i = 0; i < 4300; i++) {
    const x = 231 + 244 * random()
    const y = 114 + 276 * random()
    const angle = Math.atan2(y - 253 + 64 * (random() - 0.5), x - 336) + Math.PI / 2 + (random() - 0.5) * 0.4
    const long = 4 + random() * 24
    const dx = Math.cos(angle) * long
    const dy = Math.sin(angle) * long
    ctx.lineWidth = random() ** 3 * 6 + 0.55
    ctx.strokeStyle = random() > 0.5 ? '#fff1ce0e' : '#2f1e120e'
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.quadraticCurveTo(x + dx * 0.52 + dy * 0.07, y + dy * 0.52 - dx * 0.07, x + dx, y + dy)
    ctx.stroke()
  }
  for (let i = 0; i < 2300; i++) {
    const r = random() ** 3 * 1.22 + 0.26
    ctx.fillStyle = random() > 0.6 ? '#fffbe140' : '#321c144c'
    ctx.beginPath()
    ctx.ellipse(231 + 244 * random(), 114 + 276 * random(), r, r * 0.7, random() * 3, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()

  ctx.lineCap = 'round'
  stroke(ctx, 'M361 125C358 82 329 79 334 43', '#251f18', 11)
  stroke(ctx, 'M358 124C355 81 328 79 332 44', '#74533a', 6)
  stroke(ctx, 'M355 113C348 86 327 75 330 46', '#b49563', 1.7)
  stroke(ctx, 'M329 42L337 43', '#be955d', 3)
}

export function underpainting(ctx: Brush) {
  ctx.save()
  ctx.scale(scale, scale)
  const { fruit, leaf } = shapes()
  backdrop(ctx)
  drawLeaf(ctx, leaf)
  drawFruit(ctx, fruit)
  ctx.restore()

  const canvas = ctx.getImageData(0, 0, pearWidth, pearHeight)
  const random = seeded(37)
  for (let i = 0; i < canvas.data.length; i += 4) {
    const thread = i / 4 + Math.floor(i / 4 / pearWidth)
    const d = (random() - 0.5) * 13 + (thread % 3 === 0 ? 3 : -1)
    for (let k = 0; k < 3; k++) canvas.data[i + k] += d
  }
  ctx.putImageData(canvas, 0, 0)
}

// Coloured veils attenuate channels. The last pass uses opaque brush marks
// instead. This is a visual approximation, deliberately not a pigment recipe.
export function addLayer(ctx: Brush, step: number) {
  const { fruit, leaf } = shapes()
  ctx.save()
  ctx.scale(scale, scale)
  ctx.globalCompositeOperation = 'multiply'
  if (step === 1) {
    ctx.fillStyle = tint(ctx, 287, 164, 222, ['#fff599', '#f9d04e', '#e2a854'])
    ctx.fill(fruit)
    ctx.fillStyle = '#adcd65'
    ctx.fill(leaf)
  } else if (step === 2) {
    ctx.clip(fruit)
    ctx.fillStyle = tint(ctx, 435, 258, 164, ['#ffaaa4', '#f7775e', '#e84b2900'])
    ctx.fill(fruit)
    draggedPaint(ctx, 200, 363, 184, 105, 176, 1.15)
  } else if (step === 3) {
    ctx.globalCompositeOperation = 'source-over'
    ctx.lineCap = 'round'
    stroke(ctx, 'M271 267Q280 245 300 236', '#ffefbc45', 13)
    stroke(ctx, 'M275 263Q283 247 298 238', '#fff6cf95', 7)
    stroke(ctx, 'M281 254L290 244L295 242', '#fffce7', 4.8)
    stroke(ctx, 'M273 271L275 267M298 240L301 237', '#fffcd4', 2.7)
    stroke(ctx, 'M320 158Q323 145 332 138', '#ffeca385', 5)
    stroke(ctx, 'M325 145L329 140M332 138L333 136', '#fffbd6', 2.8)
    stroke(ctx, 'M425 83L436 84M440 85L456 88', '#ffe99994', 1.6)
  }
  ctx.restore()
}
