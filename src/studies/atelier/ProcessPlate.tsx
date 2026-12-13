import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Pause, PencilLine, Play, Repeat1, RotateCcw } from 'lucide-react';
import { bamboo, lineStudy } from './brush';
import { graphite } from './marks';
import { stillLife } from './stillLife';
import { observedSubject } from './subject';
import { makeRenderer, width, height, scale } from './sheet';
import './atelier.css';
import './draw-first.css';

const Practice = lazy(() => import('./Practice').then((m) => ({ default: m.Practice })));
const lessons = {
  pencil: {
    title: '石膏球 · 从起形到收重音',
    make: graphite,
    seconds: 4,
    link: '#light-and-shadow/study',
    next: '回看灯位',
  },
  still: {
    title: '红粉笔 · 陶瓶与梨',
    make: stillLife,
    seconds: 5,
    link: '#oil-painting/study',
    next: '再用油画画梨',
  },
  bamboo: {
    title: '墨竹 · 从立竿到撇叶',
    make: bamboo,
    seconds: 5,
    link: '#line-and-shape/study',
    next: '单练提按',
  },
  line: {
    title: '同一道笔路，四种用力',
    make: lineStudy,
    seconds: 2,
    link: '#chinese-painting/study',
    next: '试写墨竹',
  },
};

type Kind = keyof typeof lessons;

function Introduction({ kind, observe }: { kind: Kind; observe?: () => void }) {
  return (
    <header className="study-head">
      <span className="study-kicker">逐笔示范</span>
      <h4>{lessons[kind].title}</h4>
      <p>
        {kind === 'still'
          ? '先对着静物起稿，再核对比例、椭圆和明暗。想看每一步怎么落笔，可以从白纸开始跟画。'
          : '点步骤看这一遍画了什么。想看笔从哪里落下，点「重演本步」。'}
      </p>
      {kind === 'still' && observe && (
        <button className="observe draw-first" onClick={observe}>
          <PencilLine size={16} aria-hidden />
          自己试画
        </button>
      )}
    </header>
  );
}

function Demonstration({ kind }: { kind: Kind }) {
  const { title, make, seconds, link, next } = lessons[kind];
  const stages = useMemo(() => make(), [make]);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [showSubject, setShowSubject] = useState(kind === 'still');
  const [position, setPosition] = useState(kind === 'still' ? 0 : stages.length);
  const [isolated, setIsolated] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [available, setAvailable] = useState(true);
  const [practice, setPractice] = useState<'follow' | 'observe'>();
  const [single, setSingle] = useState<number | null>(null);
  const index = single ?? Math.max(0, Math.ceil(position) - 1);
  const stage = stages[index];
  const render = useRef<ReturnType<typeof makeRenderer> | null>(null);

  useEffect(() => {
    const ctx = canvas.current!.getContext('2d');
    if (!ctx) {
      setAvailable(false);
      return;
    }
    if (showSubject) {
      ctx.resetTransform();
      ctx.drawImage(observedSubject(), 0, 0, ctx.canvas.width, ctx.canvas.height);
      return;
    }
    render.current ??= makeRenderer(stages);
    // While a single step starts at an exact boundary, the previous step
    // belongs underneath it only when all the layers are visible.
    render.current(ctx, isolated && position === single ? 0 : position, isolated);
  }, [stages, position, isolated, single, showSubject]);

  const end = single === null ? stages.length : single + 1;
  const clock = useRef(position);
  useEffect(() => {
    if (!playing) return;
    let previous = performance.now();
    let frame = 0;
    const stop = () => setPlaying(false);
    const tick = (now: number) => {
      const delta = (Math.max(0, Math.min(100, now - previous)) * speed) / (1000 * seconds);
      previous = now;
      clock.current = Math.min(end, clock.current + delta);
      setPosition(clock.current);
      if (clock.current < end) frame = requestAnimationFrame(tick);
      else {
        stop();
        setSingle(null);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop();
    });
    observer.observe(canvas.current!);
    document.addEventListener('visibilitychange', stop);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener('visibilitychange', stop);
    };
  }, [playing, end, seconds, speed]);

  const ended = position === stages.length;
  function seek(time: number, replay = false) {
    setShowSubject(false);
    setPlaying(replay);
    setSingle(replay ? index : null);
    setPosition(time);
    clock.current = time;
  }
  function play() {
    if (ended || showSubject) seek(0);
    setPlaying(!playing);
  }

  return (
    <>
      <Introduction
        kind={kind}
        observe={
          available
            ? () => {
                setPlaying(false);
                setPractice('observe');
              }
            : undefined
        }
      />
      <div className="process-sheet">
        <canvas
          width={width * scale}
          height={height * scale}
          ref={canvas}
          role="img"
          aria-label={
            showSubject
              ? '写生对象 · 暖白陶瓶和右前方的黄梨，光从左上方来'
              : title + (position ? ' · ' + stage.name : ' · 白纸')
          }
        />
        {available && kind === 'still' && (
          <button
            className="swap-subject"
            onClick={() => {
              if (showSubject && !position) {
                setIsolated(false);
                seek(stages.length);
              } else {
                setPlaying(false);
                setShowSubject(!showSubject);
              }
            }}
          >
            {showSubject ? (position && (!ended || isolated) ? '回到示范' : '看完成稿') : '看静物'}
          </button>
        )}
      </div>
      {available && (
        <div className="study-controls process">
          <button className="primary" onClick={play}>
            {playing ? <Pause /> : <Play />}
            {playing ? '暂停' : ended || showSubject ? '从头示范' : '播放'}
          </button>
          <button aria-label="回到白纸" title="回到白纸" onClick={() => seek(0)}>
            <RotateCcw />
          </button>
          <input
            type="range"
            min="0"
            max={stages.length}
            step=".001"
            value={position}
            aria-label="绘制进度"
            aria-valuetext={
              showSubject
                ? '写生对象'
                : position
                  ? stage.name + ' ' + Math.round((position - index) * 100) + '%'
                  : '白纸'
            }
            onChange={(e) => seek(Number(e.target.value))}
          />
          <select aria-label="播放速度" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
            {[0.25, 0.5, 1, 2].map((s) => (
              <option key={s} value={s}>
                {s}×
              </option>
            ))}
          </select>
          <div className="steps">
            {stages.map((s, i) => (
              <button
                key={s.name}
                aria-pressed={!showSubject && (position > 0 || single === i) && i === index}
                onClick={() => seek(i + 1)}
              >
                {i + 1} {s.name}
              </button>
            ))}
          </div>
          <button onClick={() => seek(index, true)}>
            <Repeat1 />
            重演本步
          </button>
          <label>
            <input
              type="checkbox"
              checked={isolated}
              onChange={(e) => {
                if (showSubject) seek(position || 1);
                setIsolated(e.target.checked);
              }}
            />
            只看本步笔迹
          </label>
          <a href={link}>{next} →</a>
          <button
            className="follow"
            onClick={() => {
              setPlaying(false);
              setPractice('follow');
            }}
          >
            <PencilLine />
            跟着画
          </button>
        </div>
      )}
      <figcaption className="study-note">
        {available && showSubject ? (
          <>
            <b>先观察 </b>不算枝叶，梨身有半个瓶子高吗？再顺着桌上的投影，找出光从哪边来。
          </>
        ) : available ? (
          <>
            <b>{position || single !== null ? stage.name : '白纸'} </b>
            {stage.guide}
          </>
        ) : (
          stages.map((s) => (
            <p key={s.name}>
              <b>{s.name} </b>
              {s.guide}
            </p>
          ))
        )}
      </figcaption>
      {practice && (
        <Suspense fallback={<span role="status">正在铺纸…</span>}>
          <Practice
            id={kind}
            title={title}
            stages={stages}
            initial={position && !ended ? index : 0}
            stepSeconds={seconds / speed}
            startObserving={practice === 'observe'}
            close={() => setPractice(undefined)}
          />
        </Suspense>
      )}
    </>
  );
}

export function ProcessPlate({ kind }: { kind: Kind }) {
  const root = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    // Construct the pencil strokes only when readers approach this plate.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          setReady(true);
        }
      },
      { rootMargin: '750px 0px' }
    );
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <figure ref={root} className="study-plate atelier" data-study={kind === 'still' ? 'still' : ''}>
      {ready ? (
        <Demonstration kind={kind} />
      ) : (
        <>
          <Introduction kind={kind} />
          <div className="process-space" aria-label="准备示范" />
        </>
      )}
    </figure>
  );
}
