/**
 * Color Engine — utilities for HSL/RGB conversion, color mixing,
 * and color relationship calculations.
 */

import type { HSL, RGB } from '../types';

/* ===== Conversion ===== */

export function hslToRgb(h: number, s: number, l: number): RGB {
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

  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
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
    description: '色轮上相距 180° 的两色，对比最强烈',
    getHues: (h) => [h, normH(h + 180)],
  },
  {
    name: '类似色',
    nameEn: 'Analogous',
    description: '色轮上相邻的 3 色（±30°），和谐统一',
    getHues: (h) => [normH(h - 30), h, normH(h + 30)],
  },
  {
    name: '三角色',
    nameEn: 'Triadic',
    description: '色轮上等距 120° 的三色，丰富而平衡',
    getHues: (h) => [h, normH(h + 120), normH(h + 240)],
  },
  {
    name: '分裂互补',
    nameEn: 'Split-Complementary',
    description: '互补色的两侧邻色替代互补色本身',
    getHues: (h) => [h, normH(h + 150), normH(h + 210)],
  },
  {
    name: '矩形 / 双互补',
    nameEn: 'Tetradic (Rectangle)',
    description: '两组互补色构成矩形，色彩最丰富',
    getHues: (h) => [h, normH(h + 60), normH(h + 180), normH(h + 240)],
  },
  {
    name: '正方形',
    nameEn: 'Square',
    description: '色轮上等距 90° 的四色',
    getHues: (h) => [h, normH(h + 90), normH(h + 180), normH(h + 270)],
  },
];

/* ===== Color Mixing (subtractive approximation) ===== */

/**
 * Simulate subtractive color mixing (like paint mixing)
 * using a simple weighted average in RGB space,
 * then adjusting saturation downward (paint mixing tends to get muddy).
 */
export function mixColors(
  color1: HSL,
  color2: HSL,
  ratio: number = 0.5
): HSL {
  const rgb1 = hslToRgb(color1.h, color1.s, color1.l);
  const rgb2 = hslToRgb(color2.h, color2.s, color2.l);

  // Weighted average in RGB space
  const r = Math.round(rgb1.r * (1 - ratio) + rgb2.r * ratio);
  const g = Math.round(rgb1.g * (1 - ratio) + rgb2.g * ratio);
  const b = Math.round(rgb1.b * (1 - ratio) + rgb2.b * ratio);

  const result = rgbToHsl(r, g, b);

  // Subtractive mixing tends to reduce saturation
  result.s = Math.max(0, Math.round(result.s * 0.85));
  // And darken slightly
  result.l = Math.max(0, Math.round(result.l * 0.95));

  return result;
}

/* ===== Value / Grayscale ===== */

/** Convert RGB to perceived luminance (0-255) */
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
  { name: '蓝', hue: 210 },
  { name: '蓝紫', hue: 240 },
  { name: '紫', hue: 270 },
  { name: '紫红', hue: 300 },
  { name: '品红', hue: 330 },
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
