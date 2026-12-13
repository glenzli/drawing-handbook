import { useState } from 'react';
import { DrawFirst } from '../studies/atelier/DrawFirst';
import '../studies/atelier/atelier.css';

const modes = [
  ['原作','先在纸上记下眼睛、双手与肩线的位置。'],
  ['三分法','眼睛在上三分线的哪一侧？比较眼睛到画框上沿和下沿的距离。'],
  ['黄金分割','对照三分法。两套网格只有少许偏移，别急于推断画家使用了哪一种。'],
  ['黄金螺旋','螺旋每旋转四分之一圈，半径缩小到原来的约 0.618 倍。试着镜像，比较两种走向。'],
  ['对角线','顺着手臂的斜线走，再看看画框自身的两条对角线。'],
  ['三角形','试着从头部沿两肩向下，找出画面中形似三角的轮廓。'],
  ['动态对称','实线是对角线，虚线是从各顶点向另一条对角线作的垂线。观察交点的分布。'],
];
const phi = (1+Math.sqrt(5))/2;
const height = 1908 / 1280 * 100;
const spiral = Array.from({length:361},(_,i)=>{
  const angle = Math.PI*i/40;
  const radius = 63 * phi**(-i/20);
  return [50 + Math.sin(angle)*radius, 62 + Math.cos(angle)*radius].join(',');
}).join(' ');

export function CompositionOverlay() {
  const [mode,setMode] = useState(0);
  const [mirror,setMirror] = useState(false);
  const [alpha,setAlpha] = useState(90);
  const split = mode === 1 ? 1/3 : 1/(phi+1);
  const t = 100**2 / (100**2 + height**2);
  const portrait=<img src={import.meta.env.BASE_URL + 'images/studies/mona.webp'} alt="达·芬奇《蒙娜丽莎》" loading="lazy" />;
  return <figure className="study-plate atelier" data-study="">
    <header className="study-head"><span className="study-kicker">构图观察</span><h4>《蒙娜丽莎》的画面骨架</h4>
      <p>先看两眼和双手离画框各有多远。只画几根线，能看出人物怎样坐着吗？</p>
      <DrawFirst title="肖像在画框里的位置" id="portrait" width={640} height={954} subject={portrait}
        task="用两个短点记下眼睛的位置，圈出两只手。顺着头顶、双肩和手臂，勾一个能容下人物的大形。"
        checks={[
          {label:'眼与手',hint:'两个小圈标出眼睛，大圈粗略框住双手。比较它们到画框左右两边的距离。哪一处比你以为的更偏左？',
            guide:<svg className="trial-rule" viewBox="0 0 640 954" aria-hidden>
              <circle cx="255" cy="223" r="19"/><circle cx="324" cy="220" r="19"/>
              <ellipse cx="260" cy="795" rx="122" ry="83" vectorEffect="non-scaling-stroke"/>
            </svg>},
          {label:'三分线',hint:'上面那条横线经过下巴附近。若把眼睛移到这条线上，头顶的空白会怎样变化？',
            guide:<svg className="trial-rule" viewBox="0 0 640 954" aria-hidden><path d="M213.33 0V954 M426.67 0V954 M0 318H640 M0 636H640"/></svg>},
          {label:'大形',hint:'从头顶向两边展开，手臂收住下部。三角形只是读画的一种办法，实际轮廓在哪几处伸出斜边？',
           guide:<svg className="trial-rule" viewBox={'0 0 100 '+height} aria-hidden><path d="M51 11L7 136H94Z"/></svg>}
        ]}/>
    </header>
    <div className="painting-grid">
      {portrait}
      <svg viewBox={'0 0 100 ' + height} fill="none" stroke="#ffefb9" strokeWidth=".45" opacity={alpha/100} aria-hidden="true">
        {[split,1-split].map(k => (mode === 1 || mode === 2) && <g key={k}>
          <path d={'M'+100*k+' 0V'+height+' M0 '+height*k+'H100'} />
          {[split,1-split].map(j=><circle key={j} cx={100*k} cy={height*j} r="1.2" fill="#bd4f30" />)}
        </g>)}
        {mode===3 && <polyline transform={mirror ? 'translate(100 0) scale(-1 1)' : undefined} points={spiral} />}
        {(mode===4 || mode===6) && <path d={'M0 0L100 '+height+'M100 0L0 '+height}/>}
        {mode===5 && <polygon points="51,11 7,136 94,136" />}
        {mode===6 && [0,100].flatMap(x=>[0,height].map(y=>
          <line key={x+'-'+y} x1={x} y1={y} x2={x+(100-2*x)*(1-t)} y2={y+(height-2*y)*t} strokeDasharray="2 1" />))}
      </svg>
    </div>
    <div className="study-controls">
      <div className="steps">{modes.map(([label],i)=><button key={i} aria-pressed={mode===i} onClick={()=>setMode(i)}>{label}</button>)}</div>
      {mode===3 && <button aria-pressed={mirror} onClick={()=>setMirror(!mirror)}>镜像</button>}
      {mode!==0 && <label>辅助线浓度<input type="range" min="0" max="100" value={alpha} onChange={e=>setAlpha(+e.target.value)}/>{alpha}%</label>}
    </div>
    <figcaption className="study-note">{modes[mode][1]}</figcaption>
  </figure>;
}
