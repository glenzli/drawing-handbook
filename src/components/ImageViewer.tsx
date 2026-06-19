import React, { useRef, useState, useCallback } from 'react';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { ArtworkImage } from './ArtworkImage';

interface ImageViewerProps {
  src: string;
  alt?: string;
  maxHeight?: number;
}

export const ImageViewer: React.FC<ImageViewerProps> = ({
  src,
  alt = '',
  maxHeight = 500,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [translate, setTranslate] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleZoomIn = () => setScale(s => Math.min(5, s * 1.3));
  const handleZoomOut = () => setScale(s => Math.max(0.5, s / 1.3));
  const handleReset = () => {
    setScale(1);
    setTranslate({ x: 0, y: 0 });
  };

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setScale(s => Math.max(0.5, Math.min(5, s * delta)));
  }, []);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    if (scale <= 1) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - translate.x, y: e.clientY - translate.y });
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, [scale, translate]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging) return;
    setTranslate({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  }, [isDragging, dragStart]);

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  return (
    <div
      ref={containerRef}
      className="image-viewer"
      style={{ maxHeight, overflow: 'hidden' }}
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      <ArtworkImage
        src={src}
        alt={alt}
        style={{
          transform: `translate(${translate.x}px, ${translate.y}px) scale(${scale})`,
          transformOrigin: 'center center',
          maxHeight,
          width: '100%',
          objectFit: 'contain',
          transition: isDragging ? 'none' : 'transform 0.15s ease-out',
        }}
        draggable={false}
      />

      <div className="image-viewer-controls">
        <button className="viewer-btn" onClick={handleZoomIn} title="放大">
          <ZoomIn size={16} />
        </button>
        <button className="viewer-btn" onClick={handleZoomOut} title="缩小">
          <ZoomOut size={16} />
        </button>
        <button className="viewer-btn" onClick={handleReset} title="重置">
          <RotateCcw size={16} />
        </button>
      </div>
    </div>
  );
};
