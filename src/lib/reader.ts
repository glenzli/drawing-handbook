import { CURRICULUM } from './curriculum.ts';
import type { ChapterId } from '../types';

export const chapters = CURRICULUM.flatMap((part) => part.chapters);
export const studies: Record<ChapterId, string> = {
  'line-and-shape': '一根线的提按',
  perspective: '转动视角找灭点',
  'light-and-shadow': '移灯看明暗',
  'color-theory': '色彩对照',
  'composition-rules': '给名画添辅助线',
  'design-principles': '疏密与平衡',
  'figure-and-gesture': '看肩胯与承重',
  drawing: '从白纸画出石膏球',
  watercolor: '湿度与边缘',
  'oil-painting': '逐层罩染',
  'chinese-painting': '写一枝墨竹',
  'classical-renaissance': '看看凡·艾克的凸面镜',
  'baroque-romanticism': '比较《宫娥》的两处亮光',
  impressionism: '远看与近看',
  'modern-contemporary': '沿着康定斯基的线走',
  'chinese-art-history': '展读《清明上河图》',
  'japanese-art': '在巨浪里找富士山',
  'how-to-read': '拆解《夜巡》的明暗',
  'material-technique': '辨认《睡莲》的笔触',
  glossary: '查找术语',
};

const also: Partial<Record<ChapterId, Record<string, string>>> = {
  'line-and-shape': { vase: '鲁宾之壶与正负形' },
  perspective: { supper: '寻找《最后的晚餐》的灭点' },
  'light-and-shadow': { cloth: '换桌布看反光' },
  'color-theory': { wheel: '色轮与配色', monet: '在《睡莲》里取色', mix: '调色与并置' },
  drawing: { still: '红粉笔 · 陶瓶与梨' },
  'chinese-art-history': { fuchun: '展读《富春山居图》' },
};

const drawingRoutes = new Set([
  'line-and-shape/vase',
  'perspective/study',
  'perspective/supper',
  'light-and-shadow/study',
  'composition-rules/study',
  'figure-and-gesture/study',
  'drawing/still',
  'how-to-read/study',
]);

export const practiceLinks = chapters.flatMap(({ id }) =>
  Object.entries({ study: studies[id], ...also[id] }).map(([section, label]) => ({
    id,
    section,
    label,
    drawFirst: drawingRoutes.has(id + '/' + section),
  }))
);

export const featured = [
  ['perspective/study', 'arcade'],
  ['light-and-shadow/study', 'sphere'],
  ['drawing/study', 'graphite'],
  ['drawing/still', 'chalk'],
  ['chinese-painting/study', 'ink'],
  ['oil-painting/study', 'pear'],
].map(([route, preview]) => {
  const link = practiceLinks.find((p) => p.id + '/' + p.section === route);
  if (!link) throw new Error('Unknown study ' + route);
  return { ...link, preview };
});

export const locations: Record<string, string> = {
  s: '.lesson-section-title',
  h: '.lesson-subsection-title, .lesson-h4',
  p: '.lesson-paragraph',
  a: '.artwork-title',
  t: '.term-table tbody tr',
};

export function fragmentNode(root: HTMLElement, section: string) {
  const match = /^([shpat])([1-9]\d*)$/.exec(section);
  if (!match) return;
  const node = root.querySelectorAll<HTMLElement>(locations[match[1]])[Number(match[2]) - 1];
  if (match[1] === 'a') return node?.closest<HTMLElement>('.artwork-example') ?? node;
  return node;
}

// Remember the current history entry before a link changes the hash. On the
// catalogue, measure from the exercise list because a resume link may appear
// above it on the first return from a chapter.
export function trackReadingPosition(origin?: HTMLElement) {
  const mark = history.state?.readingPosition;
  if (mark?.hash === location.hash && mark.width === innerWidth && Number.isFinite(mark.y)) {
    const shift = mark.relative && origin ? origin.offsetTop : 0;
    window.scrollTo({ top: mark.y + shift, behavior: 'instant' });
  }
  const remember = (e: MouseEvent) => {
    if (!(e.target instanceof Element) || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || link.hash === location.hash) return;
    const relative = !!origin && scrollY >= origin.offsetTop;
    const y = relative ? scrollY - origin.offsetTop : scrollY;
    try {
      const readingPosition = { hash: location.hash, y, relative, width: innerWidth };
      history.replaceState({ ...history.state, readingPosition }, '');
    } catch {
      /* Embedded readers can restrict access to history. */
    }
  };
  document.addEventListener('click', remember, true);
  return () => document.removeEventListener('click', remember, true);
}

const key = 'drawing-handbook:reading';
type Bookmark = { id: ChapterId; section: string; label: string };

export function readBookmark(): Bookmark | undefined {
  try {
    const record = JSON.parse(localStorage.getItem(key) || 'null');
    if (
      record &&
      chapters.some((c) => c.id === record.id) &&
      typeof record.label === 'string' &&
      typeof record.section === 'string' &&
      (/^(s[1-9]\d*)?$/.test(record.section) ||
        practiceLinks.some((link) => link.id === record.id && link.section === record.section))
    )
      return record;
  } catch {
    /* Private browsing can disable storage. */
  }
}

export function saveBookmark(record: Bookmark) {
  try {
    localStorage.setItem(key, JSON.stringify(record));
  } catch {
    /* Reading works without storage. */
  }
}
