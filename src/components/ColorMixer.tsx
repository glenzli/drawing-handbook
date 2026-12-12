import { useState } from 'react';
import { hslToCssString, mixColors } from '../lib/colorEngine';
import type { HSL } from '../types';
import '../studies/color/color.css';

const colors = [
  { name: '镉红', hsl: { h: 5, s: 85, l: 48 } },
  { name: '茜红', hsl: { h: 345, s: 75, l: 40 } },
  { name: '镉黄', hsl: { h: 48, s: 90, l: 55 } },
  { name: '柠檬黄', hsl: { h: 58, s: 88, l: 60 } },
  { name: '群青', hsl: { h: 230, s: 70, l: 40 } },
  { name: '酞青蓝', hsl: { h: 200, s: 80, l: 35 } },
  { name: '翠绿', hsl: { h: 155, s: 70, l: 38 } },
  { name: '土黄', hsl: { h: 40, s: 60, l: 45 } },
  { name: '赭石', hsl: { h: 22, s: 55, l: 35 } },
  { name: '象牙黑', hsl: { h: 220, s: 10, l: 15 } },
  { name: '钛白', hsl: { h: 40, s: 10, l: 95 } },
  { name: '紫罗兰', hsl: { h: 280, s: 65, l: 45 } },
];

function colorOf({ h, s, l }: HSL) {
  return hslToCssString(h, s, l);
}

export function ColorMixer() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);
  const [ratio, setRatio] = useState(50);
  const [size, setSize] = useState(12);
  const first = colors[a].hsl;
  const second = colors[b].hsl;
  const mixed = mixColors(first, second, ratio / 100);

  return (
    <section className="study-plate pigment-study" data-study="mix" aria-label="屏幕调色与并置">
      <div className="study-head">
        <span className="study-kicker">色彩研习 · 四</span>
        <h4>把两笔色并排画下，会看到什么？</h4>
        <p>先看左边的细条纹，缩小笔触，稍稍退后。再同右边按比例计算出的单色比较。</p>
      </div>
      <div className="pigment-mixture">
        <div className="pigment-choices">
          {[a, b].map((index, i) => (
            <label key={i}>
              <span style={{ background: colorOf(colors[index].hsl) }} />
              {i === 0 ? '甲' : '乙'}
              <select value={index} aria-label={i === 0 ? '甲色' : '乙色'}
                onChange={e => (i === 0 ? setA : setB)(Number(e.target.value))}>
                {colors.map((color, j) => <option key={color.name} value={j}>{color.name}</option>)}
              </select>
            </label>
          ))}
        </div>
        <div className="pigment-diptych" aria-hidden="true">
          <div style={{
            backgroundImage: `linear-gradient(90deg, ${colorOf(first)} ${100 - ratio}%, ${colorOf(second)} ${100 - ratio}%)`,
            backgroundSize: `${size}px 100%`,
          }} />
          <div style={{ background: colorOf(mixed) }} />
        </div>
        <div className="pigment-captions">
          <span>笔触并置</span><span>屏幕调色</span>
        </div>
        <div className="pigment-ramp" role="group" aria-label="屏幕调色比例">
          {Array.from({ length: 11 }, (_, i) => (
            <button type="button" key={i} aria-pressed={ratio === i * 10}
              aria-label={`乙色占 ${i * 10}%`} style={{ background: colorOf(mixColors(first, second, i / 10)) }}
              onClick={() => setRatio(i * 10)} />
          ))}
        </div>
        <label className="pigment-range">
          乙色比例
          <input type="range" value={ratio} min="0" max="100" onChange={e => setRatio(e.target.valueAsNumber)} />
          <span aria-hidden="true">{ratio}%</span>
        </label>
        <label className="pigment-range">
          一组笔触
          <input type="range" value={size} min="2" max="32" aria-valuetext={`${size} 像素`} onChange={e => setSize(e.target.valueAsNumber)} />
          <span aria-hidden="true">{size} px</span>
        </label>
        <p>左边按面积分配两色，右边将 sRGB 数值按比例平均。色名借用颜料名称，屏幕色样仅供比较，不能预测颜料调和的结果。</p>
      </div>
      <div className="study-note">
        <strong>纸上练习</strong> · 选同一对颜料，一格画细密的并排短线，一格把颜料调匀再涂。等干后从两步外比较哪格更亮、哪格更鲜。
      </div>
    </section>
  );
}
