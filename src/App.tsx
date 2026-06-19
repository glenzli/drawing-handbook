import { useState, lazy, Suspense } from 'react';
import { Dashboard } from './components/Dashboard';
import { CURRICULUM } from './lib/curriculum';
import type { AppState, ChapterId } from './types';
import { ChevronLeft } from 'lucide-react';

/* ===== Lazy-loaded lessons ===== */
// Part 1: Fundamentals
const LineAndShapeLesson = lazy(() => import('./components/LineAndShapeLesson').then(m => ({ default: m.LineAndShapeLesson })));
const PerspectiveLesson = lazy(() => import('./components/PerspectiveLesson').then(m => ({ default: m.PerspectiveLesson })));
const LightAndShadowLesson = lazy(() => import('./components/LightAndShadowLesson').then(m => ({ default: m.LightAndShadowLesson })));
const ColorTheoryLesson = lazy(() => import('./components/ColorTheoryLesson').then(m => ({ default: m.ColorTheoryLesson })));

// Part 2-6: placeholder for future phases
// Part 2: Composition & Design
const CompositionLesson = lazy(() => import('./components/CompositionLesson').then(m => ({ default: m.CompositionLesson })));
const DesignPrinciplesLesson = lazy(() => import('./components/DesignPrinciplesLesson').then(m => ({ default: m.DesignPrinciplesLesson })));
const FigureLesson = lazy(() => import('./components/FigureLesson').then(m => ({ default: m.FigureLesson })));

// Part 3: Mediums & Techniques
const DrawingLesson = lazy(() => import('./components/DrawingLesson').then(m => ({ default: m.DrawingLesson })));
const WatercolorLesson = lazy(() => import('./components/WatercolorLesson').then(m => ({ default: m.WatercolorLesson })));
const OilPaintingLesson = lazy(() => import('./components/OilPaintingLesson').then(m => ({ default: m.OilPaintingLesson })));
const ChinesePaintingLesson = lazy(() => import('./components/ChinesePaintingLesson').then(m => ({ default: m.ChinesePaintingLesson })));

// Part 4: Western Art History
const ClassicalRenaissanceLesson = lazy(() => import('./components/ClassicalRenaissanceLesson').then(m => ({ default: m.ClassicalRenaissanceLesson })));
const BaroqueToRomanticismLesson = lazy(() => import('./components/BaroqueToRomanticismLesson').then(m => ({ default: m.BaroqueToRomanticismLesson })));
const ImpressionismLesson = lazy(() => import('./components/ImpressionismLesson').then(m => ({ default: m.ImpressionismLesson })));
const ModernContemporaryLesson = lazy(() => import('./components/ModernContemporaryLesson').then(m => ({ default: m.ModernContemporaryLesson })));

// Part 5: Eastern Art History
const ChineseArtHistoryLesson = lazy(() => import('./components/ChineseArtHistoryLesson').then(m => ({ default: m.ChineseArtHistoryLesson })));
const JapaneseArtLesson = lazy(() => import('./components/JapaneseArtLesson').then(m => ({ default: m.JapaneseArtLesson })));

// Part 6: Appreciation & Methodology
const HowToReadPaintingLesson = lazy(() => import('./components/HowToReadPaintingLesson').then(m => ({ default: m.HowToReadPaintingLesson })));
const MaterialTechniqueLesson = lazy(() => import('./components/MaterialTechniqueLesson').then(m => ({ default: m.MaterialTechniqueLesson })));
const GlossaryLesson = lazy(() => import('./components/GlossaryLesson').then(m => ({ default: m.GlossaryLesson })));

const Loading = () => (
  <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)', fontFamily: 'var(--font-serif)' }}>
    加载中…
  </div>
);

function App() {
  const [appState, setAppState] = useState<AppState>({
    view: 'dashboard',
    activeChapter: null,
  });

  const handleSelectChapter = (chapter: ChapterId) => {
    setAppState({ view: 'chapter', activeChapter: chapter });
    window.scrollTo({ top: 0 });
  };

  const handleBackToDashboard = () => {
    setAppState({ view: 'dashboard', activeChapter: null });
    window.scrollTo({ top: 0 });
  };

  // Find current chapter metadata
  const currentChapter = appState.activeChapter
    ? CURRICULUM.flatMap(p => p.chapters).find(c => c.id === appState.activeChapter)
    : null;

  const renderContent = () => {
    if (appState.view === 'dashboard') {
      return <Dashboard onSelectChapter={handleSelectChapter} />;
    }

    return (
      <div className="app-container">
        <div className="top-nav-bar">
          <button onClick={handleBackToDashboard} className="btn-back">
            <ChevronLeft className="icon-inline" />
            返回目录
          </button>
          {currentChapter && (
            <div className="nav-chapter-info">
              <span className="nav-chapter-number">第 {currentChapter.number} 章</span>
              <span className="nav-separator">·</span>
              <span>{currentChapter.title}</span>
            </div>
          )}
        </div>
        <div className="app-content-area">
          <Suspense fallback={<Loading />}>
            {appState.activeChapter === 'line-and-shape' && <LineAndShapeLesson />}
            {appState.activeChapter === 'perspective' && <PerspectiveLesson />}
            {appState.activeChapter === 'light-and-shadow' && <LightAndShadowLesson />}
            {appState.activeChapter === 'color-theory' && <ColorTheoryLesson />}

            {/* Part 2: Composition & Design */}
            {appState.activeChapter === 'composition-rules' && <CompositionLesson />}
            {appState.activeChapter === 'design-principles' && <DesignPrinciplesLesson />}
            {appState.activeChapter === 'figure-and-gesture' && <FigureLesson />}

            {/* Part 3: Mediums & Techniques */}
            {appState.activeChapter === 'drawing' && <DrawingLesson />}
            {appState.activeChapter === 'watercolor' && <WatercolorLesson />}
            {appState.activeChapter === 'oil-painting' && <OilPaintingLesson />}
            {appState.activeChapter === 'chinese-painting' && <ChinesePaintingLesson />}

            {/* Part 4: Western Art History */}
            {appState.activeChapter === 'classical-renaissance' && <ClassicalRenaissanceLesson />}
            {appState.activeChapter === 'baroque-romanticism' && <BaroqueToRomanticismLesson />}
            {appState.activeChapter === 'impressionism' && <ImpressionismLesson />}
            {appState.activeChapter === 'modern-contemporary' && <ModernContemporaryLesson />}

            {/* Part 5: Eastern Art History */}
            {appState.activeChapter === 'chinese-art-history' && <ChineseArtHistoryLesson />}
            {appState.activeChapter === 'japanese-art' && <JapaneseArtLesson />}

            {/* Part 6: Appreciation & Methodology */}
            {appState.activeChapter === 'how-to-read' && <HowToReadPaintingLesson />}
            {appState.activeChapter === 'material-technique' && <MaterialTechniqueLesson />}
            {appState.activeChapter === 'glossary' && <GlossaryLesson />}
          </Suspense>
        </div>
      </div>
    );
  };

  return (
    <div style={{ height: '100%', width: '100%', minHeight: '100vh' }}>
      {renderContent()}
    </div>
  );
}

export default App;
