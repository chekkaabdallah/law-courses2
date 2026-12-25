import { useEffect, useRef, useState } from 'react';
import {
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  ExternalLink,
  Download,
  FileText,
  AlertTriangle,
  List,
} from 'lucide-react';
import { LECTURES } from '../data/lectures';
import type { Lecture } from '../data/lectures';

interface Props {
  lecture: Lecture;
  onNavigate: (lecture: Lecture) => void;
  onBackToLibrary: () => void;
}

export default function LectureViewer({ lecture, onNavigate, onBackToLibrary }: Props) {
  const index = LECTURES.findIndex((l) => l.id === lecture.id);
  const prev = index > 0 ? LECTURES[index - 1] : null;
  const next = index < LECTURES.length - 1 ? LECTURES[index + 1] : null;
  const [frameState, setFrameState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [attempt, setAttempt] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setFrameState('loading');
    setAttempt(0);
    window.scrollTo({ top: 0 });

    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, [lecture.id]);

  useEffect(() => {
    if (frameState !== 'loading') return;
    timerRef.current = window.setTimeout(() => setFrameState('error'), 30000);
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, [frameState, attempt]);

  return (
    <section className="container-page py-8 lg:py-10">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-800 text-gold-500">
            <FileText className="h-6 w-6" aria-hidden />
          </span>
          <div>
            <p className="text-xs font-bold text-gold-600">
              المحاضرة {lecture.label} من {LECTURES[LECTURES.length - 1].label}
            </p>
            <h1 className="mt-1 text-xl font-extrabold leading-8 text-navy-800 sm:text-2xl">
              {lecture.title}
            </h1>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={lecture.file}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline !px-4 !py-2"
          >
            <ExternalLink className="h-4 w-4" aria-hidden />
            فتح في نافذة مستقلة
          </a>
          <a href={lecture.file} download className="btn-outline !px-4 !py-2">
            <Download className="h-4 w-4" aria-hidden />
            تحميل
          </a>
        </div>
      </div>

      {frameState === 'loading' && (
        <div
          className="mt-6 h-1 w-full overflow-hidden rounded-full bg-navy-100"
          role="status"
          aria-label="جارٍ تحميل المحاضرة"
        >
          <div className="h-full w-1/2 animate-shimmer rounded-full bg-gradient-to-l from-gold-500 via-navy-300 to-gold-500 bg-[length:200%_100%]" />
        </div>
      )}

      <div className="relative mt-6 overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card">
        <iframe
          key={`${lecture.id}-${attempt}`}
          src={lecture.file}
          title={lecture.title}
          className="h-[75vh] w-full bg-white"
          onLoad={() => setFrameState('ready')}
        />
        {frameState === 'loading' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-white">
            <span
              className="h-12 w-12 animate-spin rounded-full border-4 border-navy-100 border-t-gold-500"
              aria-hidden
            />
            <p className="text-sm font-bold text-ink-600">جارٍ تحميل المحاضرة...</p>
          </div>
        )}
        {frameState === 'error' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-white px-6 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50">
              <AlertTriangle className="h-7 w-7 text-amber-500" aria-hidden />
            </span>
            <h2 className="text-lg font-extrabold text-navy-800">تعذر عرض المحاضرة</h2>
            <p className="max-w-sm text-sm leading-7 text-ink-600">
              حدثت مشكلة أثناء تحميل محتوى المحاضرة. يمكنك المحاولة مرة أخرى أو فتحها في نافذة
              مستقلة أو تحميلها.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setFrameState('loading');
                  setAttempt((a) => a + 1);
                }}
                className="btn-primary !py-2.5"
              >
                إعادة المحاولة
              </button>
              <a href={lecture.file} target="_blank" rel="noopener noreferrer" className="btn-outline !py-2.5">
                <ExternalLink className="h-4 w-4" aria-hidden />
                فتح في نافذة مستقلة
              </a>
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 flex flex-col-reverse items-stretch gap-3 border-t border-navy-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
        {prev ? (
          <button
            type="button"
            onClick={() => onNavigate(prev)}
            className="btn-outline justify-between !px-5 sm:max-w-[45%]"
          >
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
            <span className="truncate">
              <span className="block text-[10px] font-semibold text-ink-500">المحاضرة السابقة</span>
              <span className="block text-sm font-bold text-navy-800">{prev.title}</span>
            </span>
          </button>
        ) : (
          <span className="hidden sm:block sm:w-[45%]" aria-hidden />
        )}

        <button type="button" onClick={onBackToLibrary} className="btn-primary !py-2.5">
          <List className="h-4 w-4" aria-hidden />
          قائمة المحاضرات
        </button>

        {next ? (
          <button
            type="button"
            onClick={() => onNavigate(next)}
            className="btn-outline justify-between !px-5 sm:max-w-[45%]"
          >
            <span className="truncate text-left">
              <span className="block text-[10px] font-semibold text-ink-500">المحاضرة التالية</span>
              <span className="block text-sm font-bold text-navy-800">{next.title}</span>
            </span>
            <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden />
          </button>
        ) : (
          <span className="hidden sm:block sm:w-[45%]" aria-hidden />
        )}
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="btn-outline mt-4 w-full sm:w-auto"
      >
        <ArrowRight className="h-4 w-4 rotate-90" aria-hidden />
        العودة إلى الأعلى
      </button>
    </section>
  );
}
