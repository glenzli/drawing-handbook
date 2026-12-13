import { useEffect, useLayoutEffect, useRef, useState, useMemo } from 'react';
import { Printer, Repeat1, Square, X } from 'lucide-react';
import { PaperDesk } from './PaperDesk';
import { createPortal } from 'react-dom';
import type { Stage } from './marks';
import { height, makeRenderer, scale, width } from './sheet';
import { ReviewTools, SketchReview, type Review, Subject } from './Observation';
import { defaultFit, reviewSteps } from './measure';

type Props = {
  id: string;
  title: string;
  stages: Stage[];
  initial: number;
  stepSeconds: number;
  startObserving: boolean;
  close: () => void;
};

const assignments: Record<string, [string, string]> = {
  line: ['01', '按同一方向画四根线。换手腕用力的位置，让第二根中段变粗，第三根在收笔处变细。'],
  pencil: ['02', '把灯换到右上方。先画球，再标出投影最远的一点，最后用两组排线分开亮面和暗面。'],
  still: ['03', '让梨往左挪半个梨宽。只画中轴线、椭圆和几处关键轮廓，检查两个形体的遮挡关系。'],
  bamboo: ['04', '把右边的一组竹叶改成向左生长。看叶子的长短和疏密，也看叶片之间留下的空白。'],
};

function StudySheet({ stages, title, id }: Pick<Props, 'stages' | 'title' | 'id'>) {
  const sheet = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const render = makeRenderer(stages, false);
    sheet.current!.querySelectorAll('canvas').forEach((canvas, i) => render(canvas.getContext('2d')!, i + 1));
  }, [stages]);
  return (
    <article className="exercise-print" ref={sheet}>
      <header>
        <small>绘画基础手册 ／ 习作 {assignments[id][0]}</small>
        <span>姓名 ____________ 日期 ____________</span>
      </header>
      <h2>{title}</h2>
      <div className="exercise-grid">
        {stages.map((s, i) => (
          <figure key={s.name}>
            <canvas width={width * scale} height={height * scale} role="img" aria-label={s.name} />
            <figcaption>
              <b>
                {i + 1} {s.name}
              </b>{' '}
              {s.guide}
            </figcaption>
          </figure>
        ))}
        {id === 'pencil' && (
          <div className="check-drawing">
            <b>退后两步，再看你的画</b>
            <p>□ 眯起眼睛，亮暗还能分成两组吗？</p>
            <p>□ 暗面里的反光有没有抢过亮面？</p>
            <p>□ 球底哪一处和桌面贴得最紧？</p>
          </div>
        )}
      </div>
      <footer>
        <b>换一种画法</b> {assignments[id][1]}
      </footer>
      <div className="print-space" />
    </article>
  );
}

const modes = ['并排看', '叠底稿', '独立画'] as const;

export function Practice({ id, title, stages, initial, stepSeconds, startObserving, close }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reference = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(initial);
  const [replaying, setReplaying] = useState(false);
  const [learn, setLearn] = useState(0);
  const [strength, setStrength] = useState(35);
  const [printing, setPrinting] = useState(false);
  const [observing, setObserving] = useState(startObserving);
  const [review, setReview] = useState<Review>({ view: '写生', fit: defaultFit, fitting: false });
  const pairedName = review.view === '写生' ? undefined : reviewSteps[review.view];
  const pairedStep = stages.findIndex((s) => s.name === pairedName);
  const switchLabel =
    pairedStep < 0
      ? observing
        ? '跟着画'
        : '自己试画'
      : observing
        ? '看第 ' + (pairedStep + 1) + ' 步'
        : '回到对照';
  const mode = observing ? 0 : learn;
  const render = useMemo(() => makeRenderer(stages), [stages]);

  useLayoutEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    return () => modal.close();
  }, []);
  useLayoutEffect(() => {
    if (observing) return;
    const ctx = reference.current!.getContext('2d')!;
    if (!replaying) {
      render(ctx, step + 1);
      return;
    }
    // Draw only on the reference layer so the student can work during a replay.
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const elapsed = Math.max(0, now - start) / (1000 * stepSeconds);
      if (elapsed >= 1) setReplaying(false);
      else {
        render(ctx, step + elapsed);
        frame = requestAnimationFrame(tick);
      }
    };
    tick(start);
    return () => cancelAnimationFrame(frame);
  }, [render, step, replaying, stepSeconds, observing]);
  useEffect(() => {
    if (!printing) return;
    dialog.current?.scrollTo(0, 0);
  }, [printing]);

  return createPortal(
    <dialog
      className="practice"
      ref={dialog}
      aria-label={(observing ? '写生 · ' : '跟画 · ') + title}
      onCancel={close}
    >
      <header className="practice-top">
        <h2>{id === 'still' ? '陶瓶与梨' : title}</h2>
        {!printing && id === 'still' && (
          <button
            onClick={() => {
              setReplaying(false);
              if (observing && pairedStep >= 0) {
                setStep(pairedStep);
                setLearn(0);
              } else if (observing && learn === 2) setLearn(0);
              setReview({ ...review, fitting: false });
              setObserving(!observing);
              dialog.current?.scrollTo(0, 0);
            }}
          >
            {switchLabel}
          </button>
        )}
        {printing ? (
          <>
            <button onClick={() => setPrinting(false)}>{observing ? '返回写生' : '返回跟画'}</button>
            <button className="practice-primary" onClick={() => window.print()}>
              <Printer />
              打印
            </button>
          </>
        ) : (
          <button
            onClick={() => {
              setReplaying(false);
              setPrinting(true);
            }}
          >
            <Printer />
            练习纸
          </button>
        )}
        <button aria-label={observing ? '关闭写生' : '关闭跟画'} onClick={close}>
          <X />
        </button>
      </header>
      {printing && <StudySheet id={id} stages={stages} title={title} />}
      <div className="practice-body" hidden={printing}>
        {observing ? (
          <ReviewTools review={review} update={setReview} />
        ) : (
          <div className="practice-step">
            <label>
              示范步骤
              <select
                value={step}
                onChange={(e) => {
                  setReplaying(false);
                  setStep(+e.target.value);
                }}
              >
                {stages.map((stage, i) => (
                  <option value={i} key={stage.name}>
                    {i + 1} · {stage.name}
                  </option>
                ))}
              </select>
            </label>
            {learn !== 2 && (
              <button
                className="practice-replay"
                aria-label={replaying ? '结束重演' : '重演本步'}
                onClick={() => setReplaying(!replaying)}
              >
                {replaying ? <Square /> : <Repeat1 />}
                <span>{replaying ? '结束重演' : '重演本步'}</span>
              </button>
            )}
            <div className="practice-segments">
              {modes.map((mode, i) => (
                <button
                  key={mode}
                  aria-pressed={learn === i}
                  onClick={() => {
                    if (i === 2) setReplaying(false);
                    setLearn(i);
                  }}
                >
                  {mode}
                </button>
              ))}
            </div>
            {learn === 1 && (
              <label>
                底稿浓度
                <input
                  type="range"
                  min="5"
                  max="90"
                  value={strength}
                  onChange={(e) => setStrength(+e.target.value)}
                />
              </label>
            )}
          </div>
        )}

        <PaperDesk
          id={id}
          title={title}
          width={width}
          height={height}
          initialTool={id === 'still' ? '红粉笔' : id === 'pencil' ? '铅笔' : '毛笔'}
          mode={mode}
          strength={strength}
          printing={printing}
          reference={
            observing ? (
              <Subject view={review.view} />
            ) : (
              <canvas
                ref={reference}
                width={width * scale}
                height={height * scale}
                role="img"
                aria-label={'示范 · ' + stages[step].name}
              />
            )
          }
          grouped={observing && review.view === '明暗'}
          overlay={observing && <SketchReview review={review} update={setReview} />}
          guide={!observing && stages[step].guide}
          note={
            observing
              ? '写生和跟画共用这张纸，保存图片只含你的笔迹。'
              : learn === 0
                ? '前一张是示范，在空白纸上落笔。'
                : learn === 1
                  ? '在淡稿上临写，切到独立画就能检查自己的线。'
                  : '现在只看自己的笔迹。'
          }
        />
      </div>
    </dialog>,
    document.body
  );
}
