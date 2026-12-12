import { chapters, practiceLinks } from './reader.ts';

export type SearchItem = { slug: string; part: string; text: string };
export const filters = ['全部', '画室', '章节', '正文', '作品', '术语'] as const;
export type Filter = (typeof filters)[number];
const basics: SearchItem[] = [
  ...practiceLinks.map(({ id, section, label }) => ({ slug: id, part: section, text: label })),
  ...chapters.map((ch) => ({ slug: ch.id, part: '', text: ch.title + ' · ' + ch.subtitle })),
];
const chapterById = new Map<string, (typeof chapters)[number]>(chapters.map((ch) => [ch.id, ch]));

export function category(part: string): Filter {
  if (part === 'study' || part === '') return part ? '画室' : '章节';
  if (!/^[shpat]\d+$/.test(part)) return '画室';
  return part[0] === 'p' ? '正文' : part[0] === 'a' ? '作品' : part[0] === 't' ? '术语' : '章节';
}

function relevance(text: string, type: Filter, needle: string, offset: number) {
  if (!needle) return 0;
  // Glossary headings have both a Chinese and an English name, then two spaces before the definition.
  const exactTerm = type === '术语' && text.split('  ')[0].split(' · ').includes(needle);
  if (text === needle || exactTerm) return 0;
  if (type === '术语' && offset === 0) return 1;
  if (type === '画室') return 2;
  if (type === '正文') return 5;
  return offset === 0 ? 3 : 4;
}

export function matchItems(index: SearchItem[], filter: Filter, query: string) {
  const needle = query.trim().toLowerCase();
  const results = [];
  const entries = filter === '画室' || (filter === '全部' && !needle) ? basics : [...basics, ...index];
  for (const item of entries) {
    const chapter = chapterById.get(item.slug)!;
    const type = category(item.part);
    if (filter === '画室' && item.slug === 'glossary') continue;
    if (filter !== '全部' && filter !== type) continue;
    if (!needle && filter === '全部' && type !== '画室') continue;
    const text = item.text.toLowerCase();
    const offset = text.indexOf(needle);
    if (offset < 0 && (type !== '画室' || !chapter.title.toLowerCase().includes(needle))) continue;
    const priority = relevance(text, type, needle, offset);
    results.push({ ...item, chapter, type, offset, priority });
  }
  return results.sort((a, b) => a.priority - b.priority || a.chapter.number - b.chapter.number);
}
