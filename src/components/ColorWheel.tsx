import React, { useRef, useEffect, useState, useCallback } from 'react';
import {
  hslToCssString,
  COLOR_RELATIONSHIPS,
  getHueName,
  type ColorRelationship,
} from '../lib/colorEngine';

interface ColorWheelProps {
  size?: number;
  initialHue?: number;
  showRelationships?: boolean;
}

export const ColorWheel: React.FC<ColorWheelProps> = ({
  size = 280,
  initialHue = 0,
  showRelationships = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hue, setHue] = useState(initialHue);
  const [saturation, setSaturation] = useState(80);
  const [lightness, setLightness] = useState(55);
  const [activeRelation, setActiveRelation] = useState<ColorRelationship>(COLOR_RELATIONSHIPS[0]);

  const relatedHues = activeRelation.getHues(hue);

  // Draw the color wheel
  const drawWheel = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const cx = size / 2;
    const cy = size / 2;
    const outerR = size / 2 - 4;
    const innerR = outerR * 0.62;

    ctx.clearRect(0, 0, size, size);

    // Draw hue ring
    for (let deg = 0; deg < 360; deg += 1) {
      const startAngle = ((deg - 1) * Math.PI) / 180;
      const endAngle = ((deg + 1) * Math.PI) / 180;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, startAngle, endAngle);
      ctx.arc(cx, cy, innerR, endAngle, startAngle, true);
      ctx.closePath();
      ctx.fillStyle = hslToCssString(deg, saturation, lightness);
      ctx.fill();
    }

    // Inner circle (dark)
    ctx.beginPath();
    ctx.arc(cx, cy, innerR - 2, 0, Math.PI * 2);
    ctx.fillStyle = '#12121a';
    ctx.fill();

    // Draw pointer for current hue
    const drawPointer = (h: number, isPrimary: boolean) => {
      const angle = ((h - 90) * Math.PI) / 180;
      const midR = (outerR + innerR) / 2;
      const px = cx + midR * Math.cos(angle);
      const py = cy + midR * Math.sin(angle);

      ctx.beginPath();
      ctx.arc(px, py, isPrimary ? 8 : 6, 0, Math.PI * 2);
      ctx.strokeStyle = 'white';
      ctx.lineWidth = isPrimary ? 3 : 2;
      ctx.stroke();
      ctx.fillStyle = hslToCssString(h, saturation, lightness);
      ctx.fill();
    };

    // Draw relationship indicators
    if (showRelationships) {
      // Draw lines connecting related hues in inner circle
      if (relatedHues.length > 1) {
        ctx.beginPath();
        relatedHues.forEach((h, i) => {
          const angle = ((h - 90) * Math.PI) / 180;
          const r = innerR * 0.7;
          const px = cx + r * Math.cos(angle);
          const py = cy + r * Math.sin(angle);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.closePath();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Draw pointers (secondary first, primary on top)
      relatedHues.slice(1).forEach(h => drawPointer(h, false));
    }
    drawPointer(hue, true);

    // Center text: hue name
    ctx.fillStyle = '#e8e4dd';
    ctx.font = `600 ${size * 0.07}px "Noto Serif SC", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(getHueName(hue), cx, cy - 8);

    ctx.fillStyle = '#6b6866';
    ctx.font = `400 ${size * 0.042}px "Inter", sans-serif`;
    ctx.fillText(`${hue}°`, cx, cy + 14);
  }, [hue, saturation, lightness, size, activeRelation, relatedHues, showRelationships]);

  useEffect(() => {
    drawWheel();
  }, [drawWheel]);

  // Handle click on wheel to select hue
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    const angle = Math.atan2(y, x);
    const newHue = ((angle * 180 / Math.PI) + 90 + 360) % 360;
    setHue(Math.round(newHue));
  };

  return (
    <div className="interactive-widget">
      <div className="widget-title">
        <span className="widget-icon">🎨</span>
        色轮与色彩关系
      </div>
      <div className="widget-description">
        点击色轮选择基准色，切换下方按钮查看不同的色彩关系
      </div>

      <div className="color-wheel-wrapper">
        <div className="color-wheel-canvas-area">
          <div className="canvas-container" style={{ width: size, height: size, background: 'transparent', border: 'none' }}>
            <canvas
              ref={canvasRef}
              width={size}
              height={size}
              onClick={handleCanvasClick}
              style={{ cursor: 'crosshair' }}
            />
          </div>
        </div>

        <div className="color-wheel-controls">
          {/* HSL Sliders */}
          <div className="slider-control">
            <span className="slider-label">色相 H</span>
            <input
              className="slider-input"
              type="range"
              min={0}
              max={359}
              value={hue}
              onChange={e => setHue(Number(e.target.value))}
              style={{
                background: `linear-gradient(to right, 
                  hsl(0,${saturation}%,${lightness}%), 
                  hsl(60,${saturation}%,${lightness}%), 
                  hsl(120,${saturation}%,${lightness}%), 
                  hsl(180,${saturation}%,${lightness}%), 
                  hsl(240,${saturation}%,${lightness}%), 
                  hsl(300,${saturation}%,${lightness}%), 
                  hsl(360,${saturation}%,${lightness}%))`
              }}
            />
            <span className="slider-value">{hue}°</span>
          </div>

          <div className="slider-control">
            <span className="slider-label">纯度 S</span>
            <input
              className="slider-input"
              type="range"
              min={0}
              max={100}
              value={saturation}
              onChange={e => setSaturation(Number(e.target.value))}
              style={{
                background: `linear-gradient(to right, 
                  hsl(${hue},0%,${lightness}%), 
                  hsl(${hue},100%,${lightness}%))`
              }}
            />
            <span className="slider-value">{saturation}%</span>
          </div>

          <div className="slider-control">
            <span className="slider-label">明度 L</span>
            <input
              className="slider-input"
              type="range"
              min={0}
              max={100}
              value={lightness}
              onChange={e => setLightness(Number(e.target.value))}
              style={{
                background: `linear-gradient(to right, 
                  hsl(${hue},${saturation}%,0%), 
                  hsl(${hue},${saturation}%,50%),
                  hsl(${hue},${saturation}%,100%))`
              }}
            />
            <span className="slider-value">{lightness}%</span>
          </div>

          {/* Color preview chips */}
          <div className="color-preview-strip">
            {relatedHues.map((h, i) => (
              <div
                key={`${h}-${i}`}
                className={`color-preview-chip ${i === 0 ? 'primary' : ''}`}
                style={{ background: hslToCssString(h, saturation, lightness) }}
              >
                {h}°
              </div>
            ))}
          </div>

          <div className="color-info-text">
            {activeRelation.name} ({activeRelation.nameEn}) — {activeRelation.description}
          </div>

          {/* Relationship buttons */}
          {showRelationships && (
            <div className="widget-btn-group" style={{ marginTop: '12px' }}>
              {COLOR_RELATIONSHIPS.map(rel => (
                <button
                  key={rel.nameEn}
                  className={`widget-btn ${activeRelation.nameEn === rel.nameEn ? 'active' : ''}`}
                  onClick={() => setActiveRelation(rel)}
                  style={activeRelation.nameEn === rel.nameEn ? {
                    background: 'var(--accent-glow)',
                    borderColor: 'var(--accent-dim)',
                    color: 'var(--accent-bright)',
                  } : {}}
                >
                  {rel.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
