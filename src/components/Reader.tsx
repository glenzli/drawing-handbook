import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, ChevronLeft, ChevronRight, List, PenTool, X } from 'lucide-react';
import { chapters, saveBookmark, studies } from '../lib/reader';
import type { ChapterMeta } from '../types';

type Entry = { node: HTMLElement; label: string; section: string };

export function Reader({ chapter, section, children }: {
  chapter: ChapterMeta; section?: string; children: ReactNode;
}) {
  const article = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [active, setActive] = useState('');
  const { id, number, title } = chapter;
  const prev = chapters[number - 2];
  const next = chapters[number];
  const study = studies[id];

  useLayoutEffect(() => {
    const page = article.current!;
    const first = page.querySelector<HTMLElement>('[data-study], .study-plate');
    const rows = Array.from(page.querySelectorAll<HTMLElement>('.lesson-section-title')).map((node, index) => ({
      node, section: 's' + (index + 1),
      label: (node.textContent || '').replace(/\s*[(（][a-zA-Z][^)）]*[)）]\s*$/, ''),
    }));
    if (first && study) rows.push({ node: first, section: 'study', label: study });
    const bookmark = rows.find(row => row.section === section);
    document.title = title + ' · 绘画基础手册';
    const heading = page.querySelector<HTMLElement>('h1')!;
    const target = bookmark?.node || heading;
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    if (bookmark) target.scrollIntoView({ block: 'start', behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });

    let saved: string | undefined;
    function update() {
      const inView = rows.findLast(row => {
        const rect = row.node.getBoundingClientRect();
        return rect.top <= 110 && (row.section !== 'study' || rect.bottom > 135);
      });
      const current = inView?.section || '';
      if (saved === current) return;
      saved = current;
      setActive(current);
      saveBookmark({ id, section: current, label: inView?.label || '开篇' });
    }
    const frame = requestAnimationFrame(() => { setEntries(rows); update(); });
    window.addEventListener('scroll', update, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); };
  }, [id, section, study, title]);

  const jump = (part: string) => {
    dialog.current?.close();
    // Clicking the current hash does not fire hashchange.
    if ((section || '') === part) {
      const target = entries.find(e => e.section === part);
      if (target) {
        target.node.tabIndex = -1;
        target.node.focus({ preventScroll:true });
        target.node.scrollIntoView({ block: 'start' });
      } else window.scrollTo({ top: 0 });
    }
  };

  const contents = <nav className="chapter-toc" aria-label="本章目录">
    <a href={'#' + id} onClick={() => jump('')}>章首 · {title}</a>
    {study && <a href={'#' + id + '/study'} onClick={() => jump('study')} className="study-jump"
      aria-current={active === 'study' ? 'location' : undefined}><PenTool size={15} />{study}</a>}
    {entries.filter(e => e.section !== 'study').map(e =>
      <a key={e.section} href={'#' + id + '/' + e.section} onClick={() => jump(e.section)}
        aria-current={active === e.section ? 'location' : undefined}>{e.label}</a>)}
  </nav>;

  return <>
    <header className="reader-bar">
      <div>
        <a href="#catalog" className="back-to-book"><BookOpen /> 全书目录</a>
        <span>第 {number} 章 · {title}</span>
        <button onClick={() => dialog.current?.showModal()} aria-label="本章目录"><List /> <span>本章</span></button>
        {prev && <a href={'#' + prev.id} aria-label={'上一章 · ' + prev.title}><ChevronLeft /></a>}
        {next && <a href={'#' + next.id} aria-label={'下一章 · ' + next.title}><ChevronRight /></a>}
      </div>
    </header>
    <dialog className="contents-dialog" aria-label="章节导航" ref={dialog}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <div><button aria-label="关闭目录" onClick={() => dialog.current?.close()}><X size={18} /></button>
        {contents}</div>
    </dialog>
    <div className="reader-layout">
      <aside>{contents}</aside>
      <main ref={article} onClick={event => {
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        const link = event.target instanceof Element && event.target.closest('a[href]');
        if (link && link.getAttribute('href') === location.hash) jump(section || '');
      }}>
        {study && <a className="quick-study" href={'#' + id + '/study'}>
          <PenTool size={15} />{study}<ArrowRight size={15} />
        </a>}
        {children}
        <footer className="reader-next">
          {prev && <a href={'#' + prev.id}><ArrowLeft /> {prev.title}</a>}
          {next ? <a href={'#' + next.id}>{next.title} <ArrowRight /></a> : <a href="#catalog">全书目录 <BookOpen /></a>}
        </footer>
      </main>
    </div>
  </>;
}
