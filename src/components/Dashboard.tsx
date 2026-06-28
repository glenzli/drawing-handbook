import React from 'react';
import { CURRICULUM } from '../lib/curriculum';
import type { ChapterId } from '../types';

interface DashboardProps {
  onSelectChapter: (chapter: ChapterId) => void;
}

const PART_ACCENT_VARS: Record<string, string> = {
  fundamentals: 'var(--part-1)',
  composition: 'var(--part-2)',
  mediums: 'var(--part-3)',
  'western-history': 'var(--part-4)',
  'eastern-history': 'var(--part-5)',
  appreciation: 'var(--part-6)',
};

export const Dashboard: React.FC<DashboardProps> = ({ onSelectChapter }) => {
  return (
    <div className="dashboard">
      <header className="dashboard-hero animate-in">
        <div className="dashboard-hero-copy">
          <div className="dashboard-kicker">Drawing Handbook</div>
          <h1 className="dashboard-title">绘画基础手册</h1>
          <p className="dashboard-subtitle">
            从造型基础到艺术鉴赏，连接线条、透视、光影、色彩、画种媒介与中西方美术史。
          </p>
          <div className="dashboard-meta" aria-label="课程规模">
            <span>6 篇</span>
            <span>20 章</span>
            <span>基础到鉴赏</span>
          </div>
        </div>
      </header>

      {/* Parts & Chapters */}
      {CURRICULUM.map((part) => (
        <section key={part.id} className="part-section">
          <div className="part-header">
            <div
              className="part-icon"
              style={{ borderLeft: `3px solid ${PART_ACCENT_VARS[part.id]}` }}
            >
              {part.icon}
            </div>
            <div className="part-title-group">
              <div className="part-number">第{toChineseNum(part.number)}篇</div>
              <h2 className="part-title">
                {part.title}
                <span className="part-subtitle">{part.subtitle}</span>
              </h2>
            </div>
          </div>

          <div className="chapter-cards">
            {part.chapters.map((ch) => (
              <div
                key={ch.id}
                className="chapter-card"
                style={{ '--card-accent': PART_ACCENT_VARS[part.id] } as React.CSSProperties}
                onClick={() => onSelectChapter(ch.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onSelectChapter(ch.id)}
              >
                <div className="chapter-card-top">
                  <div className="chapter-icon">{ch.icon}</div>
                  <div>
                    <div className="chapter-number">第 {ch.number} 章</div>
                    <div className="chapter-title">{ch.title}</div>
                    <div className="chapter-title-en">{ch.subtitle}</div>
                  </div>
                </div>
                <div className="chapter-description">{ch.description}</div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

function toChineseNum(n: number): string {
  const map = ['', '一', '二', '三', '四', '五', '六'];
  return map[n] || String(n);
}
