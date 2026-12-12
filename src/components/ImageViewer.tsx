import { useEffect, useRef, useState } from 'react';
import { Minus, Plus, RotateCcw, X } from 'lucide-react';

export function ImageViewer({ src, alt, close }: { src: string; alt: string; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState([0,0]);
  const start = useRef<number[]>([]);

  useEffect(() => {
    const current = dialog.current!;
    current.showModal();
    const center = () => setOffset([0,0]);
    window.addEventListener('resize', center);
    return () => { current.close(); window.removeEventListener('resize', center); };
  }, []);

  function pan(x: number, y: number, z = zoom) {
    const img = image.current;
    if (!img?.naturalWidth) return;
    const fit = Math.min(img.clientWidth / img.naturalWidth, img.clientHeight / img.naturalHeight);
    function bound(distance: number, overflow: number) {
      const limit = Math.max(0,overflow / 2);
      return Math.max(-limit,Math.min(limit,distance));
    }
    setOffset([bound(x, img.naturalWidth * fit * z - img.clientWidth),
      bound(y, img.naturalHeight * fit * z - img.clientHeight)]);
  }

  function scale(z: number) {
    const next = Math.min(5,Math.max(1,z));
    pan(offset[0]*next/zoom, offset[1]*next/zoom, next);
    setZoom(next);
  }

  return <dialog className="art-zoom" ref={dialog} aria-label={alt} onCancel={close}
    onKeyDown={e=>{
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === '+' || e.key === '=') scale(zoom+.5);
      if (e.key === '-') scale(zoom-.5);
      if (e.key === '0') scale(1);
      if (e.key === 'ArrowLeft') pan(offset[0]+60,offset[1]);
      if (e.key === 'ArrowRight') pan(offset[0]-60,offset[1]);
      if (e.key === 'ArrowUp') pan(offset[0],offset[1]+60);
      if (e.key === 'ArrowDown') pan(offset[0],offset[1]-60);
    }}>
    <div className="zoom-toolbar">
      <span>{alt}</span>
      <button onClick={()=>scale(zoom-.5)} aria-label="缩小" disabled={zoom===1}><Minus /></button>
      {zoom*100}%
      <button onClick={()=>scale(zoom+.5)} aria-label="放大" disabled={zoom===5}><Plus /></button>
      <button onClick={()=>scale(1)} aria-label="复位"><RotateCcw /></button>
      <button onClick={close} aria-label="关闭大图"><X /></button>
    </div>
    <div className="zoom-field" style={{cursor:zoom===1?'zoom-in':'grab'}}
      onDoubleClick={()=>scale(zoom===1?2:1)}
      onPointerDown={e=>{
        start.current=[e.clientX-offset[0],e.clientY-offset[1]];
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={e=>{
        if (zoom>1 && e.currentTarget.hasPointerCapture(e.pointerId)) {
          pan(e.clientX-start.current[0],e.clientY-start.current[1]);
        }
      }}>
      <img ref={image} src={src} alt={alt} draggable={false} style={{transform:'translate('+offset[0]+'px,'+offset[1]+'px) scale('+zoom+')'}} />
    </div>
  </dialog>;
}
