import { useLayoutEffect, useRef, type KeyboardEvent, type PointerEvent, type RefObject } from 'react';
import { defaultFit, fitScale, movePin, rimTop, valueStudy, type Fit, type Pin } from './measure';
import { width, height } from './sheet';
import { observedSubject } from './subject';
import { motif } from './stillLife';
import './observation.css';

const prompts = {
  写生: '先在空白纸上标出瓶口、瓶底和梨的最高点，轻轻连出轮廓。画过一遍，再点「比例」核对。',
  比例: '左边的短横线标出瓶高的一半。梨身略高于半个瓶子，梨底比瓶底低。先调整梨的顶和底，再改两侧轮廓。',
  椭圆: '瓶口左右两端应当等高，瓶口和瓶底共用一条中轴。沿虚线想象被遮住的弧，只画实看得见的前沿。',
  明暗: '松笔后，两幅画都只留亮、灰、暗三档。若暗面只剩轮廓，试着把瓶身右侧的线排密。点「写生」看原稿。',
};
type View = keyof typeof prompts;
export type Review = { view: View; fit: Fit; fitting: boolean };
type Controls = { review: Review; update: (value: Review) => void };

export function ReviewTools({ review, update }: Controls) {
  const { view, fitting } = review;
  const measured = view === '比例' || view === '椭圆';
  return (
    <div className="review-tools">
      <div className="practice-segments">
        {(Object.keys(prompts) as View[]).map((name) => (
          <button
            key={name}
            aria-pressed={view === name}
            onClick={() => update({ ...review, view: name, fitting: false })}
          >
            {name}
          </button>
        ))}
        {measured && (
          <button
            className="fit-toggle"
            aria-pressed={fitting}
            onClick={() => update({ ...review, fitting: !fitting })}
          >
            {fitting ? '完成对齐' : '对齐辅助线'}
          </button>
        )}
        {fitting && <button onClick={() => update({ ...review, fit: defaultFit })}>复位</button>}
      </div>
      <p aria-live="polite">
        {fitting
          ? '拖动上点到自己画的瓶口中心，再上下拖动下点到瓶底最低处。也可以用方向键微调。'
          : prompts[view]}
      </p>
    </div>
  );
}

function Guides({ view, fit }: { view: View; fit: Fit }) {
  if (view === '写生' || view === '明暗') return null;
  const { center: x, tilt, fruitTop, fruitFoot, fruitAxis } = motif;
  const [mouthY, mouthR] = motif.mouth,
    [baseY, baseR] = motif.foot;
  const bottom = defaultFit.bottom,
    half = (rimTop + bottom) / 2;
  const [bellyY, bellyR] = motif.widest;
  const transform = `translate(${fit.x} ${fit.y}) scale(${fitScale(fit)}) translate(${-x} ${-mouthY})`;
  return (
    <svg className="measure-guides" viewBox={'0 0 ' + width + ' ' + height} aria-hidden="true">
      <g transform={transform}>
        <line x1={x} y1={rimTop - 18} x2={x} y2={bottom + 16} strokeDasharray="5 4" />
        {view === '比例' ? (
          <>
            <path d={`M${x} ${rimTop} H166 V${bottom} H${x} M154 ${half} H178`} />
            <path d={`M${x - bellyR} ${bellyY - 10} v20 m0 -10 h${2 * bellyR} m0 -10 v20`} />
            <g className="pear-size">
              <path d={`M${fruitAxis(fruitTop)} ${fruitTop} H578 V${fruitFoot} H${fruitAxis(fruitFoot)}`} />
              <line
                x1={fruitAxis(fruitTop)}
                y1={fruitTop}
                x2={fruitAxis(fruitFoot)}
                y2={fruitFoot}
                strokeDasharray="5 4"
              />
            </g>
          </>
        ) : (
          <>
            <ellipse cx={x} cy={mouthY} rx={mouthR} ry={mouthR * tilt} />
            <path
              d={`M${x - mouthR - 24} ${mouthY} H${x + mouthR + 24} M${x - baseR - 24} ${baseY} H${x + baseR + 24}`}
              strokeDasharray="6 4"
            />
            <ellipse cx={x} cy={baseY} rx={baseR} ry={baseR * tilt} strokeDasharray="5 5" />
            <path
              d={`M${x - baseR} ${baseY} A${baseR} ${baseR * tilt} 0 0 0 ${x + baseR * Math.cos(0.265 * Math.PI)} ${baseY + baseR * tilt * Math.sin(0.265 * Math.PI)}`}
            />
          </>
        )}
      </g>
    </svg>
  );
}

export function Subject({ view }: { view: View }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const grouped = view === '明暗';
  useLayoutEffect(() => {
    const target = canvas.current!;
    if (grouped) valueStudy(target, observedSubject());
    else target.getContext('2d')!.drawImage(observedSubject(), 0, 0);
  }, [grouped]);
  return (
    <>
      <canvas
        ref={canvas}
        width={grouped ? width / 2 : width}
        height={grouped ? height / 2 : height}
        aria-label="写生对象，左上方来光，右前方的梨遮住一部分陶瓶"
        role="img"
      />
      <Guides view={view} fit={defaultFit} />
      <span className="study-tag">写生对象</span>
    </>
  );
}

function FitPins({ review, update }: Controls) {
  const drag = useRef<{ id: number; start: Fit; x: number; y: number } | null>(null);
  const { fit } = review;
  function begin(e: PointerEvent<HTMLButtonElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, start: fit, x: e.clientX, y: e.clientY };
  }
  function slide(e: PointerEvent<HTMLButtonElement>, pin: Pin) {
    const start = drag.current;
    if (!start || start.id !== e.pointerId) return;
    const box = e.currentTarget.parentElement!.getBoundingClientRect();
    const dx = ((e.clientX - start.x) * width) / box.width,
      dy = ((e.clientY - start.y) * height) / box.height;
    update({ ...review, fit: movePin(start.start, pin, dx, dy) });
  }
  function nudge(e: KeyboardEvent<HTMLButtonElement>, pin: Pin) {
    const dx = Number(e.key === 'ArrowRight') - Number(e.key === 'ArrowLeft');
    const dy = Number(e.key === 'ArrowDown') - Number(e.key === 'ArrowUp');
    if (!dx && !dy) return;
    e.preventDefault();
    const step = e.shiftKey ? 10 : 1;
    update({ ...review, fit: movePin(fit, pin, dx * step, dy * step) });
  }
  return (
    <div className="fit-pins">
      {(['mouth', 'base'] as const).map((pin) => (
        <button
          key={pin}
          type="button"
          className={'fit-pin ' + pin}
          aria-label={pin === 'mouth' ? '移动瓶口中心，调整辅助线位置' : '上下移动瓶底，等比缩放辅助线'}
          style={{
            left: (fit.x / width) * 100 + '%',
            top: ((pin === 'mouth' ? fit.y : fit.bottom) / height) * 100 + '%',
          }}
          onPointerDown={begin}
          onPointerMove={(e) => slide(e, pin)}
          onLostPointerCapture={() => {
            drag.current = null;
          }}
          onKeyDown={(e) => nudge(e, pin)}
        />
      ))}
    </div>
  );
}

export function SketchReview({
  review,
  update,
  drawing,
}: Controls & { drawing: RefObject<HTMLCanvasElement | null> }) {
  const values = useRef<HTMLCanvasElement>(null);
  // Canvas updates occur in the parent layout effect. Wait until all strokes
  // (including undo or a restored draft) are painted before sampling the sheet.
  useLayoutEffect(() => {
    if (!values.current) return;
    const frame = requestAnimationFrame(() => {
      if (values.current && drawing.current) valueStudy(values.current, drawing.current);
    });
    return () => cancelAnimationFrame(frame);
  });
  return (
    <>
      {review.view === '明暗' && (
        <canvas
          ref={values}
          className="sketch-values"
          width={width / 2}
          height={height / 2}
          aria-label="习作的亮灰暗分组"
          role="img"
        />
      )}
      <Guides view={review.view} fit={review.fit} />
      {review.fitting && <FitPins review={review} update={update} />}
      <span className="study-tag">我的习作</span>
    </>
  );
}
