import { useState, type PointerEvent } from 'react';
import './color.css';

const papers = [
  { label: '明暗', left: '#313337', right: '#e8e5dc', paper: '#97958f', prompt: '哪一张小纸片看起来更亮？' },
  { label: '冷暖', left: '#b65431', right: '#356e85', paper: '#c8bca6', prompt: '哪一张小纸片看起来更暖？' },
  { label: '互补', left: '#3c765d', right: '#ab494d', paper: '#c4bead', prompt: '两张小纸片分别偏向什么颜色？' },
];

export function ContrastStudy() {
  const [pair, setPair] = useState(papers[0]);
  const [join, setJoin] = useState(0);
  const [covered, setCovered] = useState(false);
  const joined = join === 100;

  function movePapers(e: PointerEvent<HTMLDivElement>) {
    if (e.type === 'pointerdown') {
      if (e.button !== 0) return;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const { width, left } = e.currentTarget.getBoundingClientRect();
    // The centers start a quarter-width apart from the seam. Each chip is 16% wide.
    const distance = Math.abs((e.clientX - left) / width - 0.5);
    setJoin(Math.round(Math.max(0, Math.min(1, (0.25 - distance) / 0.17)) * 100));
  }

  return (
    <section className="study-plate pigment-study" aria-label="色彩同时对比">
      <div className="study-head">
        <span className="study-kicker">色彩研习 · 一</span>
        <h4>{pair.prompt}</h4>
        <p>先凭第一眼判断。把纸片向中缝拖动，再遮住底色，看原来的判断是否还成立。</p>
      </div>
      <div className="pigment-contrast" onPointerDown={movePapers} onPointerMove={movePapers}
        aria-hidden="true" style={{ background: covered ? '#797876' : `linear-gradient(90deg, ${pair.left} 50%, ${pair.right} 50%)` }}>
        {joined
          ? <span style={{ left: '34%', width: '32%', background: pair.paper }} />
          : (['left', 'right'] as const).map(edge => (
            <span key={edge} style={{ [edge]: `${17 + join * 0.17}%`, background: pair.paper }} />
          ))}
      </div>
      <div className="study-controls">
        <label className="pigment-range">
          纸片合拢
          <input type="range" min="0" max="100" value={join} onChange={e => setJoin(e.target.valueAsNumber)} />
          <span aria-hidden="true">{join}%</span>
        </label>
        <div className="pigment-buttons" role="group" aria-label="对比实验">
          {papers.map(p => (
            <button key={p.label} type="button" aria-pressed={pair === p}
              onClick={() => { setPair(p); setJoin(0); setCovered(false); }}>
              {p.label}
            </button>
          ))}
        </div>
        <div className="pigment-buttons">
          <button type="button" onClick={() => setJoin(joined ? 0 : 100)}>{joined ? '分开纸片' : '合拢纸片'}</button>
          <button type="button" onClick={() => setCovered(!covered)}>{covered ? '还原底色' : '遮住底色'}</button>
        </div>
        <p aria-live="polite">
          {covered || joined
            ? `两张纸片取自同一张纸，色值都是 ${pair.paper.toUpperCase()}。周围颜色会影响我们对一块颜色的判断，这叫同时对比。`
            : '试一试明暗、冷暖、互补三组底色。每次只比较中间的小纸片。'}
        </p>
      </div>
      <div className="study-note">
        <strong>纸上练习</strong> · 从同一张灰纸上剪下两个小方块，分别放在黑纸和白纸上。交换它们的位置，看看变化跟着谁走。
      </div>
    </section>
  );
}
