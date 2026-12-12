import { useLayoutEffect, useState } from 'react';
import { ArrowRight, Bookmark, PanelsTopLeft, Eclipse, Pencil, Brush, ScrollText, ScanLine } from 'lucide-react';
import { CURRICULUM } from '../lib/curriculum';
import { chapters, readBookmark, studies } from '../lib/reader';

const routes = [
  ['perspective', PanelsTopLeft], ['light-and-shadow', Eclipse], ['drawing', Pencil],
  ['chinese-painting', Brush], ['chinese-art-history', ScrollText], ['how-to-read', ScanLine],
] as const;

export function Dashboard() {
  const [last] = useState(readBookmark);
  const previous = chapters.find(c => c.id === last?.id);
  useLayoutEffect(() => {
    document.title = '绘画基础手册 · Drawing Handbook';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return <main className="dashboard">
    <header className="dashboard-hero">
      <div>
        <div className="book-eyebrow">Drawing Handbook</div>
        <h1>绘画基础手册</h1>
        <p>从线条和形体起步，学习用光、用色与构图。跟着示范动笔，再回到原作里看画家的选择。</p>
        <a href="#line-and-shape">从第一章读起 <ArrowRight size={16} /></a>
      </div>
    </header>
    {previous && last && <a className="resume" href={'#' + last.id + (last.section ? '/' + last.section : '')}>
      <Bookmark size={16} /> 接着读 <span>{previous.title} · {last.label}</span><ArrowRight size={16} />
    </a>}
    <section className="studio-nav">
      <h2>画室练习</h2>
      <nav aria-label="精选互动练习">
        {routes.map(([id, Icon]) => <a key={id} href={'#' + id + '/study'}>
          <Icon size={19} />{studies[id]}<ArrowRight size={14} />
        </a>)}
      </nav>
    </section>
    {CURRICULUM.map(part => <section key={part.id} className="part-section">
      <header><span>第{'一二三四五六'[part.number - 1]}篇</span><h2>{part.title}</h2><span lang="en">{part.subtitle}</span></header>
      <div className="chapter-list">
        {part.chapters.map(ch => <article key={ch.id}>
          <a href={'#' + ch.id} className="chapter-link">
            <span>{String(ch.number).padStart(2, '0')}</span>
            <div><h3>{ch.title}</h3><p>{ch.description}</p></div>
            <ArrowRight aria-hidden size={16} />
          </a>
          {studies[ch.id] && <a className="practice-link" href={'#' + ch.id + '/study'}>{studies[ch.id]} <ArrowRight size={13} /></a>}
        </article>)}
      </div>
    </section>)}
  </main>;
}
