import { useId, useState } from 'react';
import './atelier.css';

const ridges = [
  'M0 107 Q55 60 88 79 T158 59 T239 69 Q302 32 346 75 Q406 124 457 68 T548 71 Q601 32 653 73 T790 44 V152 H0Z',
  'M0 125 Q64 109 118 78 Q134 68 167 94 T264 119 Q296 121 366 97 T481 117 T574 105 Q649 64 711 78 L780 83 V155 H0Z',
  'M0 76 Q27 91 71 87 T145 113 Q187 122 204 139 L361 151 L0 156Z M760 97 Q663 110 633 126 L439 152 L760 155Z',
];

export function BalanceStudy() {
  const id = useId();
  const [x,setX] = useState(64);
  const [scale,setScale] = useState(100);
  const [show,setShow] = useState(false);
  const [red,setRed] = useState(true);
  return <figure className="study-plate atelier" data-study="">
    <header className="study-head"><span className="study-kicker">经营位置</span><h4>江面上，舟应放在哪里？</h4>
      <p>树与山保持不动。移船，调大小，再试着去掉帆上的朱色。每次只改一项。</p>
    </header>
    <svg viewBox="0 0 760 360" role="img" aria-label="淡墨远山、左岸松树与一叶可以移动的帆船">
      <defs>
        <linearGradient id={id} x2="0" y2="1"><stop stopColor="#f3ecda"/><stop offset=".5" stopColor="#fcf7ea"/><stop offset="1" stopColor="#e7e2d3"/></linearGradient>
        <filter id={id+'ink'} x="-10%" y="-15%" width="120%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="4" result="noise" seed="8" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <rect width="760" height="360" fill={'url(#'+id+')'}/>
      <g filter={'url(#'+id+'ink)'}>
        {ridges.map((d,i)=><path d={d} fill="#476460" opacity={.12+i*.12} key={i}/>)}
        <path d="M0 176 Q47 186 97 231 T232 262 L282 270 L0 274Z" fill="#43534c" opacity=".78"/>
        {[[10,221,1.18],[60,234,.94],[91,252,1.1],[123,254,.67],[149,263,.48],[170,264,.34],[189,265,.45]].map(([tx,ty,s])=>
          <g key={tx} transform={'translate('+tx+' '+ty+') scale('+s+')'} fill="#243833">
            <path d="M-3 0L-8 -99L2 0 M-5 -128L-33 -72L-9 -86L-46 -50L-11 -61L-47 -29L-5 -43L25 -32L9 -52L34 -46L0 -80L18 -70Z"/>
          </g>)}
      </g>
      {Array.from({length:66},(_,i)=><path key={i} d={'M'+(i*157%755)+' '+(155+i*31%190)+'h'+(16+i%8*7)} stroke="#73765e" opacity=".25" strokeWidth=".85"/>)}
      <g transform={'translate('+(x*6.55+53)+' 212) scale('+scale/100+')'} fill="#322f28">
        <path d="M-34 -6Q2 1 34 -7L23 1L-17 2Z M-2 -4L0 -66L1 -3Z"/>
        <path d="M-3 -62L-4 -12L-25 -8Q-27 -34 -3 -62" fill={red?'#af4e32':'#696c62'}/>
        <path d="M-28 6L36 5L-21 9L23 11L-8 13Z" opacity=".4" />
      </g>
      {show && <path stroke="#904425" strokeDasharray="6 4" strokeWidth="1" d="M253 0V360M507 0V360M0 120H760M0 240H760"/>}
    </svg>
    <div className="study-controls">
      <label>舟的位置<input type="range" value={x} onChange={e=>setX(+e.target.value)} /></label>
      <label>大小<input type="range" min="50" max="150" value={scale} onChange={e=>setScale(+e.target.value)} /></label>
      <button onClick={()=>setRed(!red)} aria-pressed={red}>朱帆</button>
      <button onClick={()=>setShow(!show)} aria-pressed={show}>三分线</button>
      <button onClick={()=>{setX(64);setScale(100);setRed(true);setShow(false);}}>复位</button>
    </div>
    <figcaption className="study-note">画两张掌心大小的构图稿。一张让舟靠近岸边，一张让它远行。看舟前的空白怎样改变了你对行程的想象。</figcaption>
  </figure>;
}
