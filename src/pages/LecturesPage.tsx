import { useMemo, useState } from 'react';
import { Search, X, BookOpen } from 'lucide-react';
import { LECTURES } from '../data/lectures';
import type { Lecture } from '../data/lectures';
import LectureCard from '../components/LectureCard';

interface Props {
  selectedId: number | null;
  onSelect: (lecture: Lecture) => void;
}

export default function LecturesPage({ selectedId, onSelect }: Props) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim();
    if (!q) return LECTURES;
    return LECTURES.filter((l) => l.title.includes(q));
  }, [query]);

  return (
    <section className="container-page py-12 lg:py-16">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-navy-800">مكتبة المحاضرات</h1>
          <p className="mt-2 text-sm leading-7 text-ink-600">
            {LECTURES.length} محاضرات — مرتبة حسب التسلسل الأصلي للمقياس.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search
            className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث بعنوان المحاضرة..."
            aria-label="البحث في المحاضرات"
            className="w-full rounded-xl border border-navy-100 bg-white py-3 pl-10 pr-11 text-sm font-semibold text-navy-800 shadow-card transition-colors placeholder:font-normal placeholder:text-ink-400 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/25"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-400 hover:text-navy-800"
              aria-label="مسح البحث"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-16 flex flex-col items-center justify-center rounded-3xl border border-dashed border-navy-200 bg-white/60 py-20 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-50">
            <BookOpen className="h-8 w-8 text-navy-300" aria-hidden />
          </span>
          <h2 className="mt-5 text-lg font-extrabold text-navy-800">لا توجد نتائج مطابقة</h2>
          <p className="mt-2 max-w-xs text-sm text-ink-600">
            لم نجد محاضرة بعنوان يطابق «{query}». جرّب كلمات أخرى.
          </p>
          <button type="button" onClick={() => setQuery('')} className="btn-outline mt-6">
            إظهار جميع المحاضرات
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((lecture, i) => (
            <LectureCard
              key={lecture.id}
              lecture={lecture}
              selected={lecture.id === selectedId}
              onSelect={onSelect}
              index={i}
            />
          ))}
        </div>
      )}
    </section>
  );
}
