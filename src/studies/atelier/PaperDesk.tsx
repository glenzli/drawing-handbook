import {
  useEffectEvent,
  useLayoutEffect,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { Download, Redo2, Undo2 } from 'lucide-react';
import { drawPaper, scale } from './sheet';
import {
  drawLine,
  hasUnsavedSketch,
  loadSketch,
  move,
  sample,
  storeSketch,
  tools,
  visible,
  type Line,
  type Tool,
} from './sketch';
import { valueStudy } from './measure';
import './practice.css';

type Props = {
  id: string;
  title: string;
  width: number;
  height: number;
  initialTool: Tool;
  mode?: number;
  strength?: number;
  printing?: boolean;
  ruler?: boolean;
  reference: ReactNode;
  overlay?: ReactNode;
  grouped?: boolean;
  guide?: ReactNode;
  note: string;
  onMark?: () => void;
};
const sizes = { 铅笔: 3, 红粉笔: 3, 毛笔: 17, 橡皮: 26 };

// Both the step-by-step lessons and the observation exercises use this sheet.
// Nothing from the reference or the comparison layers enters drawing or export.
export function PaperDesk({
  id,
  title,
  width,
  height,
  initialTool,
  mode = 0,
  strength = 35,
  printing = false,
  ruler = false,
  reference,
  overlay,
  grouped,
  guide,
  note,
  onMark,
}: Props) {
  const paper = useRef<HTMLCanvasElement>(null);
  const drawing = useRef<HTMLCanvasElement>(null);
  const values = useRef<HTMLCanvasElement>(null);
  const cached = useRef<HTMLCanvasElement | null>(null);
  const pen = useRef<{ line: Line; pointer: number; straight: boolean } | null>(null);
  const [tool, setTool] = useState<Tool>(initialTool);
  const [straight, setStraight] = useState(ruler);
  const [weights, setWeights] = useState(sizes);
  const [history, setHistory] = useState(() => loadSketch(id));
  const [saved, setSaved] = useState(() => !hasUnsavedSketch(id));
  const lines = useMemo(() => visible(history), [history]);

  useLayoutEffect(() => {
    drawPaper(paper.current!.getContext('2d')!);
  }, []);
  useLayoutEffect(() => {
    const ctx = drawing.current!.getContext('2d')!;
    ctx.clearRect(0, 0, width * scale, height * scale);
    for (const line of lines) drawLine(ctx, line);
    if (grouped && values.current) valueStudy(values.current, ctx.canvas);
  }, [lines, width, height, grouped]);
  function change(action: Line | 'clear' | 'undo' | 'redo') {
    if (pen.current) return;
    const next = move(history, action);
    if (next === history) return;
    setHistory(next);
    const strokes = visible(next);
    setSaved(storeSketch(id, strokes));
    if (strokes.length) onMark?.();
  }

  function point(e: PointerEvent<HTMLCanvasElement>) {
    const active = pen.current;
    if (!active || active.pointer !== e.pointerId) return;
    const canvas = e.currentTarget;
    const bounds = canvas.getBoundingClientRect();
    const events = e.nativeEvent.getCoalescedEvents?.() ?? [];
    for (const p of events.length ? events : [e.nativeEvent]) {
      const x = ((p.clientX - bounds.left) * width) / bounds.width;
      const y = ((p.clientY - bounds.top) * height) / bounds.height;
      const prev = active.line.points.at(-1);
      if (prev && Math.hypot(x - prev[0], y - prev[1]) < 0.5) continue;
      if (active.straight && active.line.points.length > 1) active.line.points.pop();
      active.line.points.push(sample(x, y, p.pressure, p.pointerType === 'pen'));
    }
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(cached.current!, 0, 0);
    drawLine(ctx, active.line, false);
  }

  function finish(e: PointerEvent<HTMLCanvasElement>) {
    const active = pen.current;
    if (!active || active.pointer !== e.pointerId) return;
    if (e.type === 'pointerup') point(e);
    pen.current = null;
    delete e.currentTarget.dataset.inking;
    if (active.line.points.length) change(active.line);
  }

  function download() {
    const out = document.createElement('canvas');
    out.width = width * scale;
    out.height = height * scale;
    const ctx = out.getContext('2d')!;
    ctx.drawImage(paper.current!, 0, 0);
    ctx.drawImage(drawing.current!, 0, 0);
    const link = document.createElement('a');
    link.href = out.toDataURL('image/png');
    link.download = title.split(' · ')[0] + '-我的习作.png';
    link.click();
  }

  // Clearing the paper disables the focused button. Keep undo available even
  // when the browser returns keyboard focus to the document body.
  const onUndo = useEffectEvent((event: KeyboardEvent) => {
    if (
      !printing &&
      drawing.current?.closest('dialog')?.open &&
      (event.ctrlKey || event.metaKey) &&
      event.key.toLowerCase() === 'z'
    ) {
      event.preventDefault();
      change(event.shiftKey ? 'redo' : 'undo');
    }
  });
  useEffect(() => {
    const handle = (event: KeyboardEvent) => onUndo(event);
    document.addEventListener('keydown', handle);
    return () => document.removeEventListener('keydown', handle);
  }, []);

  return (
    <>
      <div className={'practice-surfaces mode-' + mode}>
        <div className="reference-stage" style={{ opacity: mode === 1 ? strength / 100 : 1 }}>
          {reference}
        </div>
        <div className="sketch-stage">
          <canvas ref={paper} width={width * scale} height={height * scale} aria-hidden="true" />
          <canvas
            ref={drawing}
            width={width * scale}
            height={height * scale}
            className="drawing-paper"
            aria-label="我的习作，支持鼠标、触控和压感笔"
            onPointerDown={(e) => {
              if (pen.current || e.button !== 0 || !e.isPrimary) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              // Touch browsers do not consistently match :active while drawing.
              e.currentTarget.dataset.inking = '';
              const back = (cached.current ??= document.createElement('canvas'));
              back.width = width * scale;
              back.height = height * scale;
              back.getContext('2d')!.drawImage(e.currentTarget, 0, 0);
              pen.current = {
                pointer: e.pointerId,
                straight: tool !== '橡皮' && (straight || e.shiftKey),
                line: { tool, size: weights[tool], points: [] },
              };
              point(e);
            }}
            onPointerMove={point}
            onPointerUp={finish}
            onPointerCancel={finish}
            onLostPointerCapture={finish}
          />

          {grouped && (
            <canvas
              ref={values}
              className="sketch-values"
              width={width / 2}
              height={height / 2}
              aria-label="习作的亮灰暗分组"
              role="img"
            />
          )}
          {overlay}
        </div>
      </div>
      <div className="practice-tools">
        <div className="practice-segments">
          {tools.map((t) => (
            <button key={t} aria-pressed={t === tool} onClick={() => setTool(t)}>
              {t}
            </button>
          ))}
        </div>

        {ruler && (
          <label>
            <input type="checkbox" checked={straight} onChange={(e) => setStraight(e.target.checked)} />
            直线
          </label>
        )}
        <label>
          笔宽{' '}
          <input
            type="range"
            min="1"
            max={tool === '橡皮' ? 48 : 28}
            value={weights[tool]}
            onChange={(e) => setWeights({ ...weights, [tool]: +e.target.value })}
          />
          <output>{weights[tool]}</output>
        </label>
        <div className="practice-edits">
          <button
            aria-label="撤销"
            title="撤销"
            disabled={!history.done.length}
            onClick={() => change('undo')}
          >
            <Undo2 />
          </button>
          <button
            aria-label="重做"
            title="重做"
            disabled={!history.redo.length}
            onClick={() => change('redo')}
          >
            <Redo2 />
          </button>
          <button disabled={!lines.length} onClick={() => change('clear')}>
            清空
          </button>
          <button className="practice-primary" disabled={!lines.length} onClick={download}>
            <Download />
            保存图片
          </button>
        </div>
      </div>
      {guide && <p className="practice-guide">{guide}</p>}
      <p className="practice-status">
        {note}
        {saved ? '习作只留在本机浏览器，清空后可撤销。' : '本机存储不可用，请在离开前保存图片。'}
      </p>
    </>
  );
}
