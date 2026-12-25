import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LecturesPage from './pages/LecturesPage';
import LectureViewer from './pages/LectureViewer';
import AboutPage from './pages/AboutPage';
import { LECTURES, saveLastLectureId } from './data/lectures';
import type { Lecture } from './data/lectures';

type View = 'home' | 'lectures' | 'about' | `lecture-${number}`;

function parseHash(): View {
  const h = window.location.hash.replace(/^#\/?/, '');
  if (h.startsWith('lecture-')) {
    const id = Number(h.slice('lecture-'.length));
    if (LECTURES.some((l) => l.id === id)) return `lecture-${id}`;
  }
  if (h === 'lectures' || h === 'about') return h;
  return 'home';
}

export default function App() {
  const [view, setView] = useState<View>(() => parseHash());
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onHash = () => setView(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = 'ar';
  }, []);

  const openLecture = useCallback((lecture: Lecture) => {
    window.location.hash = `#/lecture-${lecture.id}`;
    setView(`lecture-${lecture.id}`);
    saveLastLectureId(lecture.id);
  }, []);

  const goLibrary = useCallback(() => {
    window.location.hash = '#/lectures';
    setView('lectures');
  }, []);

  const current: Lecture | null =
    view.startsWith('lecture-')
      ? LECTURES.find((l) => l.id === Number(view.slice('lecture-'.length))) ?? null
      : null;

  return (
    <div className="flex min-h-screen flex-col">
      <Header currentView={view} />

      <main className="flex-1">
        {view === 'home' && <HomePage onSelect={openLecture} />}
        {view === 'lectures' && <LecturesPage selectedId={current?.id ?? null} onSelect={openLecture} />}
        {current && (
          <LectureViewer
            key={current.id}
            lecture={current}
            onNavigate={openLecture}
            onBackToLibrary={goLibrary}
          />
        )}
        {view === 'about' && <AboutPage onSelect={openLecture} />}
      </main>

      <Footer />

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="العودة إلى الأعلى"
          className="fixed bottom-6 left-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-navy-800 text-gold-500 shadow-card-hover transition-all hover:bg-navy-700 hover:shadow-gold"
        >
          <ArrowUp className="h-5 w-5" aria-hidden />
        </button>
      )}
    </div>
  );
}
