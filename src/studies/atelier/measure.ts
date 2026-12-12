import { width, height } from './sheet.ts';
import { motif } from './stillLife.ts';

export const reviewSteps = { 比例: '量比例', 椭圆: '转椭圆', 明暗: '分明暗' } as const;

const [mouthY, mouthRadius] = motif.mouth;
const [footY, footRadius] = motif.foot;
export const rimTop = mouthY - mouthRadius * motif.tilt;
export const defaultFit = { x: motif.center, y: mouthY, bottom: footY + footRadius * motif.tilt };
export type Fit = typeof defaultFit;
export type Pin = 'mouth' | 'base';
const limit = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));
export const fitScale = ({ bottom, y }: Fit) => (bottom - y) / (defaultFit.bottom - defaultFit.y);

// Registration is a translation plus a uniform scale. Stretching the guide to
// match both the student's width and height would hide proportion errors.
export function movePin(start: Fit, pin: Pin, dx: number, dy: number): Fit {
  if (pin === 'base') return { ...start, bottom: limit(start.bottom + dy, start.y + 95, height - 10) };
  // Leave room for the lower handle even if the sketch starts low on the sheet.
  const y = limit(start.y + dy, 10, height - 10 - 95);
  return {
    x: limit(start.x + dx, 12, width - 12),
    y,
    bottom: Math.min(height - 10, start.bottom + (y - start.y)),
  };
}

// Both planes are averaged at the same scale before grouping into values.
// A patch of sparse hatching should read as a grey rather than many black lines.
export function toneBand(luminance: number) {
  if (luminance < 122) return 64;
  if (luminance < 185) return 154;
  return 242;
}

export function valueStudy(target: HTMLCanvasElement, source: HTMLCanvasElement) {
  const ctx = target.getContext('2d', { willReadFrequently: true })!;
  const w = target.width,
    h = target.height;
  ctx.fillStyle = '#f8f5ec';
  ctx.fillRect(0, 0, w, h);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(source, 0, 0, w, h);
  const pixels = ctx.getImageData(0, 0, w, h),
    data = pixels.data;
  for (let i = 0; i < data.length; i += 4) {
    const val = toneBand(0.213 * data[i] + 0.715 * data[i + 1] + 0.072 * data[i + 2]);
    data[i] = data[i + 1] = data[i + 2] = val;
  }
  ctx.putImageData(pixels, 0, 0);
}
