import { width as W, height as H } from './sheet.ts';
import { pencilSeed, stroke, type Draw, type Point, type Stage } from './marks.ts';

const clay = '#904321',
  dark = '#52291c';
const clamp = (v: number) => Math.min(1, Math.max(0, v));

// Profile measurements are (height on the sheet, radius). A small tilt
// reveals the ellipses. Only the front of each section faces the viewer.
const jar: Point[] = [
  [62, 46],
  [67, 47],
  [74, 45],
  [79, 35],
  [87, 32],
  [124, 31],
  [143, 33],
  [159, 43],
  [173, 67],
  [194, 95],
  [217, 108],
  [250, 111],
  [292, 102],
  [338, 83],
  [355, 76],
  [364, 75],
  [369, 78],
  [374, 76],
];
const pear: Point[] = [
  [227, 7],
  [231, 19],
  [246, 34],
  [275, 44],
  [292, 56],
  [318, 72],
  [342, 79],
  [362, 77],
  [387, 62],
  [401, 42],
  [405, 19],
  [406, 3],
];
const axis = (y: number) => 450 + (405 - y) * 0.16 + 2 * Math.sin(y / 17);

export const motif = {
  center: 329,
  tilt: 0.19,
  mouth: jar[0],
  foot: jar[jar.length - 1],
  widest: jar.reduce((a, b) => (a[1] > b[1] ? a : b)),
  fruitTop: pear[0][0],
  fruitFoot: pear[pear.length - 1][0],
  fruitAxis: axis,
};

// Smooth each interval without overshooting a local extremum.
function radius(profile: Point[], y: number) {
  const i = Math.max(
    0,
    profile.findLastIndex((p) => p[0] <= y)
  );
  if (i === profile.length - 1) return profile[i][1];
  const [a, u] = profile[i],
    [b, v] = profile[i + 1];
  function slope(j: number) {
    if (j === 0 || j === profile.length - 1) return 0;
    const [p, r] = profile[j - 1],
      [q, s] = profile[j],
      [w, z] = profile[j + 1];
    const left = (s - r) / (q - p),
      right = (z - s) / (w - q);
    return left * right > 0 ? (2 * left * right) / (left + right) : 0;
  }
  const t = (y - a) / (b - a);
  return u + (v - u) * t * t * (3 - 2 * t) + (b - a) * t * (1 - t) * (slope(i) * (1 - t) - slope(i + 1) * t);
}

function volume(profile: Point[], pearSkin?: Uint8ClampedArray) {
  const depth = new Float32Array(W * H).fill(-1);
  const darkness = new Float32Array(W * H);
  const start = profile[0][0],
    end = profile[profile.length - 1][0];
  for (let y = start; y <= end; y += 0.5) {
    const r = radius(profile, y),
      cx = pearSkin ? axis(y) : motif.center;
    for (let x = Math.ceil(cx - r); x <= cx + r; x++) {
      const u = (x - cx) / r;
      const z = Math.sqrt(1 - u * u) * r;
      // A ring fills everything behind its front edge, including its top.
      for (let j = Math.round(y); j <= Math.round(y + motif.tilt * z); j++) {
        const k = j * W + x;
        depth[k] = Math.max(depth[k], Math.min(z, (j - y) / motif.tilt) + motif.tilt * j);
      }
    }
  }
  for (let y = start; y < end + 18; y++)
    for (let x = 200; x < 598; x++) {
      const k = y * W + x,
        z = depth[k];
      if (z < 0) continue;
      const sample = (d: number) => (depth[k + d] < 0 ? z - 6 : depth[k + d]);
      const nx = (sample(-2) - sample(2)) * 0.25,
        ny = (sample(-W * 2) - sample(W * 2)) * 0.25;
      const length = Math.hypot(nx, ny, 1);
      const light = (-0.67 * nx - 0.66 * ny + 0.34) / length;
      const bounce = clamp((ny + 0.4) / length) * 0.28 + clamp(nx / length) * 0.115;
      const h = y - (z - motif.tilt * y) * motif.tilt;
      let amount = 0.86 - 0.82 * Math.pow(clamp(light), 0.73) - bounce * clamp(-light * 4);
      if (pearSkin) {
        amount += 0.1 * clamp((y - 380) / 22);
        amount -= 0.8 * Math.exp(-((x - 427) ** 2 / 49 + (y - 298) ** 2 / 62));
        // The variation in the hatch spacing belongs to the chalk, not the fruit.
        pearSkin[k] = 255 * clamp(amount);
        amount +=
          0.08 * Math.sin(x * 0.17 + y * 0.026) * Math.sin(y * 0.107) + 0.05 * Math.cos(h * 0.32 + x * 0.23);
      } else {
        // Two narrow bands follow the same ellipses as the shoulder.
        if ((h >= 192 && h < 195) || (h >= 199 && h < 200.8)) amount += 0.27;
        if (h > 364) amount += 0.1;
        amount += 0.13 * clamp((x - 371) / 32) * clamp((y - 245) / 77);
        amount -= 0.88 * Math.exp(-((x - 267) ** 2 / 34 + (y - 230) ** 2 / 111));
        amount -= 0.36 * Math.exp(-((x - 311) ** 2 / 9 + (y - 118) ** 2 / 722));
      }
      darkness[k] = clamp(amount);
    }
  return { depth, darkness };
}

// A single projected model drives both the chalk strokes and the object
// a student observes. Keep only the finished planes, not the depth buffers.
let model: { objects: Uint8Array; tones: Float32Array; pearSkin: Uint8ClampedArray } | undefined;
export function stillLifeModel() {
  if (model) return model;
  const pearSkin = new Uint8ClampedArray(W * H);
  const pot = volume(jar),
    fruit = volume(pear, pearSkin);
  const tones = new Float32Array(W * H);
  const objects = new Uint8Array(W * H);
  for (let y = 34; y < 456; y++)
    for (let x = 37; x < 785; x++) {
      const k = y * W + x;
      if (fruit.depth[k] >= 0) {
        objects[k] = 2;
        tones[k] = fruit.darkness[k];
      } else if (pot.depth[k] >= 0) {
        objects[k] = 1;
        tones[k] = pot.darkness[k];
      } else if (y > 300) {
        const bowl = ((x - 431) / 229) ** 2 + ((y - 368 + 0.075 * (x - motif.center)) / 39) ** 2;
        const small = ((x - 515) / 147) ** 2 + ((y - 404 + 0.085 * (x - 500)) / 22) ** 2;
        const contact = ((x - 337) / 98) ** 2 + ((y - 381) / 19) ** 2;
        const base = ((x - 459) / 86) ** 2 + ((y - 405) / 12) ** 2;
        tones[k] = clamp(
          0.57 * clamp(2.2 - 2 * bowl) +
            0.64 * clamp(2.6 - 2.45 * small) +
            0.8 * Math.exp(-contact) +
            0.84 * Math.exp(-base) +
            0.13 * Math.exp(-((x - 412) ** 2 / 84000 + (y - 395) ** 2 / 1500))
        );
      }
    }

  model = { objects, tones, pearSkin };
  return model;
}

export function vein(t: number, f: number): Point {
  const curl = Math.sin(Math.PI * t);
  return [495 + t * 128, 201 + t * 20 - 25 * curl + f * curl * 21 + 3 * Math.sin(t * 7)];
}

export const reviewSteps = { 比例: '量比例', 椭圆: '定轮廓', 明暗: '分明暗' } as const;

export function stillLife(): Stage[] {
  const random = pencilSeed(1816);
  const draft: Draw[] = [],
    shape: Draw[] = [],
    shade: Draw[] = [],
    values: Draw[] = [],
    finish: Draw[] = [],
    detail: Draw[] = [];
  function trace(to: Draw[], path: Point[], alpha: number, width: number, noise = 0.75, ink = clay) {
    const points: Point[] = path.map(([x, y]) => [
      x + (random() - 0.5) * noise,
      y + (random() - 0.5) * noise,
    ]);
    to.push(stroke(points, alpha, width, ink));
  }
  function arc(
    to: Draw[],
    cx: number,
    cy: number,
    r: number,
    a: number,
    b: number,
    opacity: number,
    width: number
  ) {
    const ring: Point[] = Array.from({ length: 72 }, (_, n) => {
      const angle = (a + ((b - a) * n) / 71) * Math.PI;
      return [cx + r * Math.cos(angle), cy + r * motif.tilt * Math.sin(angle)];
    });
    trace(to, ring, opacity, width);
  }
  for (const x of [218, motif.center, 440])
    trace(
      draft,
      [
        [x, 36],
        [x, 416],
      ],
      0.23,
      0.85
    );
  for (const y of [62, 143, 250, 374])
    trace(
      draft,
      [
        [190, y],
        [469, y],
      ],
      0.25,
      0.8
    );
  trace(
    draft,
    [
      [486, 196],
      [445, 431],
    ],
    0.24,
    1
  );
  trace(
    draft,
    [
      [356, 407],
      [576, 407],
    ],
    0.23,
    0.9
  );
  for (const side of [-1, 1]) {
    trace(
      draft,
      jar
        .filter((_, i) => [0, 5, 7, 9, 11, 13, 17].includes(i))
        .map(([y, r]) => [motif.center + side * r, y]),
      0.36,
      1.1,
      2.5
    );
    trace(
      draft,
      pear.map(([y, r]) => [axis(y) + side * r, y]),
      0.31,
      1.1,
      3
    );
  }
  for (const [y, r] of [
    [62, 46],
    [145, 34],
    [217, 108],
    [250, 111],
    [374, 76],
  ])
    arc(draft, motif.center, y, r, 0, 2, 0.19, 0.9);
  for (const profile of [jar, pear]) {
    for (const side of [-1, 1]) {
      for (let i = 1; i < profile.length; i++) {
        const path: Point[] = Array.from({ length: 13 }, (_, n) => {
          const y = profile[i - 1][0] + ((profile[i][0] - profile[i - 1][0]) * n) / 12;
          return [(profile === jar ? motif.center : axis(y)) + side * radius(profile, y), y];
        });
        if (profile === jar && side === 1 && path[0][1] >= 250) continue;
        trace(shape, path, 0.48, side === 1 ? 1.38 : 0.9);
        trace(shape, path, 0.28, 0.88, 2.3);
        if (side === 1 || path[0][1] > 361) trace(finish, path, 0.47, 1.45, 1.3, dark);
      }
    }
  }
  for (let n = 0; n < 3; n++) {
    arc(shape, motif.center, 62, 46, 0, 2, 0.42, 1.08);
    arc(shape, motif.center, 62, 39, 0, 2, 0.33, 1.32);
    arc(shape, motif.center, 74, 45, 0, 1, 0.28, 1.25);
    arc(shape, motif.center, 374, 76, 0.265, 1, 0.49, 1.5);
  }
  for (let y = -7; y <= 7; y += 0.68) {
    const half = 39 * Math.sqrt(1 - (y / 7.3) ** 2);
    trace(
      shade,
      [
        [motif.center - half, y + 62],
        [323, y + 62],
        [motif.center + half, y + 62],
      ],
      0.68,
      1.27,
      0.52,
      dark
    );
  }
  const { objects, tones } = stillLifeModel();

  // Clip each independent pass of parallel chalk strokes to its tone family.
  function hatch(
    to: Draw[],
    plane: boolean,
    angle: number,
    gap: number,
    threshold: number,
    opacity: number,
    weight: number,
    ink = clay
  ) {
    const c = Math.cos(angle),
      s = Math.sin(angle);
    const cy = plane ? 385 : 237;
    const span = plane ? 377 : 287;
    for (let i = -span; i < span; i += gap * (0.8 + random() * 0.43)) {
      const offset = (random() - 0.5) * 0.12,
        bend = random() * 3,
        phase = random() * Math.PI * 2;
      const width = (0.68 + random() * 0.59) * weight;
      let last = 0,
        points: Point[] = [];
      function lift() {
        if (points.length > 1) to.push(stroke(points, opacity * (0.63 + 0.62 * random()), width, ink));
        points = [];
      }
      for (let t = -span; t < span; t += 2.25) {
        const d = i + Math.sin(phase + t * 0.022) * bend;
        const x = 408 + c * t - s * d,
          y = cy + s * t + c * d;
        const k = Math.round(y) * W + Math.round(x);
        if (objects[k] !== last) lift();
        last = objects[k];
        if (
          y < 34 ||
          y > 455 ||
          plane !== (last === 0) ||
          tones[k] < Math.max(0.017, threshold + offset + (random() - 0.5) * 0.052)
        ) {
          lift();
          continue;
        }
        points.push([x, y]);
      }
      lift();
    }
  }
  hatch(shade, true, -0.022, 1.9, 0.33, 0.5, 1.42);
  hatch(shade, false, -0.93, 2.3, 0.53, 0.5, 1.42);
  hatch(values, true, 0.026, 1.45, 0.08, 0.25, 1.05);
  hatch(values, false, -0.66, 1.5, 0.18, 0.26, 1.23);
  hatch(values, false, 0.4, 2, 0.32, 0.32, 1.05);
  hatch(values, false, -1.27, 1.58, 0.45, 0.32, 1.45);
  hatch(values, false, -0.55, 1.66, 0.06, 0.13, 1.18);
  hatch(finish, true, -0.05, 1.45, 0.54, 0.52, 1.32, dark);
  hatch(finish, true, 0.04, 1.12, 0.82, 0.6, 1.53, dark);
  hatch(finish, false, -0.73, 1.4, 0.64, 0.42, 1.5, dark);
  hatch(finish, false, -0.32, 1.5, 0.74, 0.42, 1.23, dark);
  hatch(finish, false, -1.15, 1.3, 0.83, 0.55, 1.42, dark);
  for (const [radius, y] of [
    [96, 194],
    [101, 200],
  ])
    arc(finish, motif.center, y, radius, 0, 1, 0.42, 1.35);
  arc(finish, motif.center, 374, 76, 0.265, 1, 0.6, 2.2);
  arc(finish, motif.center, 75, 44, 0, 1, 0.62, 2.3);
  arc(finish, motif.center, 62, 40, 1, 2, 0.69, 1.4);
  // Lay in the whole silhouette before modelling either half of the leaf.
  // Generate its strokes last to keep the deterministic hatching on the pot.
  const stalk: Point[] = [
    [477, 235],
    [485, 219],
    [494, 201],
    [499, 184],
  ];
  const leafLine = (side: number, start = 0, end = 1) =>
    Array.from({ length: 42 }, (_, n) => vein(start + ((end - start) * n) / 41, side));
  trace(draft, stalk, 0.42, 1.35);
  trace(draft, [vein(0, 0), vein(0.4, 0), vein(1, 0)], 0.37, 1.2);
  trace(shape, stalk, 0.48, 1.65, 1.3);
  trace(shape, leafLine(0), 0.48, 1.25);
  for (const side of [-1, 1]) trace(shape, leafLine(side), 0.46, 1.18);

  for (let i = 0; i < 68; i++) {
    const t = i / 68;
    const hatching = (side: number) =>
      Array.from({ length: 10 }, (_, n) => vein(t + (1 - t) * n * 0.021, (side * n) / 9));
    trace(shade, hatching(1), 0.38 + random() * 0.17, 1.68, 1.3, dark);
    trace(values, hatching(-1), 0.17 + random() * 0.18, 1.17);
    if (i % 2 === 0) trace(values, hatching(1), 0.28, 1.34, 1.3, dark);
  }
  for (let i = 0; i < 6; i++) trace(finish, stalk, 0.56, 1.35, 4.5, dark);
  trace(finish, leafLine(1, 0, 0.67), 0.64, 1.62, 1, dark);
  // A few secondary veins leave the light edge open to the paper.
  trace(detail, leafLine(0, 0, 0.7), 0.65, 1.38, 1, dark);
  for (let i = 1; i < 8; i++) {
    const t = i / 10;
    for (const side of [1, -1]) {
      const path = Array.from({ length: 14 }, (_, n) => {
        const f = n / 13;
        return vein(t + 0.18 * f, side * f * (0.38 + 0.5 * f));
      });
      trace(detail, path, side > 0 ? 0.58 : 0.36, 1.05, 0.44, dark);
    }
  }
  trace(detail, leafLine(-1, 0.76), 0.53, 1.14);
  trace(detail, leafLine(1, 0.87), 0.71, 1.22, 0.55, dark);

  return [
    {
      name: reviewSteps.比例,
      guide: '先比瓶与梨身的高度，标出中轴和底线。顺着梨梗往上，轻轻带一笔，定出叶尖的位置。',
      marks: draft,
    },
    {
      name: reviewSteps.椭圆,
      guide: '瓶口、瓶底的椭圆要对准中轴。梨挡住瓶腹处用轻线。顺着叶子中间的弧线，勾出两侧叶缘。',
      marks: shape,
    },
    {
      name: reviewSteps.明暗,
      guide: '光从左上方来。把瓶口内侧、背光面和桌上投影归到暗部。叶子向下翻的那半片也在暗里。',
      marks: shade,
    },
    {
      name: '接灰面',
      guide: '排线顺着瓶肩转，用短线画梨。叶片朝上的一面轻轻排一层，留些纸色。',
      marks: values,
    },
    {
      name: '压重音',
      guide: '加深瓶口和两处接触桌面的暗缝。梨梗插入梨身的一端压重，靠梗的下侧叶缘也稍稍加深。',
      marks: finish,
    },
    {
      name: '收叶脉',
      guide: '从主脉向叶尖斜着带出几根侧脉，向外渐轻。退远看，若先看到一排线，就把亮面上的几根减淡。',
      marks: detail,
    },
  ];
}
