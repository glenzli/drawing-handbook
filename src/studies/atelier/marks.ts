// Every operation is a stroke. Scrubbing rebuilds only the changed part of the sheet.
export type Draw = (ctx: CanvasRenderingContext2D, part: number) => void;
export type Stage = { name: string; guide: string; marks: Draw[] };
export type Point = [number, number];

export function pencilSeed(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

export function stroke(points: Point[], alpha: number, width: number, ink = '#2e2d2c'): Draw {
  return (ctx, fraction) => {
    if (points.length < 2 || fraction <= 0) return;
    const end = (points.length - 1) * fraction;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = width;
    ctx.strokeStyle = ink;
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    for (let n = 1; n <= end; n++) ctx.lineTo(...points[n]);
    const p = points[Math.floor(end)];
    const q = points[Math.ceil(end)];
    ctx.lineTo(p[0] + (q[0] - p[0]) * (end % 1), p[1] + (q[1] - p[1]) * (end % 1));
    ctx.stroke();
    ctx.globalAlpha = 1;
  };
}

export function paper(ctx: CanvasRenderingContext2D) {
  const noise = pencilSeed(47);
  const sheet = ctx.createImageData(ctx.canvas.width, ctx.canvas.height);
  for (let i = 0; i < sheet.data.length; i += 4) {
    const d = (noise() + noise() - 1) * 13;
    sheet.data[i] = 248 + d;
    sheet.data[i + 1] = 245 + d;
    sheet.data[i + 2] = 236 + d;
    sheet.data[i + 3] = 255;
  }
  ctx.putImageData(sheet, 0, 0);
}

const r = 156, cx = 338, cy = 226;
const tilt = Math.PI / 10;
const sin = Math.sin(tilt), cos = Math.cos(tilt);
const up = Math.SQRT1_2;
const front = up * sin + .5 * cos;
const top = up * cos - .5 * sin;
const clamp = (x: number) => Math.min(1, Math.max(0, x));

// Orthographic sample of the same overhead-left study used in chapter 3.
// Positive screen Y points down. Darkness drives the density of actual pencil marks.
function tones(u: number, v: number) {
  const depth = 1 - u * u - v * v;
  if (depth >= 0) {
    const w = Math.sqrt(depth);
    const dot = -.5 * u - top * v + front * w;
    const bounce = .26 * clamp((-v * cos + w * sin) * -1) * clamp(-dot * 5);
    const contact = Math.exp(-25 * (u * u + (v - cos) ** 2));
    return clamp(.83 - .82 * Math.pow(Math.max(0, dot), .74) - bounce + .21 * contact);
  }
  const z = (v - cos) / sin;
  const along = -.5 * u - up + .5 * z;
  const offset = Math.sqrt(Math.max(0, 1 + u * u + z * z - Math.min(0, along) ** 2)) - 1;
  const length = Math.hypot(u, z);
  const shade = clamp(.5 - offset / (.06 + .2 * length)) * (.87 - .13 * length);
  const ground = .09 * Math.exp(-.19 * (u - .5) ** 2 - 5 * (v - .88) ** 2);
  return clamp(ground + shade + .36 * Math.exp(-3.2 * length));
}

export function graphite(): Stage[] {
  const random = pencilSeed(208);
  const outline: Draw[] = [];
  for (const dy of [-r, r]) outline.push(stroke([[cx - 189, cy + dy], [cx + 181, cy + dy]], .15, .85));
  for (const dx of [-r, r]) outline.push(stroke([[cx + dx, cy - 176], [cx + dx, cy + 172]], .15, .85));
  outline.push(stroke([[cx - 198,cy],[cx + 200,cy]], .11,.7), stroke([[cx,29],[cx,426]], .11,.7));
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < 12; i++) {
      const radius = r + (random() - .5) * (pass === 0 ? 9 : 2);
      const points: Point[] = [];
      for (let a = 0; a < 17; a++) {
        const phi = (i + a / 14) * Math.PI / 6;
        points.push([cx + radius * Math.cos(phi) + random(), cy + radius * Math.sin(phi) + random()]);
      }
      outline.push(stroke(points, pass === 0 ? .13 : .32, .6 + random() * .85));
    }
  }
  const turning: Draw[] = [];
  // Only draw the visible half of the great circle perpendicular to the light.
  const len = Math.hypot(.5, top);
  for (let j = 0; j < 6; j++) {
    const path: Point[] = [];
    for (let a = 0; a <= 24; a++) {
      const t = (j + a / 24) * Math.PI / 6;
      const hand = (random() - .5) * 1.1;
      path.push([cx + r * (top * Math.cos(t) + front * .5 * Math.sin(t)) / len + hand,
        cy + r * (-.5 * Math.cos(t) + front * top * Math.sin(t)) / len + hand]);
    }
    turning.push(stroke(path,.37,1.4));
  }
  function hatch(angle: number, spacing: number, threshold: number, intensity: number, ground: boolean) {
    const marks: Draw[] = [];
    const a = Math.cos(angle), b = Math.sin(angle);
    const centerX = ground ? 406 : cx;
    const centerY = ground ? 369 : cy;
    const span = ground ? 371 : r + 12;
    for (let i = -span; i <= span; i += spacing * (.84 + random() * .33)) {
      let points: Point[] = [];
      const wave = random() * Math.PI, jitter = random() * .04 - .02;
      const bias = (random() - .5) * .17;
      function finish() {
        if (points.length > 1) marks.push(stroke(points, intensity * (.68 + random() * .64), .65 + random() * 1.15));
        points = [];
      }
      for (let t = -span; t < span; t += 2.2) {
        const offset = i + Math.sin(wave + t * .018) * 1.7 + t * jitter;
        const x = centerX + a * t - b * offset;
        const y = centerY + b * t + a * offset;
        const u = (x - cx) / r, v = (y - cy) / r;
        if (ground !== (u*u + v*v > 1) || x < 48 || x > 772 || y < 30 || y > 456 ||
          tones(u, v) < threshold + bias * Math.min(1, threshold * 4) + random() * .025) {
          finish();
          continue;
        }
        points.push([x + random() * .8,y + random() * .8]);
      }
      finish();
    }
    return marks;
  }

  turning.push(...hatch(-.04, 2.4, .26, .52, true), ...hatch(-.68, 2.9, .61, .47, false));
  const mass = [...hatch(.06, 1.5, .03, .14, true), ...hatch(-.7, 1.65, .3, .28, false),
    ...hatch(-.38, 1.25, .56, .33, false), ...hatch(-.11, 1.7, .39, .36, true)];
  const mid = [...hatch(-.45, 2, .12, .14, false), ...hatch(-1.28, 1.68, .22, .2, false),
    ...hatch(-.91, 1.48, .43, .24, false), ...hatch(-.18, 1.65, .55, .23, true)];
  const dark = [...hatch(.24, 1.2, .73, .34, false), ...hatch(-.85, 1.2, .8, .28, false),
    ...hatch(.01, 1, .65, .32, true), ...hatch(.1, .95, .88, .58, true)];
  return [
    { name:'起形', guide:'先在纸上点出最高、最低和左右极点。用短直线切出大形，逐段修圆，保留淡淡的测量线。', marks:outline },
    { name:'分明暗', guide:'灯在左前上方。轻轻标出球面的转折和桌上投影，两处一起铺，先看清它们的方向。', marks:turning },
    { name:'铺大面', guide:'手腕放松，分组排线。先把球的背光面归为一片，投影用接近平行于桌面的线。', marks:mass },
    { name:'接灰面', guide:'转动排线方向，向亮面逐渐放疏。亮处保留纸白，右下方留一点反光，再眯眼比较两大面。', marks:mid },
    { name:'收重音', guide:'比较球底、转折和投影根部，只在几处加重。合上示范，把台灯换到右边，独立画一次。', marks:dark },
  ];
}
