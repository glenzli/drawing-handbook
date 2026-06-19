/* ===== Chapter & Navigation Types ===== */

export type PartId =
  | 'fundamentals'      // 第一篇：造型基础
  | 'composition'       // 第二篇：构图与设计
  | 'mediums'           // 第三篇：画种与媒介
  | 'western-history'   // 第四篇：西方美术史流派
  | 'eastern-history'   // 第五篇：东方美术史
  | 'appreciation';     // 第六篇：鉴赏方法论

export type ChapterId =
  // Part 1: Fundamentals
  | 'line-and-shape'
  | 'perspective'
  | 'light-and-shadow'
  | 'color-theory'
  // Part 2: Composition & Design
  | 'composition-rules'
  | 'design-principles'
  | 'figure-and-gesture'
  // Part 3: Mediums
  | 'drawing'
  | 'watercolor'
  | 'oil-painting'
  | 'chinese-painting'
  // Part 4: Western Art History
  | 'classical-renaissance'
  | 'baroque-romanticism'
  | 'impressionism'
  | 'modern-contemporary'
  // Part 5: Eastern Art History
  | 'chinese-art-history'
  | 'japanese-art'
  // Part 6: Appreciation
  | 'how-to-read'
  | 'material-technique'
  | 'glossary';

export type ViewState = 'dashboard' | 'chapter';

export interface AppState {
  view: ViewState;
  activeChapter: ChapterId | null;
}

/* ===== Part & Chapter Metadata ===== */

export interface ChapterMeta {
  id: ChapterId;
  number: number;       // 1-20
  title: string;
  subtitle: string;     // English subtitle
  description: string;
  icon: string;         // emoji icon
}

export interface PartMeta {
  id: PartId;
  number: number;       // 1-6
  title: string;
  subtitle: string;
  icon: string;
  chapters: ChapterMeta[];
}

/* ===== Color Engine Types ===== */

export interface HSL {
  h: number; // 0-360
  s: number; // 0-100
  l: number; // 0-100
}

export interface RGB {
  r: number; // 0-255
  g: number; // 0-255
  b: number; // 0-255
}

export interface ColorRelation {
  name: string;
  nameEn: string;
  description: string;
  getColors: (baseHue: number) => number[]; // returns array of hues
}

/* ===== Glossary Types ===== */

export type GlossaryCategory =
  | 'color'        // 色彩类
  | 'composition'  // 构图类
  | 'technique'    // 技法类
  | 'movement'     // 流派类
  | 'material'     // 材料类
  | 'anatomy'      // 解剖类
  | 'chinese'      // 中国画专用
  | 'general';     // 通用

export interface GlossaryEntry {
  term: string;
  termEn: string;
  category: GlossaryCategory;
  definition: string;
  relatedTerms?: string[];
}
