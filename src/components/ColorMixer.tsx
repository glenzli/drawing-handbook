import React, { useState } from 'react';
import { hslToCssString, mixColors } from '../lib/colorEngine';
import type { HSL } from '../types';

interface ColorMixerProps {
  initialColor1?: HSL;
  initialColor2?: HSL;
}

const PRESET_COLORS: { name: string; hsl: HSL }[] = [
  { name: '镉红', hsl: { h: 5, s: 85, l: 48 } },
  { name: '茜红', hsl: { h: 345, s: 75, l: 40 } },
  { name: '镉黄', hsl: { h: 48, s: 90, l: 55 } },
  { name: '柠檬黄', hsl: { h: 58, s: 88, l: 60 } },
  { name: '群青', hsl: { h: 230, s: 70, l: 40 } },
  { name: '酞青蓝', hsl: { h: 200, s: 80, l: 35 } },
  { name: '翠绿', hsl: { h: 155, s: 70, l: 38 } },
  { name: '土黄', hsl: { h: 40, s: 60, l: 45 } },
  { name: '赭石', hsl: { h: 22, s: 55, l: 35 } },
  { name: '象牙黑', hsl: { h: 220, s: 10, l: 15 } },
  { name: '钛白', hsl: { h: 40, s: 10, l: 95 } },
  { name: '紫罗兰', hsl: { h: 280, s: 65, l: 45 } },
];

export const ColorMixer: React.FC<ColorMixerProps> = ({
  initialColor1 = { h: 5, s: 85, l: 48 },
  initialColor2 = { h: 48, s: 90, l: 55 },
}) => {
  const [color1, setColor1] = useState<HSL>(initialColor1);
  const [color2, setColor2] = useState<HSL>(initialColor2);
  const [ratio, setRatio] = useState(0.5);
  const [selectingFor, setSelectingFor] = useState<1 | 2 | null>(null);

  const mixed = mixColors(color1, color2, ratio);

  // Generate gradient steps
  const gradientSteps = Array.from({ length: 11 }, (_, i) => {
    const r = i / 10;
    const c = mixColors(color1, color2, r);
    return hslToCssString(c.h, c.s, c.l);
  });

  const handlePresetSelect = (preset: typeof PRESET_COLORS[0]) => {
    if (selectingFor === 1) {
      setColor1(preset.hsl);
    } else if (selectingFor === 2) {
      setColor2(preset.hsl);
    }
    setSelectingFor(null);
  };

  return (
    <div className="interactive-widget">
      <div className="widget-title">
        <span className="widget-icon">🧪</span>
        调色模拟器
      </div>
      <div className="widget-description">
        选择两种颜料颜色，调整比例观察混合结果（模拟减色混合）
      </div>

      {/* Two source colors + result */}
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '16px' }}>
        <div style={{ textAlign: 'center' }}>
          <div
            className={`color-swatch ${selectingFor === 1 ? 'active' : ''}`}
            style={{ background: hslToCssString(color1.h, color1.s, color1.l), width: 56, height: 56 }}
            onClick={() => setSelectingFor(selectingFor === 1 ? null : 1)}
            title="点击选择颜色 A"
          />
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>颜色 A</div>
        </div>

        <div style={{ fontSize: '20px', color: 'var(--text-muted)' }}>+</div>

        <div style={{ textAlign: 'center' }}>
          <div
            className={`color-swatch ${selectingFor === 2 ? 'active' : ''}`}
            style={{ background: hslToCssString(color2.h, color2.s, color2.l), width: 56, height: 56 }}
            onClick={() => setSelectingFor(selectingFor === 2 ? null : 2)}
            title="点击选择颜色 B"
          />
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>颜色 B</div>
        </div>

        <div style={{ fontSize: '20px', color: 'var(--text-muted)' }}>=</div>

        <div style={{ textAlign: 'center' }}>
          <div
            className="color-swatch"
            style={{
              background: hslToCssString(mixed.h, mixed.s, mixed.l),
              width: 56,
              height: 56,
              borderColor: 'var(--accent-dim)',
            }}
          />
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>混合色</div>
        </div>
      </div>

      {/* Gradient strip */}
      <div
        style={{
          height: 32,
          borderRadius: 'var(--radius-sm)',
          background: `linear-gradient(to right, ${gradientSteps.join(', ')})`,
          margin: '8px 0 12px',
          border: '1px solid var(--border-subtle)',
        }}
      />

      {/* Ratio slider */}
      <div className="slider-control">
        <span className="slider-label">A ← →B</span>
        <input
          className="slider-input"
          type="range"
          min={0}
          max={100}
          value={ratio * 100}
          onChange={e => setRatio(Number(e.target.value) / 100)}
        />
        <span className="slider-value">{Math.round(ratio * 100)}%</span>
      </div>

      {/* HSL info */}
      <div className="color-info-text" style={{ marginTop: '8px' }}>
        混合结果: H={mixed.h}° S={mixed.s}% L={mixed.l}%
      </div>

      {/* Preset palette */}
      {selectingFor && (
        <div style={{ marginTop: '16px' }}>
          <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
            为颜色 {selectingFor === 1 ? 'A' : 'B'} 选择预设颜料：
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {PRESET_COLORS.map(p => (
              <div
                key={p.name}
                onClick={() => handlePresetSelect(p)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 10px',
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-default)',
                  borderRadius: 'var(--radius-full)',
                  cursor: 'pointer',
                  fontSize: '12px',
                  color: 'var(--text-secondary)',
                  transition: 'all 150ms ease',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border-emphasis)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border-default)';
                }}
              >
                <span
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    background: hslToCssString(p.hsl.h, p.hsl.s, p.hsl.l),
                    display: 'inline-block',
                    border: '1px solid rgba(255,255,255,0.15)',
                  }}
                />
                {p.name}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
