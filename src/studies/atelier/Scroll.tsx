import { useRef, useState } from 'react';
import './atelier.css';

const river = [
  [0,'郊野','看入口处留出的大片地面。用一根线追踪行旅的方向，猜一猜他们将走向哪里。'],
  [25,'汴河','先沿河岸走，再沿船队走。岸上与水上的节奏怎样相互衬托？'],
  [50,'虹桥','沿桥拱看过往的人群，再转向桥下的船。试着在纸上用两根弧线交代桥与河的走向。'],
  [84,'城门','顺着驼队找到城门。门楼的竖线在哪里打断了街道的走向？'],
  [100,'街市','把屋顶和棚檐归成几块深色，比较卷尾与卷首的疏密。'],
] as const;
const hills = [
  [0,'入卷','看山体轮廓如何起伏。用一条长线记下最先见到的山势。'],
  [24,'江岸','比较岸边浓墨与水面留白，哪里最疏？'],
  [48,'山林','把视线从坡脚移到山头，寻找笔墨由淡转浓的地方。'],
  [72,'题跋','从画面过渡到文字时，你会怎样改变展卷的速度？'],
  [100,'卷尾','观察题跋行距和印章的落点，再向右回看前一段。'],
] as const;

export function Scroll({ landscape = false }: { landscape?: boolean }) {
  const stations = landscape ? hills : river;
  const title = landscape ? '富春山居图 · 无用师卷' : '清明上河图';
  const [position, setPosition] = useState(0);
  const active = stations.reduce<number>((best, [spot], i) =>
    Math.abs(position - spot) < Math.abs(position - stations[best][0]) ? i : best, 0);
  const grab = useRef<{ x: number; at: number } | null>(null);
  const alt = landscape ? '黄公望，富春山居图无用师卷' : '张择端，清明上河图';
  const src = import.meta.env.BASE_URL + 'images/studies/' + (landscape ? 'fuchun' : 'qingming') + '.webp';
  return <figure className="study-plate atelier" data-study={landscape?'fuchun':''}>
    <header className="study-head"><span className="study-kicker">手卷细读</span>
      <h4>{title}</h4><p>卷首在右。把画面向右拖，让左边的下一段徐徐展开。也可以用下方的滑尺和段落按钮。</p>
    </header>
    <img className={'scroll-art' + (landscape ? ' long-hills' : '')} alt={alt} draggable={false} src={src} loading="lazy"
      style={{ objectPosition: (100-position)+'% center' }}
      onPointerDown={e => {
        e.currentTarget.setPointerCapture(e.pointerId);
        grab.current = { x:e.clientX, at:position };
      }}
      onPointerMove={e => {
        const grabAt = grab.current;
        if (!grabAt) return;
        const img = e.currentTarget;
        const overflow = img.clientHeight * img.naturalWidth / img.naturalHeight - img.clientWidth;
        if (overflow > 0) setPosition(Math.max(0,Math.min(100,grabAt.at + (e.clientX-grabAt.x)*100/overflow)));
      }}
      onLostPointerCapture={() => { grab.current = null; }} />
    <div className="study-controls">
      <span>卷尾</span><input dir="rtl" type="range" min="0" max="100" step="0.1" value={position} aria-label={title + '展卷位置'}
        onChange={e=>setPosition(Number(e.target.value))} /><span>卷首</span>
      <div className="steps" dir="rtl">
        {stations.map(([spot,name],i) => <button key={name} aria-pressed={active===i} onClick={()=>setPosition(spot)}>{name}</button>)}
      </div>
    </div>
    <figcaption className="study-note"><b>{stations[active][1]} </b>{stations[active][2]}
      {!landscape && <> <a href="https://www.dpm.org.cn/collection/paint/228226.html" target="_blank" rel="noreferrer">故宫藏品记录</a></>}
    </figcaption>
  </figure>;
}
