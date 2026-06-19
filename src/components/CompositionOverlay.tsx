import React, { useRef, useEffect, useState, useCallback } from 'react';

type OverlayType = 'rule-of-thirds' | 'golden-ratio' | 'golden-spiral' | 'diagonal' | 'triangle' | 'dynamic-symmetry';

interface CompositionOverlayProps {
  imageSrc: string;
  width?: number;
  height?: number;
}

const OVERLAY_TYPES: { id: OverlayType; label: string; description: string }[] = [
  { id: 'rule-of-thirds', label: '三分法', description: '将画面等分为 3×3 九宫格，交叉点为视觉焦点' },
  { id: 'golden-ratio', label: '黄金分割', description: '以 1:1.618 比例分割画面，更自然的视觉平衡' },
  { id: 'golden-spiral', label: '黄金螺旋', description: '基于斐波那契数列的螺旋曲线，引导视觉动线' },
  { id: 'diagonal', label: '对角线', description: '利用对角线创造动感和纵深' },
  { id: 'triangle', label: '三角形', description: '稳定的三角形构图框架' },
  { id: 'dynamic-symmetry', label: '动态对称', description: '基于 √2 矩形的对角线网格系统' },
];

const PHI = 1.618033988749895;

export const CompositionOverlay: React.FC<CompositionOverlayProps> = ({
  imageSrc,
  width = 700,
  height = 470,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [overlayType, setOverlayType] = useState<OverlayType>('rule-of-thirds');
  const [imageLoaded, setImageLoaded] = useState(false);
  const [opacity, setOpacity] = useState(70);
  const [mirror, setMirror] = useState(false);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      imageRef.current = img;
      setImageLoaded(true);
    };
    img.src = imageSrc;
  }, [imageSrc]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    // Draw image
    if (imageRef.current && imageLoaded) {
      ctx.globalAlpha = 0.55;
      ctx.drawImage(imageRef.current, 0, 0, w, h);
      ctx.globalAlpha = 1;
    } else {
      ctx.fillStyle = '#1a1a26';
      ctx.fillRect(0, 0, w, h);
    }

    const lineAlpha = opacity / 100;
    const lineColor = `rgba(200, 169, 110, ${lineAlpha})`;
    const accentColor = `rgba(126, 184, 201, ${lineAlpha})`;

    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 1.5;

    const drawLine = (x1: number, y1: number, x2: number, y2: number, color?: string) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = color || lineColor;
      ctx.stroke();
    };

    const drawDot = (x: number, y: number, r: number = 4) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = accentColor;
      ctx.fill();
    };

    if (overlayType === 'rule-of-thirds') {
      const x1 = w / 3, x2 = (2 * w) / 3;
      const y1 = h / 3, y2 = (2 * h) / 3;
      drawLine(x1, 0, x1, h);
      drawLine(x2, 0, x2, h);
      drawLine(0, y1, w, y1);
      drawLine(0, y2, w, y2);
      // Power points
      [x1, x2].forEach(x => [y1, y2].forEach(y => drawDot(x, y, 5)));
    }

    else if (overlayType === 'golden-ratio') {
      const gx1 = w / PHI, gx2 = w - w / PHI;
      const gy1 = h / PHI, gy2 = h - h / PHI;
      drawLine(gx1, 0, gx1, h);
      drawLine(gx2, 0, gx2, h);
      drawLine(0, gy1, w, gy1);
      drawLine(0, gy2, w, gy2);
      [gx1, gx2].forEach(x => [gy1, gy2].forEach(y => drawDot(x, y, 5)));
    }

    else if (overlayType === 'golden-spiral') {
      // Draw Fibonacci spiral approximation
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 2;

      let sx = mirror ? w : 0;
      let sy = 0;
      let sw = w;
      let sh = h;
      const dir = mirror ? -1 : 1;

      for (let i = 0; i < 8; i++) {
        ctx.beginPath();
        const quadrant = i % 4;

        if (quadrant === 0) {
          const nw = sw / PHI;
          ctx.arc(sx + nw * dir, sy + sh, Math.min(sh, Math.abs(sw - nw)), -Math.PI / 2, 0);
          // Draw rectangle divider
          ctx.stroke();
          drawLine(sx + nw * dir, sy, sx + nw * dir, sy + sh, lineColor);
          sx = sx + nw * dir;
          sw = sw - nw;
        } else if (quadrant === 1) {
          const nh = sh / PHI;
          ctx.arc(sx + sw * dir, sy + nh, Math.min(Math.abs(sw), sh - nh), Math.PI, Math.PI / 2, true);
          ctx.stroke();
          drawLine(sx, sy + nh, sx + sw * dir, sy + nh, lineColor);
          sh = nh;
        } else if (quadrant === 2) {
          const nw = sw / PHI;
          ctx.arc(sx + (sw - nw) * dir, sy, Math.min(sh, Math.abs(nw)), Math.PI / 2, Math.PI);
          ctx.stroke();
          drawLine(sx + (sw - nw) * dir, sy, sx + (sw - nw) * dir, sy + sh, lineColor);
          sw = sw - nw;
        } else {
          const nh = sh / PHI;
          ctx.arc(sx, sy + (sh - nh), Math.min(Math.abs(sw), nh), 0, -Math.PI / 2, true);
          ctx.stroke();
          drawLine(sx, sy + (sh - nh), sx + sw * dir, sy + (sh - nh), lineColor);
          sy = sy + (sh - nh);
          sh = nh;
        }
      }
      ctx.lineWidth = 1.5;
    }

    else if (overlayType === 'diagonal') {
      drawLine(0, 0, w, h);
      drawLine(w, 0, 0, h);
      // Reciprocal diagonals
      ctx.setLineDash([6, 4]);
      drawLine(0, 0, w / 2, h, accentColor);
      drawLine(w, 0, w / 2, h, accentColor);
      drawLine(0, h, w / 2, 0, accentColor);
      drawLine(w, h, w / 2, 0, accentColor);
      ctx.setLineDash([]);
    }

    else if (overlayType === 'triangle') {
      // Central triangle
      drawLine(w / 2, h * 0.1, w * 0.15, h * 0.85);
      drawLine(w / 2, h * 0.1, w * 0.85, h * 0.85);
      drawLine(w * 0.15, h * 0.85, w * 0.85, h * 0.85);
      // Inverted (dashed)
      ctx.setLineDash([6, 4]);
      drawLine(w / 2, h * 0.9, w * 0.15, h * 0.15, accentColor);
      drawLine(w / 2, h * 0.9, w * 0.85, h * 0.15, accentColor);
      drawLine(w * 0.15, h * 0.15, w * 0.85, h * 0.15, accentColor);
      ctx.setLineDash([]);
    }

    else if (overlayType === 'dynamic-symmetry') {
      // Baroque diagonal + sinister diagonal
      drawLine(0, 0, w, h);
      drawLine(w, 0, 0, h);
      // Reciprocals from corners to opposite diagonal midpoints
      const mx = w / 2, my = h / 2;
      ctx.setLineDash([4, 3]);
      drawLine(0, h, w, my, accentColor);
      drawLine(0, 0, w, my, accentColor);
      drawLine(w, h, 0, my, accentColor);
      drawLine(w, 0, 0, my, accentColor);
      ctx.setLineDash([]);
      drawDot(mx, my, 5);
    }

    // Label
    const info = OVERLAY_TYPES.find(o => o.id === overlayType);
    if (info) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
      ctx.fillRect(8, h - 28, ctx.measureText(info.label).width + 16, 22);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.font = '12px Inter, sans-serif';
      ctx.fillText(info.label, 16, h - 12);
    }
  }, [overlayType, imageLoaded, opacity, mirror]);

  useEffect(() => {
    draw();
  }, [draw]);

  return (
    <div className="interactive-widget">
      <div className="widget-title">
        <span className="widget-icon">🖼️</span>
        构图叠加分析
      </div>
      <div className="widget-description">
        在画作上叠加不同的构图辅助线，分析画面的视觉结构
      </div>

      <div className="perspective-controls">
        {OVERLAY_TYPES.map(ot => (
          <button
            key={ot.id}
            className={`perspective-type-btn ${overlayType === ot.id ? 'active' : ''}`}
            onClick={() => setOverlayType(ot.id)}
            title={ot.description}
          >
            {ot.label}
          </button>
        ))}
        {overlayType === 'golden-spiral' && (
          <button
            className={`perspective-type-btn ${mirror ? 'active' : ''}`}
            onClick={() => setMirror(!mirror)}
          >
            镜像
          </button>
        )}
      </div>

      <div className="canvas-container" style={{ maxWidth: width }}>
        <canvas ref={canvasRef} width={width} height={height} />
      </div>

      <div className="slider-control" style={{ marginTop: '12px' }}>
        <span className="slider-label">线条透明度</span>
        <input
          className="slider-input"
          type="range"
          min={20}
          max={100}
          value={opacity}
          onChange={e => setOpacity(Number(e.target.value))}
        />
        <span className="slider-value">{opacity}%</span>
      </div>

      <div className="color-info-text" style={{ marginTop: '6px' }}>
        {OVERLAY_TYPES.find(o => o.id === overlayType)?.description}
      </div>
    </div>
  );
};
