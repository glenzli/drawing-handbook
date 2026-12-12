import { useState, type PointerEvent } from 'react';
import {
  COLOR_RELATIONSHIPS,
  hslToCssString,
  screenHue,
  wheelAngle,
  wheelHueName,
  type WheelMode,
} from '../lib/colorEngine';
import '../studies/color/color.css';

interface ColorWheelProps {
  size?: number;
  initialHue?: number;
  showRelationships?: boolean;
}

function pointAt(angle: number, radius: number) {
  const a = angle * Math.PI / 180;
  return { x: 150 + radius * Math.sin(a), y: 150 - radius * Math.cos(a) };
}

const steps = Array.from({ length: 12 }, (_, i) => i * 30);

export function ColorWheel({ size = 300, initialHue = 0, showRelationships = true }: ColorWheelProps) {
  const [angle, setAngle] = useState((Math.round(initialHue) % 360 + 360) % 360);
  const [mode, setMode] = useState<WheelMode>('ryb');
  const [saturation, setSaturation] = useState(70);
  const [lightness, setLightness] = useState(50);
  const [relation, setRelation] = useState(COLOR_RELATIONSHIPS[0]);
  const hues = showRelationships ? relation.getHues(angle) : [angle];
  const colorAt = (a: number) => hslToCssString(screenHue(a, mode), saturation, lightness);
  const stops = [...steps, 360].map(a => `${colorAt(a)} ${a}deg`).join(', ');
  const achromatic = !saturation || !lightness || lightness === 100;
  const nameAt = (a: number) => achromatic ? '无彩色' : wheelHueName(a, mode);

  function pick(event: PointerEvent<SVGSVGElement>) {
    const svg = event.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    const radius = Math.hypot(x, y);
    if (event.type === 'pointerdown') {
      if (event.button !== 0 || radius < 0.24 || radius > 0.5) return;
      svg.setPointerCapture(event.pointerId);
    }
    if (svg.hasPointerCapture(event.pointerId) && radius > 0.08) setAngle(wheelAngle(x, y));
  }

  return (
    <section className="study-plate pigment-study" data-study="wheel" aria-label="色轮与色彩关系">
      <div className="study-head">
        <span className="study-kicker">色彩研习 · 二</span>
        <h4>红色的对面是什么颜色？</h4>
        <p>先保留顶端的红色，切换两种色轮。再拖动圆环，或用滑杆选色。</p>
      </div>
      <div className="pigment-wheel-layout">
        <div className="pigment-wheel" style={{ maxWidth: size }}>
          <div className="pigment-ring" style={{ background: `conic-gradient(${stops})` }} />
          <svg viewBox="0 0 300 300" aria-hidden="true" onPointerDown={pick} onPointerMove={pick}>
            <circle cx="150" cy="150" r="83" fill="#faf7ef" />
            {steps.map(a => {
              const p = pointAt(a, 139);
              const q = pointAt(a, a % 120 === 0 ? 148 : 144);
              return <line key={a} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="#766a58" />;
            })}
            {showRelationships && (
              <polyline points={[...hues, ...(hues.length > 2 ? [angle] : [])].map(a => {
                const p = pointAt(a, 108);
                return `${p.x},${p.y}`;
              }).join(' ')} fill="none" stroke="#463b30" strokeWidth="1.4" strokeDasharray="4 4" />
            )}
            <circle cx="150" cy="150" r="38" fill="#faf7ef" />
            <text x="150" y="148" textAnchor="middle" fontSize="19" fill="#302e28">{nameAt(angle)}</text>
            <text x="150" y="170" textAnchor="middle" fontSize="15" fill="#6e5e4c">{angle}°</text>
            {hues.map((a, i) => {
              const p = pointAt(a, 108);
              const radius = i === 0 ? 12 : 8;
              return (
                <g key={a}>
                  <circle cx={p.x} cy={p.y} r={radius + 1} fill="#302e28" />
                  <circle cx={p.x} cy={p.y} r={radius - 1} fill={colorAt(a)} stroke="white" strokeWidth="3" />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="pigment-wheel-palette">
          <div role="group" aria-label="色轮体系" className="pigment-buttons">
            {(['ryb', 'hsl'] as const).map(m => (
              <button type="button" key={m} aria-pressed={mode === m} onClick={() => setMode(m)}>
                {m === 'ryb' ? '绘画 RYB' : '屏幕 HSL'}
              </button>
            ))}
          </div>
          <label className="pigment-range">
            色轮角度
            <input type="range" min="0" max="359" value={angle} aria-valuetext={`${angle} 度，${nameAt(angle)}`}
              onChange={e => setAngle(e.target.valueAsNumber)} />
            <span aria-hidden="true">{angle}°</span>
          </label>
          <label className="pigment-range">
            饱和度 S
            <input type="range" min="0" max="100" value={saturation} onChange={e => setSaturation(e.target.valueAsNumber)} />
            <span aria-hidden="true">{saturation}%</span>
          </label>
          <label className="pigment-range">
            明度 L
            <input type="range" min="0" max="100" value={lightness} onChange={e => setLightness(e.target.valueAsNumber)} />
            <span aria-hidden="true">{lightness}%</span>
          </label>
          <div className="pigment-samples" aria-live="polite">
            {hues.map(a => (
              <div key={a}><div style={{ background: colorAt(a) }} />{nameAt(a)} {a}°</div>
            ))}
          </div>
        </div>
      </div>
      {showRelationships && (
        <div className="study-controls">
          <div role="group" aria-label="配色关系" className="pigment-buttons">
            {COLOR_RELATIONSHIPS.map(r => (
              <button key={r.nameEn} type="button" aria-pressed={r === relation} onClick={() => setRelation(r)}>
                {r.name}
              </button>
            ))}
          </div>
          <p>{relation.description}</p>
        </div>
      )}
      <div className="study-note">
        {mode === 'ryb'
          ? '绘画色轮把红、黄、蓝等距排开，屏幕色为近似示意。'
          : '屏幕色轮把红、绿、蓝等距排开，角度对应 HSL 色相。'}
        切换时保留角度。两种色轮的 S 和 L 都是屏幕参数，L 相同的颜色看起来也可能一明一暗。
      </div>
    </section>
  );
}
