import { useState, type ImgHTMLAttributes } from 'react';
import { createPortal } from 'react-dom';
import { ZoomIn } from 'lucide-react';
import { ImageViewer } from './ImageViewer';

export function ArtworkImage({ src, alt = '', className, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const ratio = props.width && props.height ? Number(props.width) / Number(props.height) : undefined;
  const imageUrl = src?.startsWith('/') && !src.startsWith('//') ? import.meta.env.BASE_URL + src.slice(1) : src;
  if (!imageUrl) return null;
  if (failed) return <div className="unavailable-art">
    <span>图版暂未载入 · {alt}</span>
    <button onClick={()=>setFailed(false)}>重试</button>
  </div>;
  return <>
    <button className="art-preview" style={ratio ? {aspectRatio:ratio} : undefined}
      onClick={()=>setOpen(true)} aria-label={'放大查看 · ' + alt}>
      <img src={imageUrl} alt={alt} className={className} loading="lazy" decoding="async"
        onError={()=>setFailed(true)} {...props} />
      <ZoomIn width={19} height={19} />
    </button>
    {open && createPortal(<ImageViewer src={imageUrl} alt={alt} close={()=>setOpen(false)} />, document.body)}
  </>;
}
