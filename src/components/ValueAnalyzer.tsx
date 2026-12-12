import { useEffect, useMemo, useRef, useState } from 'react';
import { rgbToLuminance } from '../lib/colorEngine';
import { BeforeAfter } from './BeforeAfter';
import '../studies/atelier/atelier.css';

const painting = import.meta.env.BASE_URL + 'images/downloads/1280px-The_Night_Watch_-_HD.jpg';
const modes = [[0,'原作'],[256,'灰度'],[2,'二值'],[3,'三值'],[5,'五值']] as const;

export function ValueAnalyzer() {
  const [levels, setLevels] = useState(3);
  const [boundary, setBoundary] = useState(95);
  const [compare, setCompare] = useState(true);
  const [values, setValues] = useState<{ data: Uint8Array; width: number; height: number }>();
  const [failed, setFailed] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      const work = document.createElement('canvas');
      const width = work.width = Math.min(img.naturalWidth, 1080);
      const height = work.height = Math.round(width * img.naturalHeight/img.naturalWidth);
      const ctx = work.getContext('2d');
      if (!ctx) { setFailed(true); return; }
      ctx.drawImage(img,0,0,width,height);
      const source = ctx.getImageData(0,0,width,height).data;
      const data = new Uint8Array(width*height);
      for (let i = 0; i < data.length; i++) data[i] = rgbToLuminance(source[4*i],source[4*i+1],source[4*i+2]);
      setValues({data,width,height});
    };
    img.onerror = () => setFailed(true);
    img.src = painting;
    return () => { img.onload = img.onerror = null; };
  }, []);

  const hist = useMemo(() => {
    const bins = new Array<number>(64).fill(0);
    if (values) for (const v of values.data) bins[v >> 2]++;
    return bins.map(n => n / Math.max(1, ...bins));
  }, [values]);

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx || !values || !levels) return;
    const { data, width, height } = values;
    const out = ctx.createImageData(width,height);
    const step = 255/(levels-1);
    for (let i = 0; i < data.length; i++) {
      const v = data[i];
      const tone = levels === 2 ? (v < boundary ? 0 : 255) : Math.round(v/step)*step;
      out.data[4*i] = out.data[4*i+1] = out.data[4*i+2] = tone;
      out.data[4*i+3] = 255;
    }
    ctx.putImageData(out,0,0);
  }, [values,levels,boundary,compare]);

  const original = <img alt="伦勃朗《夜巡》" src={painting} />;
  const study = <canvas ref={canvas} width={values?.width} height={values?.height} role="img"
    aria-label={'夜巡 · ' + modes.find(([n])=>n===levels)?.[1]} />;
  return <figure className="study-plate atelier value-study" data-study="">
    <header className="study-head"><span className="study-kicker">明度归纳</span><h4>《夜巡》里，哪几处光把人群连在一起？</h4>
      <p>先选原作，在纸上圈出三块亮色。再切回三值，左右拖动分界线，检验自己的判断。</p>
    </header>
    <div className="value-picture">
      {!levels || !values ? original : compare ? <BeforeAfter original={original}>{study}</BeforeAfter> : study}
    </div>
    {!failed && <div className="study-controls">
      {modes.map(([n,name])=><button key={n} aria-pressed={levels===n} onClick={()=>setLevels(n)}>{name}</button>)}
      {levels > 0 && <label><input type="checkbox" checked={compare} onChange={e=>setCompare(e.target.checked)} /> 左右对照</label>}
      {levels === 2 && <label>黑白分界 <input type="range" min="20" max="225" value={boundary} onChange={e=>setBoundary(+e.target.value)} />{boundary}</label>}
      <details><summary>原作的明度分布</summary>
        <div className="value-bars" role="img" aria-label="由左至右从暗到亮，柱高表示画面中各明度所占的相对面积">
          {hist.map((n,i)=><i key={i} style={{height:n*100+'%'}} />)}
        </div>
        左暗右亮。柱越高，画面中相应的灰度所占面积越大。
      </details>
    </div>}
    <figcaption className="study-note">留意中央人物的黄衣与左侧女孩之间的暗部。屏幕灰度只帮我们比较大块关系，分界仍需自己取舍。 <a href="#light-and-shadow/study">回看光照示范</a></figcaption>
  </figure>;
}
