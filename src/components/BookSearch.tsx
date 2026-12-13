import { createPortal } from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, PencilLine, Search, X } from 'lucide-react';
import { filters, matchItems, practiceOnly, type Filter, type SearchItem } from '../lib/search';
import { practiceLinks } from '../lib/reader';
import './search.css';

function Snippet({ text, offset, length }: { text: string; offset: number; length: number }) {
  const start = Math.max(0, offset - 18);
  const end = Math.min(text.length, Math.max(86, offset + length + 46));
  return (
    <>
      {start > 0 && '…'}
      {offset >= 0 && length ? (
        <>
          {text.slice(start, offset)}
          <mark>{text.slice(offset, offset + length)}</mark>
          {text.slice(offset + length, end)}
        </>
      ) : (
        text.slice(0, end)
      )}
      {text.length > end && '…'}
    </>
  );
}

export function BookSearch({ onRepeat }: { onRepeat?: (section: string) => void }) {
  const trigger = useRef<HTMLButtonElement>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const [opened, setOpened] = useState(false);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('全部');
  const [limit, setLimit] = useState(32);
  const [index, setIndex] = useState<SearchItem[]>();
  const [failed, setFailed] = useState(false);

  function choose(selected: Filter) {
    setFilter(selected);
    reset();
    if (!practiceOnly(selected) && !index) {
      setFailed(false);
      import('virtual:handbook-search').then(
        (module) => setIndex(module.default),
        () => setFailed(true)
      );
    }
  }

  function open(selected: Filter) {
    if (practiceOnly(selected)) setQuery('');
    setOpened(true);
    choose(selected);
    modal.current!.showModal();
    if (!practiceOnly(selected)) {
      input.current?.focus();
      input.current?.select();
    } else input.current?.blur();
  }

  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (
        e.isComposing ||
        e.key !== '/' ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        document.querySelector('dialog[open]')
      )
        return;
      if (e.target instanceof HTMLElement && e.target.closest('input,select,textarea,[contenteditable]'))
        return;
      e.preventDefault();
      trigger.current?.click();
    }
    document.addEventListener('keydown', shortcut);
    return () => document.removeEventListener('keydown', shortcut);
  }, []);

  function reset() {
    setLimit(32);
    results.current!.scrollTop = 0;
  }
  const hits = opened ? matchItems(index ?? [], filter, query) : [];
  const loading = !index && !failed && !practiceOnly(filter) && (query.trim() || filter !== '全部');
  return (
    <div className="book-search">
      <button
        ref={trigger}
        className="open-search"
        title="搜索全书  /"
        aria-label="搜索全书"
        onClick={() => open('全部')}
      >
        <Search />
        <span>搜索全书</span>
      </button>
      {!onRepeat && (
        <>
          <button className="all-drawing" onClick={() => open('试画')}>
            <PencilLine /> 自己试画
          </button>
          <button className="all-practice" onClick={() => open('画室')}>
            全部 {practiceLinks.length - 1} 项 <ArrowUpRight />
          </button>
        </>
      )}
      {createPortal(
        <dialog
          className="search-dialog"
          aria-label="搜索全书"
          ref={modal}
          onClose={() => setOpened(false)}
          onClick={(e) => {
            if (e.target === e.currentTarget) modal.current?.close();
          }}
        >
          <div className="search-panel">
            <div className="search-line">
              <Search size={20} />
              <input
                ref={input}
                type="search"
                aria-label="在书中查找"
                placeholder={practiceOnly(filter) ? '搜练习或章名' : '搜章节、画作、技法或英文术语'}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  reset();
                }}
                onKeyDown={(e) => {
                  if (e.nativeEvent.isComposing) return;
                  if (e.key === 'Enter' && query.trim() && !loading)
                    results.current?.querySelector('a')?.click();
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    results.current?.querySelector('a')?.focus();
                  }
                }}
              />
              <button onClick={() => modal.current?.close()} aria-label="关闭搜索">
                <X />
              </button>
            </div>
            <div className="search-filters">
              {filters.map((type) => (
                <button key={type} aria-pressed={filter === type} onClick={() => choose(type)}>
                  {type}
                </button>
              ))}
            </div>
            <div className="search-summary" role="status">
              {failed && !practiceOnly(filter)
                ? '正文索引暂未载入，可以先找画室练习或章名。'
                : loading
                  ? '正在检索…'
                  : !query.trim() && filter === '全部'
                    ? '画室练习与术语检索'
                    : filter === '试画' && !query.trim()
                      ? hits.length + ' 项练习 · 选一幅，点「自己试画」，画过再核对。'
                      : '找到 ' + hits.length + ' 处'}
            </div>
            <div
              ref={results}
              className="search-results"
              onKeyDown={(e) => {
                if (!(e.target instanceof HTMLAnchorElement)) return;
                if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                  e.preventDefault();
                  const other =
                    e.key === 'ArrowDown' ? e.target.nextElementSibling : e.target.previousElementSibling;
                  if (other instanceof HTMLElement) other.focus();
                  else if (e.key === 'ArrowUp') input.current?.focus();
                }
              }}
            >
              {hits.slice(0, limit).map(({ slug, part, chapter, text, type, offset, drawFirst }) => (
                <a
                  key={slug + '/' + part}
                  href={'#' + slug + (part ? '/' + part : '')}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    modal.current?.close();
                    if (e.currentTarget.hash === location.hash) onRepeat?.(part);
                  }}
                >
                  <small>
                    第 {chapter.number} 章 · {chapter.title} · {drawFirst ? '自己试画' : type}
                  </small>
                  <div>
                    <Snippet text={text} offset={offset} length={query.trim().length} />
                  </div>
                </a>
              ))}
              {!hits.length && !loading && (
                <p>
                  {filter === '全部' ? (
                    '换个短一些的词试试，例如“投影”或“水彩”。'
                  ) : (
                    <button onClick={() => choose('全部')}>在全部内容中查找</button>
                  )}
                </p>
              )}
              {hits.length > limit && (
                <button className="more-results" onClick={() => setLimit(limit + 32)}>
                  更多结果
                </button>
              )}
            </div>
          </div>
        </dialog>,
        document.body
      )}
    </div>
  );
}
