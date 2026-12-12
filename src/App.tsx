import { lazy, Suspense, useSyncExternalStore, type ComponentType } from 'react';
import { Dashboard } from './components/Dashboard';
import { Reader } from './components/Reader';
import { chapters } from './lib/reader';
import type { ChapterId } from './types';
import './reader.css';

const lessons: Record<ChapterId, ComponentType> = {
  'line-and-shape': lazy(() => import('./components/LineAndShapeLesson').then(m => ({ default: m.LineAndShapeLesson }))),
  'perspective': lazy(() => import('./components/PerspectiveLesson').then(m => ({ default: m.PerspectiveLesson }))),
  'light-and-shadow': lazy(() => import('./components/LightAndShadowLesson').then(m => ({ default: m.LightAndShadowLesson }))),
  'color-theory': lazy(() => import('./components/ColorTheoryLesson').then(m => ({ default: m.ColorTheoryLesson }))),
  'composition-rules': lazy(() => import('./components/CompositionLesson').then(m => ({ default: m.CompositionLesson }))),
  'design-principles': lazy(() => import('./components/DesignPrinciplesLesson').then(m => ({ default: m.DesignPrinciplesLesson }))),
  'figure-and-gesture': lazy(() => import('./components/FigureLesson').then(m => ({ default: m.FigureLesson }))),
  'drawing': lazy(() => import('./components/DrawingLesson').then(m => ({ default: m.DrawingLesson }))),
  'watercolor': lazy(() => import('./components/WatercolorLesson').then(m => ({ default: m.WatercolorLesson }))),
  'oil-painting': lazy(() => import('./components/OilPaintingLesson').then(m => ({ default: m.OilPaintingLesson }))),
  'chinese-painting': lazy(() => import('./components/ChinesePaintingLesson').then(m => ({ default: m.ChinesePaintingLesson }))),
  'classical-renaissance': lazy(() => import('./components/ClassicalRenaissanceLesson').then(m => ({ default: m.ClassicalRenaissanceLesson }))),
  'baroque-romanticism': lazy(() => import('./components/BaroqueToRomanticismLesson').then(m => ({ default: m.BaroqueToRomanticismLesson }))),
  'impressionism': lazy(() => import('./components/ImpressionismLesson').then(m => ({ default: m.ImpressionismLesson }))),
  'modern-contemporary': lazy(() => import('./components/ModernContemporaryLesson').then(m => ({ default: m.ModernContemporaryLesson }))),
  'chinese-art-history': lazy(() => import('./components/ChineseArtHistoryLesson').then(m => ({ default: m.ChineseArtHistoryLesson }))),
  'japanese-art': lazy(() => import('./components/JapaneseArtLesson').then(m => ({ default: m.JapaneseArtLesson }))),
  'how-to-read': lazy(() => import('./components/HowToReadPaintingLesson').then(m => ({ default: m.HowToReadPaintingLesson }))),
  'material-technique': lazy(() => import('./components/MaterialTechniqueLesson').then(m => ({ default: m.MaterialTechniqueLesson }))),
  'glossary': lazy(() => import('./components/GlossaryLesson').then(m => ({ default: m.GlossaryLesson }))),
};

function watchRoute(listener: () => void) {
  window.addEventListener('hashchange', listener);
  return () => window.removeEventListener('hashchange', listener);
}

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

function App() {
  const hash = useSyncExternalStore(watchRoute, () => window.location.hash);
  const [id, section] = hash.slice(1).split('/');
  const chapter = chapters.find(c => c.id === id);
  if (!chapter) return <Dashboard />;

  const Lesson = lessons[chapter.id];
  return (
    <Suspense fallback={<p className="reader-loading" role="status">正在翻到《{chapter.title}》…</p>}>
      <Reader key={chapter.id} chapter={chapter} section={section}>
        <Lesson />
      </Reader>
    </Suspense>
  );
}

export default App;
