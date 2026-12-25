import { GraduationCap, BookOpen, Award, ArrowLeft, Search, FileText } from 'lucide-react';
import LectureCard from '../components/LectureCard';
import { LECTURES, HERO_IMAGE, loadLastLectureId } from '../data/lectures';
import type { Lecture } from '../data/lectures';

interface Props {
  onSelect: (lecture: Lecture) => void;
}

export default function HomePage({ onSelect }: Props) {
  const lastId = loadLastLectureId();
  const lastLecture = lastId !== null ? LECTURES.find((l) => l.id === lastId) : undefined;

  return (
    <>
      <section className="relative overflow-hidden bg-navy-800">
        <div
          className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-40 -right-20 h-[28rem] w-[28rem] rounded-full bg-navy-500/20 blur-3xl"
          aria-hidden
        />
        <div className="container-page relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-gold-500">
              <GraduationCap className="h-4 w-4" aria-hidden />
              سنة أولى جذع مشترك — علوم اقتصادية وتجارية
            </p>
            <h1 className="animate-fade-up mt-6 text-4xl font-extrabold leading-[1.25] text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.3]">
              رحلتك في فهم القانون
              <span className="text-gold-500"> تبدأ هنا</span>
            </h1>
            <p className="animate-fade-up mt-6 max-w-lg text-lg leading-9 text-ink-200">
              محتوى علمي منظم يساعدك على التعلم والمراجعة والاستعداد للامتحانات.
            </p>
            <div className="animate-fade-up mt-8 flex flex-wrap items-center gap-4">
              <a href="#/lectures" className="btn-gold text-base">
                ابدأ التعلم
                <ArrowLeft className="h-5 w-5" aria-hidden />
              </a>
              {lastLecture && (
                <a href={`#/lecture-${lastLecture.id}`} className="btn-outline !bg-transparent !border-white/20 !text-white hover:!bg-white/10">
                  متابعة التعلم
                </a>
              )}
            </div>

            <dl className="animate-fade-up mt-12 grid max-w-md grid-cols-3 gap-4">
              {[
                { icon: BookOpen, value: LECTURES.length, label: 'محاضرة متكاملة' },
                { icon: FileText, value: LECTURES.length, label: 'وثيقة تعليمية' },
                { icon: Award, value: '١٠٠٪', label: 'مجاني ومفتوح' },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl bg-white/5 px-4 py-4 text-center backdrop-blur-sm">
                  <s.icon className="mx-auto h-5 w-5 text-gold-500" aria-hidden />
                  <dd className="mt-2 text-2xl font-extrabold text-white">{s.value}</dd>
                  <dt className="mt-1 text-xs font-semibold text-ink-200">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative hidden lg:block">
            <div
              className="overflow-hidden rounded-3xl border border-white/10 shadow-2xl"
              style={{ transform: 'rotate(-1.5deg)' }}
            >
              <img
                src={HERO_IMAGE}
                alt="مكتبة قانونية مع ميزان العدالة وكتب القانون"
                className="aspect-[4/3] w-full object-cover"
                loading="eager"
              />
            </div>
            <div
              className="absolute -bottom-6 -right-6 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-2xl"
              style={{ transform: 'rotate(1.5deg)' }}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/15">
                <BookOpen className="h-6 w-6 text-gold-600" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-extrabold text-navy-800">إعداد وتقديم</p>
                <p className="text-sm font-semibold text-ink-600">أ.د. شكة عبد الله</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-16 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl font-extrabold text-navy-800 sm:text-3xl">المحاضرات</h2>
            <p className="mt-2 text-sm leading-7 text-ink-600">
              جميع محاضرات المقياس مرتبة حسب تسلسلها الأصلي.
            </p>
          </div>
          <a href="#/lectures" className="btn-outline">
            <Search className="h-4 w-4" aria-hidden />
            استعراض كل المحاضرات
          </a>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {LECTURES.slice(0, 4).map((lecture, i) => (
            <LectureCardWrapper key={lecture.id} lecture={lecture} onSelect={onSelect} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}

function LectureCardWrapper({
  lecture,
  onSelect,
  index,
}: {
  lecture: Lecture;
  onSelect: (lecture: Lecture) => void;
  index: number;
}) {
  return <LectureCard lecture={lecture} selected={false} onSelect={onSelect} index={index} />;
}
