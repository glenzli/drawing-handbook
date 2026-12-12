export const tools = ['铅笔', '红粉笔', '毛笔', '橡皮'] as const;
export type Tool = (typeof tools)[number];
export type Sample = [number, number, number];
export type Line = { tool: Tool; size: number; points: Sample[] };
type Action = Line | 'clear';
export type History = { done: Action[]; redo: Action[] };

export function move(history: History, action: Action | 'undo' | 'redo'): History {
  const { done, redo } = history;
  if (action === 'undo')
    return done.length ? { done: done.slice(0, -1), redo: [...redo, done[done.length - 1]] } : history;
  if (action === 'redo')
    return redo.length ? { done: [...done, redo[redo.length - 1]], redo: redo.slice(0, -1) } : history;
  return { done: [...done, action], redo: [] };
}

export function visible({ done }: History) {
  return done.slice(done.lastIndexOf('clear') + 1) as Line[];
}

// Pressures are linear and independent of how often pointer events arrive.
// A mouse or finger gets a gradual start and a tapered lift on brush strokes.
export function sample(x: number, y: number, pressure: number, pen: boolean): Sample {
  return [
    Math.round(x * 10) / 10,
    Math.round(y * 10) / 10,
    pen ? Math.round(100 * Math.max(0.06, Math.min(1, pressure))) / 100 : 0,
  ];
}

const colors = { 铅笔: '#343333', 红粉笔: '#8c3920', 毛笔: '#162523', 橡皮: 'black' };
export function drawLine(ctx: CanvasRenderingContext2D, line: Line, complete = true) {
  const { tool, size, points } = line;
  if (!points.length) return;
  const brush = tool === '毛笔';
  const erase = tool === '橡皮';
  ctx.save();
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.globalCompositeOperation = erase ? 'destination-out' : 'source-over';
  ctx.globalAlpha = erase ? 1 : brush ? 0.91 : 0.57;
  ctx.fillStyle = colors[tool];
  // Union discs and connecting trapezoids in one fill. Dense events shouldn't
  // make graphite darker simply because a hand paused at a bend.
  ctx.beginPath();
  let last = points[0];
  let radius = 0;
  for (let n = 0; n < points.length; n++) {
    const p = points[n];
    const t = n / Math.max(1, points.length - 1);
    const falloff =
      brush && complete && points.length > 2 && !p[2] ? 0.12 + 0.88 * Math.sin(Math.PI * t) ** 0.75 : 1;
    const force = p[2] ? 0.15 + 1.1 * p[2] : 1;
    const r = Math.max(0.28, size * 0.5 * force * falloff);
    const dx = p[0] - last[0],
      dy = p[1] - last[1];
    const d = Math.hypot(dx, dy);
    if (d > 0) {
      const u = -dy / d,
        v = dx / d;
      ctx.moveTo(last[0] + u * radius, last[1] + v * radius);
      ctx.lineTo(last[0] - u * radius, last[1] - v * radius);
      ctx.lineTo(p[0] - u * r, p[1] - v * r);
      ctx.lineTo(p[0] + u * r, p[1] + v * r);
      ctx.closePath();
    }
    ctx.moveTo(p[0] + r, p[1]);
    ctx.arc(p[0], p[1], r, 0, 2 * Math.PI);
    last = p;
    radius = r;
  }
  ctx.fill();
  ctx.restore();
}

const key = (id: string) => 'drawing-handbook:sketch:1:' + id;
// Only keep unsaved strokes in memory. Reopening a draft should otherwise
// pick up changes made by another tab, including a deliberate clear.
const memory = new Map<string, Line[]>();

export const hasUnsavedSketch = (id: string) => memory.has(id);

export function loadSketch(id: string): History {
  const empty: History = { done: [], redo: [] };
  try {
    const lines: Line[] = memory.get(id) ?? JSON.parse(localStorage.getItem(key(id)) || '[]');
    if (
      Array.isArray(lines) &&
      lines.every(
        (l) =>
          l &&
          tools.includes(l.tool) &&
          Number.isFinite(l.size) &&
          l.size > 0 &&
          l.size <= 64 &&
          Array.isArray(l.points) &&
          l.points.every((p) => Array.isArray(p) && p.length === 3 && p.every(Number.isFinite))
      )
    ) {
      return { done: lines, redo: [] };
    }
  } catch {
    /* Ignore inaccessible or malformed local drafts. */
  }
  return empty;
}

export function storeSketch(id: string, lines: Line[]) {
  try {
    if (lines.length) localStorage.setItem(key(id), JSON.stringify(lines));
    else localStorage.removeItem(key(id));
    memory.delete(id);
    return true;
  } catch {
    memory.set(id, lines);
    return false;
  }
}
