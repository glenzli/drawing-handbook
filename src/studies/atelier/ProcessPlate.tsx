import { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { bamboo, lineStudy } from './brush';
import { graphite, paper } from './marks';
import './atelier.css';

const lessons = {
  pencil: { title: '石膏球 · 从起形到收重音', make: graphite, seconds: 4, link: '#light-and-shadow/study', next: '回看灯位' },
  bamboo: { title: '墨竹 · 从立竿到撇叶', make: bamboo, seconds: 5, link: '#line-and-shape/study', next: '单练提按' },
  line: { title: '同一道笔路，四种用力', make: lineStudy, seconds: 2, link: '#chinese-painting/study', next: '试写墨竹' },
};

export function ProcessPlate({ kind }: { kind: keyof typeof lessons }) {
  const { title, make, seconds, link, next } = lessons[kind];
  const stages = useMemo(() => make(), [make]);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [position, setPosition] = useState(stages.length);
  const [isolated, setIsolated] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [available, setAvailable] = useState(true);
  const index = Math.max(0, Math.ceil(position) - 1);
  const stage = stages[index];
  const backing = useRef<{ surface: HTMLCanvasElement; start: number; count: number } | null>(null);

  useEffect(() => {
    const sheet = canvas.current!;
    const ctx = sheet.getContext('2d');
    if (!ctx) { setAvailable(false); return; }
    const from = isolated ? index : 0;
    if (!backing.current) {
      const surface = document.createElement('canvas');
      surface.width = sheet.width;
      surface.height = sheet.height;
      paper(surface.getContext('2d')!);
      backing.current = { surface, start: from, count: 0 };
    }
    const cache = backing.current;
    const buffer = cache.surface.getContext('2d')!;
    const marks = stage.marks;
    const progress = (position - index) * marks.length;
    const prior = stages.slice(from, index).reduce((sum, layer) => sum + layer.marks.length, 0);
    const through = prior + Math.floor(progress);
    for (const pen of [buffer, ctx]) {
      pen.setTransform(2, 0, 0, 2, 0, 0);
      pen.lineCap = 'round';
      pen.lineJoin = 'round';
    }
    if (cache.start !== from || cache.count > through) {
      paper(buffer);
      cache.count = 0;
      cache.start = from;
    }
    // Preserve completed strokes between frames. The unfinished stroke never
    // gets composited onto itself, so changing playback speed leaves no trace.
    let base = 0;
    for (let s = from; s <= index; s++) {
      const layer = stages[s].marks;
      for (let n = Math.max(0, cache.count-base); n < Math.min(layer.length, through-base); n++) layer[n](buffer,1);
      base += layer.length;
    }
    cache.count = through;
    ctx.drawImage(cache.surface,0,0,820,480);
    marks[Math.floor(progress)]?.(ctx, progress % 1);
  }, [stages, index, position, stage, isolated]);

  useEffect(() => {
    if (!playing) return;
    let previous = performance.now();
    let frame = 0;
    const stop = () => setPlaying(false);
    const tick = (now: number) => {
      const delta = Math.min(100, now - previous) * speed / (1000 * seconds);
      previous = now;
      setPosition(t => Math.min(stages.length, t + delta));
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) stop(); });
    observer.observe(canvas.current!);
    document.addEventListener('visibilitychange', stop);
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); document.removeEventListener('visibilitychange', stop); };
  }, [playing, seconds, speed, stages.length]);

  const ended = position === stages.length;
  if (ended && playing) setPlaying(false);
  const seek = (time: number) => { setPlaying(false); setPosition(time); };

  return <figure className="study-plate atelier" data-study="">
    <header className="study-head"><span className="study-kicker">逐笔示范</span>
      <h4>{title}</h4><p>先看全图，再从白纸跟画。拖动进度条可以停在任意一笔。</p>
    </header>
    <canvas width="1640" height="960" ref={canvas} role="img" aria-label={title + (position ? ' · ' + stage.name : ' · 白纸')} />
    {available && <div className="study-controls process">
      <button className="primary" onClick={() => { if (ended) setPosition(0); setPlaying(!playing); }}>
        {playing ? <Pause /> : <Play />}{playing ? '暂停' : ended ? '从头示范' : '播放'}</button>
      <button aria-label="回到白纸" title="回到白纸" onClick={() => seek(0)}><RotateCcw /></button>
      <input type="range" min="0" max={stages.length} step=".001" value={position} aria-label="绘制进度"
        aria-valuetext={position ? stage.name + ' ' + Math.round((position - index)*100) + '%' : '白纸'}
        onChange={e => seek(Number(e.target.value))} />
      <select aria-label="播放速度" value={speed} onChange={e => setSpeed(Number(e.target.value))}>
        {[.25,.5,1,2].map(s => <option key={s} value={s}>{s}×</option>)}
      </select>
      <div className="steps">
        {stages.map((s,i) => <button key={s.name} aria-pressed={position > 0 && i===index} onClick={() => seek(i+1)}>{i+1} {s.name}</button>)}
      </div>
      <label><input type="checkbox" checked={isolated} onChange={e=>setIsolated(e.target.checked)} /> 只看本步笔迹</label>
      <a href={link}>{next} →</a>
    </div>}
    <figcaption className="study-note">
      {available ? <><b>{position ? stage.name : '白纸'} </b>{stage.guide}</>
        : stages.map(s => <p key={s.name}><b>{s.name} </b>{s.guide}</p>)}
    </figcaption>
  </figure>;
}
