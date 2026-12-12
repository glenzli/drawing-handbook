import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, Bookmark } from 'lucide-react';
import { BookSearch } from './BookSearch';
import { CURRICULUM } from '../lib/curriculum';
import { chapters, featured, readBookmark, studies, trackReadingPosition } from '../lib/reader';

export function Dashboard() {
  const [last] = useState(readBookmark);
  const studio = useRef<HTMLElement>(null);
  const previous = chapters.find((c) => c.id === last?.id);
  useLayoutEffect(() => {
    document.title = '绘画基础手册 · Drawing Handbook';
    window.scrollTo({ top: 0, behavior: 'instant' });
    return trackReadingPosition(studio.current!);
  }, []);

  return (
    <main className="dashboard">
      <header className="dashboard-hero">
        <div>
          <div className="book-eyebrow">Drawing Handbook</div>
          <h1>绘画基础手册</h1>
          <p>从线条和形体起步，学习用光、用色与构图。跟着示范动笔，再回到原作里看画家的选择。</p>
          <a href="#line-and-shape">
            从第一章读起 <ArrowRight size={16} />
          </a>
        </div>
      </header>
      {previous && last && (
        <a className="resume" href={'#' + last.id + (last.section ? '/' + last.section : '')}>
          <Bookmark size={16} /> 接着读{' '}
          <span>
            {previous.title} · {last.label}
          </span>
          <ArrowRight size={16} />
        </a>
      )}
      <section className="studio-nav" ref={studio}>
        <header className="studio-header">
          <h2>画室练习</h2>
          <BookSearch />
        </header>
        <nav aria-label="精选互动练习">
          {featured.map(({ id, section, label, preview }) => (
            <a key={preview} href={'#' + id + '/' + section}>
              <img alt="" src={import.meta.env.BASE_URL + 'images/studies/previews/' + preview + '.webp'} />
              {label}
              <ArrowRight size={14} aria-hidden />
            </a>
          ))}
        </nav>
      </section>
      {CURRICULUM.map((part) => (
        <section key={part.id} className="part-section">
          <header>
            <span>第{'一二三四五六'[part.number - 1]}篇</span>
            <h2>{part.title}</h2>
            <span lang="en">{part.subtitle}</span>
          </header>
          <div className="chapter-list">
            {part.chapters.map((ch) => (
              <article key={ch.id}>
                <a href={'#' + ch.id} className="chapter-link">
                  <span>{String(ch.number).padStart(2, '0')}</span>
                  <div>
                    <h3>{ch.title}</h3>
                    <p>{ch.description}</p>
                  </div>
                  <ArrowRight aria-hidden size={16} />
                </a>
                {studies[ch.id] && (
                  <a className="practice-link" href={'#' + ch.id + '/study'}>
                    {studies[ch.id]} <ArrowRight size={13} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
