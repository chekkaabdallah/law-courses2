import { BookOpen, ArrowLeft } from 'lucide-react';
import type { Lecture } from '../data/lectures';

interface Props {
  lecture: Lecture;
  selected: boolean;
  onSelect: (lecture: Lecture) => void;
  index: number;
}

export default function LectureCard({ lecture, selected, onSelect, index }: Props) {
  return (
    <article
      className={`group animate-fade-up rounded-2xl border bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover ${
        selected ? 'border-gold-500 ring-2 ring-gold-500/30' : 'border-navy-100 hover:border-navy-200'
      }`}
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
            selected ? 'bg-gold-500 text-navy-900' : 'bg-navy-50 text-navy-800 group-hover:bg-navy-800 group-hover:text-gold-500'
          }`}
        >
          <BookOpen className="h-6 w-6" aria-hidden />
        </span>
        <span
          className={`rounded-lg px-3 py-1 text-xs font-extrabold tracking-wide ${
            selected ? 'bg-gold-100 text-gold-800' : 'bg-navy-50 text-navy-600'
          }`}
        >
          {lecture.label}
        </span>
      </div>

      <h3 className="mt-5 min-h-[3.5rem] text-base font-extrabold leading-7 text-navy-800">
        {lecture.title}
      </h3>

      {selected && (
        <p className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-gold-50 px-2.5 py-1 text-xs font-bold text-gold-700">
          المحاضرة الحالية
        </p>
      )}

      <button
        type="button"
        onClick={() => onSelect(lecture)}
        aria-label={`عرض المحاضرة: ${lecture.title}`}
        className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-all duration-200 active:scale-[0.98] ${
          selected
            ? 'bg-gold-500 text-navy-900 shadow-gold hover:bg-gold-400'
            : 'border border-navy-200 bg-white text-navy-800 hover:border-navy-800 hover:bg-navy-800 hover:text-white'
        }`}
      >
        عرض المحاضرة
        <ArrowLeft className="h-4 w-4" aria-hidden />
      </button>
    </article>
  );
}
