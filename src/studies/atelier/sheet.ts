import { paper, type Stage } from './marks.ts';

export const width = 820;
export const height = 480;
export const scale = 2;

function sheet() {
  const surface = document.createElement('canvas');
  surface.width = width * scale;
  surface.height = height * scale;
  return surface;
}

function prepare(pen: CanvasRenderingContext2D) {
  pen.setTransform(scale, 0, 0, scale, 0, 0);
  pen.lineCap = pen.lineJoin = 'round';
}

// Reuse the same paper texture when rewinding or switching steps.
let blank: HTMLCanvasElement | undefined;
export function drawPaper(ctx: CanvasRenderingContext2D) {
  if (!blank) {
    blank = sheet();
    paper(blank.getContext('2d')!);
  }
  ctx.save();
  ctx.resetTransform();
  ctx.drawImage(blank, 0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.restore();
}

// Only completed marks enter the buffer. Moving the playhead across a stroke
// must never leave extra layers of graphite from earlier frames.
export function makeRenderer(stages: Stage[], textured = true) {
  const cache = sheet();
  const buffer = cache.getContext('2d')!;
  prepare(buffer);
  let start = -1;
  let count = 0;
  return (ctx: CanvasRenderingContext2D, position: number, isolated = false) => {
    const index = Math.max(0, Math.ceil(position) - 1);
    const from = isolated ? index : 0;
    const marks = stages[index].marks;
    const progress = (position - index) * marks.length;
    const prior = stages.slice(from, index).reduce((sum, layer) => sum + layer.marks.length, 0);
    const through = prior + Math.floor(progress);
    if (start !== from || count > through) {
      if (textured) drawPaper(buffer);
      else {
        // Keep the print version white so the blank areas use no ink.
        buffer.fillStyle = '#fff';
        buffer.fillRect(0, 0, width, height);
      }
      count = 0;
      start = from;
    }
    let base = 0;
    for (let s = from; s <= index; s++) {
      const layer = stages[s].marks;
      for (let n = Math.max(0, count - base); n < Math.min(layer.length, through - base); n++)
        layer[n](buffer, 1);
      base += layer.length;
    }
    count = through;
    prepare(ctx);
    ctx.drawImage(cache, 0, 0, width, height);
    if (progress % 1) marks[Math.floor(progress)](ctx, progress % 1);
  };
}
