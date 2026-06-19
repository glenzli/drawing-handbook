import React, { useRef, useState, useEffect, useCallback } from 'react';
import { rgbToLuminance } from '../lib/colorEngine';

interface ValueAnalyzerProps {
  imageSrc: string;
  imageAlt?: string;
}

export const ValueAnalyzer: React.FC<ValueAnalyzerProps> = ({
  imageSrc,
  imageAlt: _imageAlt = '分析图像',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const histCanvasRef = useRef<HTMLCanvasElement>(null);
  const [showGrayscale, setShowGrayscale] = useState(false);
  const [posterize, setPosterize] = useState(false);
  const [posterizeLevels, setPosterizeLevels] = useState(5);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [originalData, setOriginalData] = useState<ImageData | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  const CANVAS_W = 500;
  const CANVAS_H = 350;
  const HIST_W = 500;
  const HIST_H = 120;

  // Load image
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      imageRef.current = img;
      setImageLoaded(true);

      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d')!;

      // Draw original image
      const scale = Math.min(CANVAS_W / img.width, CANVAS_H / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      canvas.width = Math.round(dw);
      canvas.height = Math.round(dh);

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      setOriginalData(ctx.getImageData(0, 0, canvas.width, canvas.height));
    };
    img.src = imageSrc;
  }, [imageSrc]);

  // Apply effects and draw histogram
  const applyEffect = useCallback(() => {
    const canvas = canvasRef.current;
    const histCanvas = histCanvasRef.current;
    if (!canvas || !histCanvas || !originalData) return;

    const ctx = canvas.getContext('2d')!;
    const histCtx = histCanvas.getContext('2d')!;

    // Clone original data
    const data = new ImageData(
      new Uint8ClampedArray(originalData.data),
      originalData.width,
      originalData.height
    );

    const histogram = new Array(256).fill(0);
    const pixels = data.data;

    for (let i = 0; i < pixels.length; i += 4) {
      let r = pixels[i], g = pixels[i + 1], b = pixels[i + 2];

      if (showGrayscale || posterize) {
        let lum = rgbToLuminance(r, g, b);

        if (posterize) {
          const step = 255 / (posterizeLevels - 1);
          lum = Math.round(Math.round(lum / step) * step);
        }

        pixels[i] = lum;
        pixels[i + 1] = lum;
        pixels[i + 2] = lum;
        histogram[lum]++;
      } else {
        const lum = rgbToLuminance(r, g, b);
        histogram[lum]++;
      }
    }

    ctx.putImageData(data, 0, 0);

    // Draw histogram
    histCanvas.width = HIST_W;
    histCanvas.height = HIST_H;
    histCtx.clearRect(0, 0, HIST_W, HIST_H);

    const maxCount = Math.max(...histogram);

    // Background
    histCtx.fillStyle = '#0e0e16';
    histCtx.fillRect(0, 0, HIST_W, HIST_H);

    // Zone labels
    const zones = [
      { label: '暗', start: 0, end: 51, color: 'rgba(255,255,255,0.1)' },
      { label: '较暗', start: 51, end: 102, color: 'rgba(255,255,255,0.05)' },
      { label: '中间', start: 102, end: 153, color: 'rgba(255,255,255,0.1)' },
      { label: '较亮', start: 153, end: 204, color: 'rgba(255,255,255,0.05)' },
      { label: '亮', start: 204, end: 256, color: 'rgba(255,255,255,0.1)' },
    ];

    zones.forEach(zone => {
      const x1 = (zone.start / 256) * HIST_W;
      const x2 = (zone.end / 256) * HIST_W;
      histCtx.fillStyle = zone.color;
      histCtx.fillRect(x1, 0, x2 - x1, HIST_H);

      // Label
      histCtx.fillStyle = 'rgba(255,255,255,0.3)';
      histCtx.font = '10px Inter, sans-serif';
      histCtx.textAlign = 'center';
      histCtx.fillText(zone.label, (x1 + x2) / 2, HIST_H - 4);
    });

    // Bars
    const barW = HIST_W / 256;
    for (let i = 0; i < 256; i++) {
      const barH = maxCount > 0 ? (histogram[i] / maxCount) * (HIST_H - 20) : 0;
      const x = i * barW;

      // Color based on value
      const gray = Math.round(i * 0.6 + 40);
      histCtx.fillStyle = `rgb(${gray}, ${gray}, ${gray + 20})`;
      histCtx.fillRect(x, HIST_H - 16 - barH, barW, barH);
    }
  }, [originalData, showGrayscale, posterize, posterizeLevels]);

  useEffect(() => {
    if (imageLoaded) applyEffect();
  }, [applyEffect, imageLoaded]);

  return (
    <div className="interactive-widget">
      <div className="widget-title">
        <span className="widget-icon">🌗</span>
        明暗分析器
      </div>
      <div className="widget-description">
        将图像转为灰度查看明暗关系，或色阶简化来分析画面的黑白灰结构
      </div>

      <div className="widget-btn-group">
        <button
          className="widget-btn"
          onClick={() => { setShowGrayscale(!showGrayscale); if (!showGrayscale) setPosterize(false); }}
          style={showGrayscale ? { background: 'var(--accent-glow)', borderColor: 'var(--accent-dim)', color: 'var(--accent-bright)' } : {}}
        >
          {showGrayscale ? '显示原图' : '转为灰度'}
        </button>
        <button
          className="widget-btn"
          onClick={() => { setPosterize(!posterize); if (!posterize) setShowGrayscale(true); }}
          style={posterize ? { background: 'var(--accent-glow)', borderColor: 'var(--accent-dim)', color: 'var(--accent-bright)' } : {}}
        >
          色阶简化
        </button>
      </div>

      {posterize && (
        <div className="slider-control">
          <span className="slider-label">层级数</span>
          <input
            className="slider-input"
            type="range"
            min={2}
            max={10}
            value={posterizeLevels}
            onChange={e => setPosterizeLevels(Number(e.target.value))}
          />
          <span className="slider-value">{posterizeLevels}</span>
        </div>
      )}

      <div className="value-analyzer-layout" style={{ marginTop: '12px' }}>
        <div className="value-analyzer-image">
          <div className="canvas-container">
            <canvas ref={canvasRef} />
          </div>
        </div>
      </div>

      {/* Histogram */}
      <div style={{ marginTop: '12px' }}>
        <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 500 }}>
          明暗分布直方图
        </div>
        <div className="canvas-container" style={{ maxWidth: HIST_W }}>
          <canvas ref={histCanvasRef} width={HIST_W} height={HIST_H} />
        </div>
        <div className="color-info-text" style={{ marginTop: '4px' }}>
          左侧 = 暗部（阴影） · 中间 = 灰调 · 右侧 = 亮部（高光）
        </div>
      </div>
    </div>
  );
};
