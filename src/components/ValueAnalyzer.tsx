import { useEffect, useMemo, useRef, useState } from 'react';
import { rgbToLuminance } from '../lib/colorEngine';
import { BeforeAfter } from './BeforeAfter';
import { DrawFirst } from '../studies/atelier/DrawFirst';
import '../studies/atelier/atelier.css';

const painting = import.meta.env.BASE_URL + 'images/downloads/1280px-The_Night_Watch_-_HD.jpg';
const modes = [[0,'原作'],[256,'灰度'],[2,'二值'],[3,'三值'],[5,'五值']] as const;

type Values = { data: Uint8Array; width: number; height: number };

function Highlights({values,cut}:{values:Values;cut:number}) {
  const canvas=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const ctx=canvas.current!.getContext('2d')!;
    const layer=ctx.createImageData(values.width,values.height);
    // Skip the gilt rim of this reproduction when comparing the figures.
    const {width,height} = values;
    const margin = Math.round(width * .035);
    for(let y=margin;y<height-margin;y++) {
      for(let x=margin;x<width-margin;x++) {
        const i=y*width+x;
        if(values.data[i]>=cut) layer.data.set([219,142,28,215],4*i);
      }
    }
    ctx.putImageData(layer,0,0);
  },[values,cut]);
  return <canvas ref={canvas} width={values.width} height={values.height} aria-hidden/>;
}

export function ValueAnalyzer() {
  const [levels, setLevels] = useState(0);
  const [boundary, setBoundary] = useState(95);
  const [compare, setCompare] = useState(true);
  const [values, setValues] = useState<Values>();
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
      <p>眯起眼看。先圈出几处最亮的地方，再切换到三值图，看看哪些小亮点并进了同一块灰。</p>
      {values&&<DrawFirst id="night" title="《夜巡》的几处亮光" width={800} height={670} subject={original}
        task="先画三个小圈，记下最先抓住目光的亮处。把它们之间的暗部涂一涂，看看哪两处靠得近。"
        checks={[
          {label:'最亮处',hint:'金色标出画框内灰度达到 135 的地方。看看黄衣的褶子、女孩的衣裙和零星的反光，哪些落在圈外？',
            guide:<Highlights values={values} cut={135}/>},
          {label:'连成片',hint:'把界限降到 95，半明的衣纹和脸也显出来了。看看人群中间还有哪条暗缝把亮部隔开。',
            guide:<Highlights values={values} cut={95}/>}
        ]}/>}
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
