import { useId, useState } from 'react';
import { ArtworkImage } from '../../components/ArtworkImage';
import './atelier.css';

export function PointStudy() {
  const id = useId();
  const [distance, setDistance] = useState(38);
  const step = 3.2 + (100-distance)**2 * .003;
  return <figure className="study-plate atelier" data-study="">
    <header className="study-head">
      <span className="study-kicker">修拉 · 远看与近看</span>
      <h4>《大碗岛的星期天下午》</h4>
      <p>先看树荫里的草地，再点开图版看细节。下方取两组冷暖色点，试着把它们看成一片绿。</p>
    </header>
    <ArtworkImage src="/images/downloads/1280px-A_Sunday_on_La_Grande_Jatte__Georges_Seurat__1884.jpg" alt="修拉，大碗岛的星期天下午，1884 至 1886 年，芝加哥艺术博物馆" />
    <svg viewBox="0 0 760 120" role="img" aria-label="两组配色并置的圆点随模拟观看距离增加而缩小">
      <defs>{[['#4f887e','#e6c461'],['#495d7d','#acbc70']].map(([a,b],n)=>
        <pattern id={id+n} key={a} width={step} height={step} patternUnits="userSpaceOnUse">
          <rect width={step} height={step} fill={a}/>
          <circle cx={step/2} cy={step/2} r={step*.39} fill={b} />
        </pattern>)}</defs>
      <rect width="380" height="120" fill={'url(#'+id+'0)'}/>
      <rect x="380" width="380" height="120" fill={'url(#'+id+'1)'}/>
    </svg>
    <div className="study-controls">
      <label>近看<input type="range" value={distance} aria-label="模拟观看距离" onChange={e=>setDistance(+e.target.value)}/>远看</label>
      <button onClick={()=>setDistance(38)}>复位</button>
    </div>
    <figcaption className="study-note">这是独立的并色示意。色点本身没有变色。用两支彩铅在纸上点一小片色点，退后几步，再与混合后平涂的色样相比。 <a href="#color-theory/mix">回看色彩混合</a></figcaption>
  </figure>;
}
