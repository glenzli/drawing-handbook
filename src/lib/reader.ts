import { CURRICULUM } from './curriculum.ts';
import type { ChapterId } from '../types';

export const chapters = CURRICULUM.flatMap(part => part.chapters);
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

const key = 'drawing-handbook:reading';
type Bookmark = { id: ChapterId; section: string; label: string };

export function readBookmark(): Bookmark | undefined {
  try {
    const record = JSON.parse(localStorage.getItem(key) || 'null');
    if (record && chapters.some(c => c.id === record.id) && typeof record.label === 'string'
        && /^(s\d+|study)?$/.test(record.section)) return record;
  } catch { /* Private browsing can disable storage. */ }
}

export function saveBookmark(record: Bookmark) {
  try { localStorage.setItem(key, JSON.stringify(record)); } catch { /* Reading works without storage. */ }
}

