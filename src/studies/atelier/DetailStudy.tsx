import { useState, type PointerEvent } from 'react';
import { ZoomIn } from 'lucide-react';
import { ImageViewer } from '../../components/ImageViewer';
import { createPortal } from 'react-dom';
import './atelier.css';

// Points are measured on these specific reproductions, in percent of each axis.
// The width of a square selection is measured in percent of the image width.
const plates = {
  arnolfini: {
    src: 'images/studies/arnolfini.webp', ratio: 1280/1751, size: 19,
    title: '《阿尔诺芬尼夫妇像》里的第二个房间',
    stops: [
      ['凸面镜',50,30,'先找画中两人的背影，再看他们之间。镜里还映出了哪些站在画框外的人？'],
      ['双手',55,42,'看看手心向上和向下的两只手。哪几处短短的暗线就把手指分开了？'],
      ['窗边',12,53,'从窗边的橙子看向深色衣褶。遮掉那几点暖色，左侧的空间还有多深？'],
    ],
  },
  meninas: {
    src: 'images/studies/meninas.webp', ratio:1280/1473, size: 20,
    title: '《宫娥》深处的两个亮框',
    stops: [
      ['镜面',42,56,'看镜框里两个淡淡的身影。先估一下镜中的亮色，再移到旁边的门口核对。'],
      ['门口',58,60,'留意台阶上那个人的轮廓。背景一亮，人物朝哪边转身就看得更清楚了。'],
      ['前景',48,72,'小公主头发上的亮笔和门口的光，哪一处先吸引你？在纸上只标出这三块亮色。'],
    ],
  },
  composition: {
    src:'images/downloads/Vassily_Kandinsky__1913_-_Composition_7.jpg', ratio:1000/657, size:28,
    title: '《构成第七号》里的线与节奏',
    stops: [
      ['中央',41,53,'先挑出一根收拢的黑色弧线。用手沿着它走一遍，试试在哪里会放慢速度。'],
      ['左下',15,75,'记下连续短线的倾斜方向。换一支粗笔，画下同一组节奏。'],
      ['右侧',84,47,'从亮色区追到深色区。线和色块的边界在哪里相遇，又在哪里分开？'],
    ],
  },
  wave: {
    src:'images/downloads/Tsunami_by_hokusai_19th_century.jpg', ratio:3859/2594, size:22,
    title:'《神奈川冲浪里》的大小与远近',
    stops: [
      ['富士山',64,70,'先记下远处雪顶的三角形。把框移到前景的小浪上，找一处形状相似的浪头。'],
      ['浪尖',46,24,'看大弧线在浪尖怎样分成小弯钩。顺着一大一小两条曲线临摹。'],
      ['船身',62,82,'找到俯身的船夫，再退回全图。拿一个人作尺度，你估计巨浪有多高？'],
    ],
  },
  lilies: {
    src:'images/downloads/Claude_Monet_-_Water_Lilies_-_1906__Ryerson.jpg', ratio:2342/2250, size:18,
    title:'在《睡莲》里辨认笔触',
    stops:[
      ['花瓣',60.2,75.1,'数一数浅色短笔，注意并排的颜色。用两三笔试着交代同一朵花。'],
      ['浮叶',77,41,'把叶群里偏横的笔触与下方近乎竖直的笔触对照。哪里让你感觉到了水面？'],
      ['倒影',28,40,'在色彩接近的区域里找出笔触的方向。屏幕能显示色痕，判断颜料厚度还需要原作或侧光资料。'],
    ],
  },
} as const;

type Spot = { x: number; y: number; preset?: number };

export function DetailStudy({ work }: {work: keyof typeof plates}) {
  const { src, title, ratio, size, stops } = plates[work];
  const url = import.meta.env.BASE_URL + src;
  const [open,setOpen] = useState(false);
  const [spot,setSpot] = useState<Spot>({x:stops[0][1],y:stops[0][2],preset:0});
  const height = size * ratio;
  const center = (n:number, span:number) => Math.max(span/2, Math.min(100-span/2, n));
  const left = center(spot.x,size) - size/2;
  const top = center(spot.y,height) - height/2;
  function point(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX-rect.left)*100/rect.width;
    const y = (event.clientY-rect.top)*100/rect.height;
    setSpot({ x:center(x,size), y:center(y,height) });
  }

  return <figure className="study-plate atelier detail-study" data-study="">
    <header className="study-head">
      <span className="study-kicker">图版细读</span><h4>{title}</h4>
      <p>拖动左图的方框，或用方向键移动。右侧放大框内的同一处。</p>
    </header>
    <div className="detail-pair">
      <div className="detail-source" style={{aspectRatio:ratio}} tabIndex={0} role="group"
        aria-label="用方向键移动取景框" onKeyDown={e=>{
          const dx = Number(e.key==='ArrowRight')-Number(e.key==='ArrowLeft');
          const dy = Number(e.key==='ArrowDown')-Number(e.key==='ArrowUp');
          if (dx || dy) {
            e.preventDefault();
            setSpot({x:center(spot.x+dx*2,size),y:center(spot.y+dy*2*ratio,height)});
          }
        }}
        onPointerDown={e=>{ e.currentTarget.setPointerCapture(e.pointerId); point(e); }}
        onPointerMove={e=>{ if(e.currentTarget.hasPointerCapture(e.pointerId)) point(e); }}>
        <img src={url} alt={title} draggable={false} loading="lazy" />
        <span style={{left:left+'%',top:top+'%',width:size+'%',height:height+'%'}} />
      </div>
      <div className="detail-window">
        <img src={url} draggable={false} loading="lazy" alt={spot.preset===undefined ? '取景框内局部' : stops[spot.preset][0]+'局部'}
          style={{width:10000/size+'%',height:10000/height+'%',left:-100*left/size+'%',top:-100*top/height+'%'}} />
      </div>
    </div>
    <div className="study-controls">
      {stops.map(([name,x,y],i)=><button key={name} aria-pressed={i===spot.preset} onClick={()=>setSpot({x,y,preset:i})}>{name}</button>)}
      <button onClick={()=>setOpen(true)}><ZoomIn />看全图</button>
    </div>
    <figcaption className="study-note">{spot.preset===undefined
      ? '把方框停在一处你容易略过的地方。用三笔概括它，再对照全图看它起了什么作用。'
      : stops[spot.preset][3]}</figcaption>
    {open && createPortal(<ImageViewer src={url} alt={title} close={()=>setOpen(false)} />, document.body)}
  </figure>;
}
