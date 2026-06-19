import { useRef, useState, useCallback } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { ArtworkImage } from './ArtworkImage';

interface BeforeAfterProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
  height?: number;
}

export const BeforeAfter: React.FC<BeforeAfterProps> = ({
  beforeSrc,
  afterSrc,
  beforeLabel = 'Before',
  afterLabel = 'After',
  height = 400,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50); // 0-100
  const [isDragging, setIsDragging] = useState(false);

  const updatePosition = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(pct);
  }, []);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    setIsDragging(true);
    updatePosition(e.clientX);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, [updatePosition]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  }, [isDragging, updatePosition]);

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  return (
    <div
      ref={containerRef}
      className="before-after-container"
      style={{ height }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* After image (full background) */}
      <ArtworkImage
        src={afterSrc}
        alt={afterLabel}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />

      {/* Before image (clipped overlay) */}
      <div
        className="before-after-overlay"
        style={{ width: `${position}%` }}
      >
        <ArtworkImage
          src={beforeSrc}
          alt={beforeLabel}
          style={{
            width: containerRef.current ? containerRef.current.offsetWidth : '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Divider line */}
      <div
        className="before-after-divider"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
      />

      {/* Handle */}
      <div
        className="before-after-handle"
        style={{ left: `${position}%` }}
      >
        <MoveHorizontal />
      </div>

      {/* Labels */}
      <span className="before-after-label label-before">{beforeLabel}</span>
      <span className="before-after-label label-after">{afterLabel}</span>
    </div>
  );
};
