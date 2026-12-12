import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, ChevronLeft, ChevronRight, List, PenTool, X } from 'lucide-react';
import {
  chapters,
  fragmentNode,
  practiceLinks,
  saveBookmark,
  studies,
  trackReadingPosition,
} from '../lib/reader';
import { BookSearch } from './BookSearch';
import type { ChapterMeta } from '../types';

type Entry = { node: HTMLElement; label: string; section: string; study?: boolean };

function focusAt(article: HTMLElement, rows: Entry[], section: string) {
  const target = rows.find((row) => row.section === section)?.node ?? fragmentNode(article, section);
  const node = target ?? article.querySelector('h1')!;
  node.tabIndex = -1;
  node.focus({ preventScroll: true });
  if (target) target.scrollIntoView({ block: 'start', behavior: 'instant' });
  else window.scrollTo({ top: 0, behavior: 'instant' });
}

export function Reader({
  chapter,
  section = '',
  children,
}: {
  chapter: ChapterMeta;
  section?: string;
  children: ReactNode;
}) {
  const article = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const sidebar = useRef<HTMLElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [active, setActive] = useState('');
  const { id, number, title } = chapter;
  const prev = chapters[number - 2];
  const next = chapters[number];

  useLayoutEffect(() => {
    const page = article.current!;
    const rows: Entry[] = Array.from(page.querySelectorAll<HTMLElement>('.lesson-section-title')).map(
      (node, index) => ({
        node,
        section: 's' + (index + 1),
        label: (node.textContent || '').replace(/\s*[(（][a-zA-Z][^)）]*[)）]\s*$/, ''),
      })
    );
    for (const node of page.querySelectorAll<HTMLElement>('[data-study],.study-plate')) {
      const spot = node.dataset.study || 'study';
      const link = practiceLinks.find((p) => p.id === id && p.section === spot);
      if (link) rows.push({ node, section: spot, label: link.label, study: true });
    }
    document.title = title + ' · 绘画基础手册';
    focusAt(page, rows, section);
    const stopTracking = trackReadingPosition();

    let saved: string | undefined;
    function update() {
      const distance = document.documentElement.scrollHeight - innerHeight;
      if (progress.current)
        progress.current.style.transform =
          'scaleX(' + Math.min(1, Math.max(0, scrollY / Math.max(1, distance))) + ')';
      const inView = rows.findLast((row) => {
        const rect = row.node.getBoundingClientRect();
        return rect.top <= 110 && (!row.study || rect.bottom > 135);
      });
      const current = inView?.section || '';
      if (saved === current) return;
      saved = current;
      setActive(current);
      saveBookmark({ id, section: current, label: inView?.label || '开篇' });
    }

    const frame = requestAnimationFrame(() => {
      setEntries(rows);
      update();
    });
    const resize = new ResizeObserver(update);
    resize.observe(page);
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      stopTracking();
      window.removeEventListener('scroll', update);
    };
  }, [id, section, title]);

  useLayoutEffect(() => {
    const list = sidebar.current!;
    const link = list.querySelector<HTMLElement>('a[aria-current]');
    if (!link || !list.clientHeight) return;
    if (link.offsetTop < list.scrollTop) list.scrollTop = link.offsetTop;
    else if (link.offsetTop + link.offsetHeight > list.scrollTop + list.clientHeight)
      list.scrollTop = link.offsetTop + link.offsetHeight - list.clientHeight;
  }, [active, entries]);

  const jump = (part: string) => {
    dialog.current?.close();
    if (section === part) focusAt(article.current!, entries, part);
  };

  const contents = (
    <nav className="chapter-toc" aria-label="本章目录">
      <a href={'#' + id} onClick={() => jump('')} aria-current={!active ? 'location' : undefined}>
        章首 · {title}
      </a>
      {entries
        .filter((e) => e.study)
        .map((e) => (
          <a
            key={e.section}
            href={'#' + id + '/' + e.section}
            onClick={() => jump(e.section)}
            className="study-jump"
            aria-current={active === e.section ? 'location' : undefined}
          >
            <PenTool size={15} />
            {e.label}
          </a>
        ))}
      {entries
        .filter((e) => !e.study)
        .map((e) => (
          <a
            key={e.section}
            href={'#' + id + '/' + e.section}
            onClick={() => jump(e.section)}
            aria-current={active === e.section ? 'location' : undefined}
          >
            {e.label}
          </a>
        ))}
    </nav>
  );

  return (
    <>
      <header className="reader-bar">
        <div>
          <a href="#catalog" className="back-to-book">
            <BookOpen /> 全书目录
          </a>
          <span>
            第 {number} 章 · {title}
          </span>
          <BookSearch onRepeat={jump} />
          <button className="open-contents" onClick={() => dialog.current?.showModal()} aria-label="本章目录">
            <List /> <span>本章</span>
          </button>
          {prev && (
            <a href={'#' + prev.id} aria-label={'上一章 · ' + prev.title}>
              <ChevronLeft />
            </a>
          )}
          {next && (
            <a href={'#' + next.id} aria-label={'下一章 · ' + next.title}>
              <ChevronRight />
            </a>
          )}
        </div>
        <div className="reading-progress" ref={progress} aria-hidden="true" />
      </header>
      <dialog
        className="contents-dialog"
        aria-label="章节导航"
        ref={dialog}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <button aria-label="关闭目录" onClick={() => dialog.current?.close()}>
            <X size={18} />
          </button>
          {contents}
        </div>
      </dialog>
      <div className="reader-layout">
        <aside ref={sidebar}>{contents}</aside>
        <main
          ref={article}
          onClick={(event) => {
            if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey)
              return;
            const link = event.target instanceof Element && event.target.closest('a[href]');
            if (link && link.getAttribute('href') === location.hash) jump(section);
          }}
        >
          <a className="quick-study" href={'#' + id + '/study'}>
            <PenTool size={15} />
            {studies[id]}
            <ArrowRight size={15} />
          </a>
          {children}
          <footer className="reader-next">
            {prev && (
              <a href={'#' + prev.id}>
                <ArrowLeft /> {prev.title}
              </a>
            )}
            {next ? (
              <a href={'#' + next.id}>
                {next.title} <ArrowRight />
              </a>
            ) : (
              <a href="#catalog">
                全书目录 <BookOpen />
              </a>
            )}
          </footer>
        </main>
      </div>
    </>
  );
}
