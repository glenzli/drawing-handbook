/**
 * Color Engine — utilities for HSL/RGB conversion, color mixing,
 * and color relationship calculations.
 */

import type { HSL, RGB } from '../types';

/* ===== Conversion ===== */

export function hslToRgb(h: number, s: number, l: number): RGB {
  h = normH(h);
  const sN = s / 100;
  const lN = l / 100;
  const c = (1 - Math.abs(2 * lN - 1)) * sN;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lN - c / 2;

  let r1 = 0, g1 = 0, b1 = 0;
  if (h < 60) { r1 = c; g1 = x; }
  else if (h < 120) { r1 = x; g1 = c; }
  else if (h < 180) { g1 = c; b1 = x; }
  else if (h < 240) { g1 = x; b1 = c; }
  else if (h < 300) { r1 = x; b1 = c; }
  else { r1 = c; b1 = x; }

  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255),
  };
}

export function rgbToHsl(r: number, g: number, b: number): HSL {
  const rN = r / 255, gN = g / 255, bN = b / 255;
  const max = Math.max(rN, gN, bN), min = Math.min(rN, gN, bN);
  const l = (max + min) / 2;
  let h = 0, s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rN) h = ((gN - bN) / d + (gN < bN ? 6 : 0)) * 60;
    else if (max === gN) h = ((bN - rN) / d + 2) * 60;
    else h = ((rN - gN) / d + 4) * 60;
  }

  return { h: normH(h), s: s * 100, l: l * 100 };
}

export function hslToCssString(h: number, s: number, l: number): string {
  return `hsl(${h}, ${s}%, ${l}%)`;
}

export function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
}

export function hexToRgb(hex: string): RGB {
  const clean = hex.replace('#', '');
  return {
    r: parseInt(clean.substring(0, 2), 16),
    g: parseInt(clean.substring(2, 4), 16),
    b: parseInt(clean.substring(4, 6), 16),
  };
}

/* ===== Color Relationships ===== */

/** Normalize hue to 0-360 */
function normH(h: number): number {
  return ((h % 360) + 360) % 360;
}

export type WheelMode = 'ryb' | 'hsl';

// The 12 painter's positions are a teaching convention, not a pigment model.
// Express them as screen hues, retaining the RGB sector boundaries between stops.
const rybHues = [0, 15, 30, 45, 60, 90, 120, 180, 240, 258, 276, 300, 360];
const rybNames = ['红', '红橙', '橙', '黄橙', '黄', '黄绿', '绿', '蓝绿', '蓝', '蓝紫', '紫', '红紫'];

export function screenHue(angle: number, mode: WheelMode): number {
  const h = normH(angle);
  if (mode === 'hsl') return h;
  const i = Math.floor(h / 30);
  return rybHues[i] + (rybHues[i + 1] - rybHues[i]) * (h / 30 - i);
}

export function wheelHueName(angle: number, mode: WheelMode): string {
  if (mode === 'hsl') return getHueName(normH(angle));
  return rybNames[Math.round(normH(angle) / 30) % 12];
}

/** Coordinates are relative to the rendered square's center. Red is at the top. */
export function wheelAngle(x: number, y: number): number {
  return normH(Math.round(Math.atan2(x, -y) * 180 / Math.PI));
}

export interface ColorRelationship {
  name: string;
  nameEn: string;
  description: string;
  getHues: (baseHue: number) => number[];
}

export const COLOR_RELATIONSHIPS: ColorRelationship[] = [
  {
    name: '互补色',
    nameEn: 'Complementary',
    description: '对径的两色相隔 180°，适合比较色相反差。',
    getHues: (h) => [h, normH(h + 180)],
  },
  {
    name: '类似色',
    nameEn: 'Analogous',
    description: '基准色和它两边的邻色，各相距 30°。',
    getHues: (h) => [h, normH(h + 30), normH(h - 30)],
  },
  {
    name: '三角色',
    nameEn: 'Triadic',
    description: '三色各相隔 120°，试着让其中一种占据大面积。',
    getHues: (h) => [h, normH(h + 120), normH(h + 240)],
  },
  {
    name: '分裂互补',
    nameEn: 'Split-Complementary',
    description: '从基准色转过 150° 和 210°，取互补色两旁的邻色。',
    getHues: (h) => [h, normH(h + 150), normH(h + 210)],
  },
  {
    name: '双互补',
    nameEn: 'Tetradic (Rectangle)',
    description: '两对互补色的连线穿过圆心，四个端点围成矩形。',
    getHues: (h) => [h, normH(h + 60), normH(h + 180), normH(h + 240)],
  },
  {
    name: '正方形',
    nameEn: 'Square',
    description: '每转 90° 取一种颜色，得到两对互补色。',
    getHues: (h) => [h, normH(h + 90), normH(h + 180), normH(h + 270)],
  },
];

/* ===== Screen color interpolation ===== */

/** Weighted average of encoded sRGB channels. No pigment properties are inferred. */
export function mixColors(
  color1: HSL,
  color2: HSL,
  ratio: number = 0.5
): HSL {
  if (ratio <= 0 || (color1.h === color2.h && color1.s === color2.s && color1.l === color2.l)) return color1;
  if (ratio >= 1) return color2;
  const rgb1 = hslToRgb(color1.h, color1.s, color1.l);
  const rgb2 = hslToRgb(color2.h, color2.s, color2.l);
  const blend = (a: number, b: number) => a + (b - a) * ratio;
  return rgbToHsl(blend(rgb1.r, rgb2.r), blend(rgb1.g, rgb2.g), blend(rgb1.b, rgb2.b));
}

/* ===== Value / Grayscale ===== */

/** Approximate grayscale via a luma-weighted sum of encoded channels (0-255). */
export function rgbToLuminance(r: number, g: number, b: number): number {
  return Math.round(0.299 * r + 0.587 * g + 0.114 * b);
}

/** Generate a value histogram from ImageData */
export function computeValueHistogram(imageData: ImageData): number[] {
  const hist = new Array(256).fill(0);
  const data = imageData.data;
  for (let i = 0; i < data.length; i += 4) {
    const lum = rgbToLuminance(data[i], data[i + 1], data[i + 2]);
    hist[lum]++;
  }
  return hist;
}

/* ===== Named Color Hues ===== */

export const NAMED_HUES: { name: string; hue: number }[] = [
  { name: '红', hue: 0 },
  { name: '橙', hue: 30 },
  { name: '黄', hue: 60 },
  { name: '黄绿', hue: 90 },
  { name: '绿', hue: 120 },
  { name: '青绿', hue: 150 },
  { name: '青', hue: 180 },
  { name: '天蓝', hue: 210 },
  { name: '蓝', hue: 240 },
  { name: '蓝紫', hue: 270 },
  { name: '品红', hue: 300 },
  { name: '玫红', hue: 330 },
];

/** Get the closest named hue */
export function getHueName(hue: number): string {
  let closest = NAMED_HUES[0];
  let minDist = 360;
  for (const nh of NAMED_HUES) {
    const dist = Math.min(Math.abs(hue - nh.hue), 360 - Math.abs(hue - nh.hue));
    if (dist < minDist) {
      minDist = dist;
      closest = nh;
    }
  }
  return closest.name;
}
