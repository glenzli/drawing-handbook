import { useState } from 'react';
import './atelier.css';

const profile = 'M161 0 Q163 15 187 21 C205 25 214 32 220 55 Q224 72 216 80 '
  + 'Q208 89 231 111 L256 137 Q263 149 245 152 L235 155 Q229 158 240 168 '
  + 'Q247 174 238 178 L230 181 Q248 188 241 194 L232 200 Q226 205 236 220 '
  + 'C252 243 225 244 213 249 C166 266 166 286 138 300 Q123 306 122 324';
const views = [
  ['黑白', '先说出第一眼看见的形状。试着把注意力移到另一块颜色上，看看形象会怎样变化。'],
  ['看花瓶', '沿着白色器皿看下来，找到最窄的一处。把它和瓶口的宽度作比较。'],
  ['看侧脸', '沿额头一直看到下巴。鼻尖对应刚才瓶子的哪一处？'],
];

export function FigureGround() {
  const [view, setView] = useState(0);
  const [trace, setTrace] = useState(false);
  return <figure className="study-plate atelier" data-study="vase" aria-label="鲁宾之壶的图底转换">
    <svg viewBox="0 0 620 324" role="img" aria-label="白色花瓶与两张相向的侧脸共用轮廓">
      <rect width="620" height="324" fill={view===2 ? '#c7d4ce':'#fffdf8'} />
      {[false,true].map(mirror => <g key={String(mirror)} transform={mirror ? 'translate(620 0) scale(-1 1)' : undefined}>
        <path d={profile + 'H0V0Z'} fill={view===1 ? '#728a82' : '#232428'} />
        {view===2 && <path d="M160 86 Q178 73 202 88 Q183 96 160 86" fill="#fffdf8" />}
        {trace && <path d={profile} fill="none" stroke="#df6d43" strokeWidth="3" />}
      </g>)}
      {view===1 && <ellipse cx="310" cy="16" rx="125" ry="9" stroke="#728a82" fill="none" strokeWidth="2" />}
    </svg>
    <div className="study-controls">
      {views.map(([name],i) => <button key={name} aria-pressed={i===view} onClick={() => setView(i)}>{name}</button>)}
      <label><input type="checkbox" checked={trace} onChange={e=>setTrace(e.target.checked)} />共用轮廓</label>
    </div>
    <figcaption className="study-note">{views[view][1]} 打开轮廓线，在纸上只画左边这一条。</figcaption>
  </figure>;
}
