import React, { useRef, useEffect, useState, useCallback } from 'react';

type PerspectiveType = 'one-point' | 'two-point' | 'three-point';

interface PerspectiveOverlayProps {
  imageSrc: string;
  imageAlt?: string;
  width?: number;
  height?: number;
}

interface Point {
  x: number;
  y: number;
}

const PERSPECTIVE_TYPES: { id: PerspectiveType; label: string; description: string }[] = [
  { id: 'one-point', label: '一点透视', description: '一个灭点在视平线上' },
  { id: 'two-point', label: '两点透视', description: '两个灭点在视平线上' },
  { id: 'three-point', label: '三点透视', description: '两个灭点在视平线上，一个在上方或下方' },
];

export const PerspectiveOverlay: React.FC<PerspectiveOverlayProps> = ({
  imageSrc,
  imageAlt: _imageAlt = '',
  width = 700,
  height = 450,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [type, setType] = useState<PerspectiveType>('one-point');
  const [horizonY, setHorizonY] = useState(50); // percentage
  const [showGrid, setShowGrid] = useState(true);
  const [imageLoaded, setImageLoaded] = useState(false);
  const imageRef = useRef<HTMLImageElement | null>(null);

  // Vanishing points (as percentage of canvas dimensions)
  const [vp1, setVp1] = useState<Point>({ x: 50, y: 50 });
  const [vp2, setVp2] = useState<Point>({ x: 85, y: 50 });
  const [vp3, setVp3] = useState<Point>({ x: 50, y: 10 });
  const [dragging, setDragging] = useState<'vp1' | 'vp2' | 'vp3' | 'horizon' | null>(null);

  // Load image
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      imageRef.current = img;
      setImageLoaded(true);
    };
    img.src = imageSrc;
  }, [imageSrc]);

  // Draw overlay
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    // Draw image background
    if (imageRef.current && imageLoaded) {
      ctx.globalAlpha = 0.6;
      ctx.drawImage(imageRef.current, 0, 0, w, h);
      ctx.globalAlpha = 1;
    } else {
      // Placeholder grid
      ctx.fillStyle = '#1a1a26';
      ctx.fillRect(0, 0, w, h);
    }

    const hY = (horizonY / 100) * h;
    const p1 = { x: (vp1.x / 100) * w, y: hY };
    const p2 = { x: (vp2.x / 100) * w, y: hY };
    const p3 = { x: (vp3.x / 100) * w, y: (vp3.y / 100) * h };

    // Draw horizon line
    ctx.beginPath();
    ctx.moveTo(0, hY);
    ctx.lineTo(w, hY);
    ctx.strokeStyle = 'rgba(126, 184, 201, 0.7)';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Label
    ctx.fillStyle = 'rgba(126, 184, 201, 0.9)';
    ctx.font = '11px Inter, sans-serif';
    ctx.fillText('视平线 (Horizon Line)', 8, hY - 6);

    // Draw perspective lines
    const lineColor = 'rgba(200, 169, 110, 0.5)';
    const vpColor = 'rgba(200, 169, 110, 0.9)';

    const drawVanishingLines = (vp: Point, count: number) => {
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;

      for (let i = 0; i < count; i++) {
        const t = i / (count - 1);

        // Lines radiating to edges of canvas
        // Top edge
        ctx.beginPath();
        ctx.moveTo(vp.x, vp.y);
        ctx.lineTo(t * w, 0);
        ctx.stroke();

        // Bottom edge
        ctx.beginPath();
        ctx.moveTo(vp.x, vp.y);
        ctx.lineTo(t * w, h);
        ctx.stroke();
      }
    };

    const drawVPDot = (p: Point, label: string) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
      ctx.fillStyle = vpColor;
      ctx.fill();
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = 'white';
      ctx.font = 'bold 11px Inter, sans-serif';
      ctx.fillText(label, p.x + 10, p.y - 8);
    };

    if (showGrid) {
      if (type === 'one-point') {
        drawVanishingLines(p1, 12);
        drawVPDot(p1, 'VP');
      } else if (type === 'two-point') {
        drawVanishingLines(p1, 8);
        drawVanishingLines(p2, 8);
        drawVPDot(p1, 'VP₁');
        drawVPDot(p2, 'VP₂');
      } else {
        drawVanishingLines(p1, 6);
        drawVanishingLines(p2, 6);

        // Third VP lines (vertical convergence)
        ctx.strokeStyle = 'rgba(168, 201, 126, 0.4)';
        for (let i = 0; i < 8; i++) {
          const t = i / 7;
          ctx.beginPath();
          ctx.moveTo(p3.x, p3.y);
          ctx.lineTo(t * w, h);
          ctx.stroke();
        }

        drawVPDot(p1, 'VP₁');
        drawVPDot(p2, 'VP₂');

        // VP3 dot
        ctx.beginPath();
        ctx.arc(p3.x, p3.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(168, 201, 126, 0.9)';
        ctx.fill();
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = 'white';
        ctx.fillText('VP₃', p3.x + 10, p3.y - 8);
      }
    }
  }, [type, horizonY, vp1, vp2, vp3, showGrid, imageLoaded]);

  useEffect(() => {
    draw();
  }, [draw]);

  // Handle pointer events for dragging VPs
  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * 100;
    const my = ((e.clientY - rect.top) / rect.height) * 100;

    const isNear = (p: Point, threshold = 3) =>
      Math.abs(p.x - mx) < threshold && Math.abs(p.y - my) < threshold;

    if (type === 'three-point' && isNear(vp3, 4)) {
      setDragging('vp3');
    } else if ((type === 'two-point' || type === 'three-point') && isNear({ x: vp2.x, y: horizonY }, 4)) {
      setDragging('vp2');
    } else if (isNear({ x: vp1.x, y: horizonY }, 4)) {
      setDragging('vp1');
    }

    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, [type, vp1, vp2, vp3, horizonY]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!dragging) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * 100;
    const my = ((e.clientY - rect.top) / rect.height) * 100;

    if (dragging === 'vp1') setVp1({ x: mx, y: my });
    else if (dragging === 'vp2') setVp2({ x: mx, y: my });
    else if (dragging === 'vp3') setVp3({ x: mx, y: my });
  }, [dragging]);

  const handlePointerUp = useCallback(() => {
    setDragging(null);
  }, []);

  return (
    <div className="interactive-widget">
      <div className="widget-title">
        <span className="widget-icon">📐</span>
        透视线叠加工具
      </div>
      <div className="widget-description">
        选择透视类型，拖拽灭点 (VP) 观察透视线变化。拖动滑块调整视平线高度。
      </div>

      {/* Perspective type selector */}
      <div className="perspective-controls">
        {PERSPECTIVE_TYPES.map(pt => (
          <button
            key={pt.id}
            className={`perspective-type-btn ${type === pt.id ? 'active' : ''}`}
            onClick={() => setType(pt.id)}
            title={pt.description}
          >
            {pt.label}
          </button>
        ))}
        <button
          className={`perspective-type-btn ${showGrid ? 'active' : ''}`}
          onClick={() => setShowGrid(!showGrid)}
        >
          {showGrid ? '隐藏辅助线' : '显示辅助线'}
        </button>
      </div>

      {/* Canvas */}
      <div className="canvas-container" style={{ maxWidth: width }}>
        <canvas
          ref={canvasRef}
          width={width}
          height={height}
          style={{ cursor: dragging ? 'grabbing' : 'grab' }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        />
      </div>

      {/* Horizon slider */}
      <div className="slider-control" style={{ marginTop: '12px' }}>
        <span className="slider-label">视平线</span>
        <input
          className="slider-input"
          type="range"
          min={10}
          max={90}
          value={horizonY}
          onChange={e => setHorizonY(Number(e.target.value))}
        />
        <span className="slider-value">{horizonY}%</span>
      </div>

      <div className="color-info-text" style={{ marginTop: '6px' }}>
        {PERSPECTIVE_TYPES.find(p => p.id === type)?.description}
        {dragging && ' · 拖拽中…'}
      </div>
    </div>
  );
};
