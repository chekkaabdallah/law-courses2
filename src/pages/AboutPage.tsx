import { Scale, BookOpen, Target, ListChecks } from 'lucide-react';
import { LECTURES } from '../data/lectures';
import type { Lecture } from '../data/lectures';

interface Props {
  onSelect: (lecture: Lecture) => void;
}

export default function AboutPage({ onSelect }: Props) {
  return (
    <section className="container-page py-12 lg:py-16">
      <div className="mx-auto max-w-3xl">
        <p className="inline-flex items-center gap-2 rounded-full bg-navy-50 px-4 py-1.5 text-xs font-bold text-navy-700">
          <Scale className="h-4 w-4 text-gold-600" aria-hidden />
          حول المقياس
        </p>
        <h1 className="mt-5 text-3xl font-extrabold leading-snug text-navy-800 sm:text-4xl">
          مدخل إلى العلوم القانونية
        </h1>
        <p className="mt-5 text-base leading-9 text-ink-700">
          مقياس أساسي يُدرَّس لطلبة السنة الأولى جذع مشترك شعبة العلوم الاقتصادية والتجارية، يهدف
          إلى تعريف الطالب بمفهوم القانون والقاعدة القانونية ومصادره وتطبيقه، فضلاً عن الحقوق
          وأنواعها والالتزامات والمسؤولية القانونية والتنظيم القضائي.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {[
            { icon: Target, title: 'هدف المقياس', text: 'تكوين أسس قانونية سليمة يدخل بها الطالب إلى علوم القانون.' },
            { icon: BookOpen, title: 'طريقة العمل', text: 'محاضرات منصة مرتبة يمكن عرضها ومراجعتها في أي وقت.' },
            { icon: ListChecks, title: 'المرجع', text: 'دروس مبسطة ومركزة تحت إشراف الأستاذ الدكتور شكة عبد الله.' },
          ].map((c) => (
            <div key={c.title} className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/15">
                <c.icon className="h-5 w-5 text-gold-600" aria-hidden />
              </span>
              <h2 className="mt-4 text-base font-extrabold text-navy-800">{c.title}</h2>
              <p className="mt-2 text-sm leading-7 text-ink-600">{c.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-navy-800 p-8">
          <h2 className="text-lg font-extrabold text-white">خطة المقياس — {LECTURES.length} محاضرات</h2>
          <ol className="mt-6 space-y-3">
            {LECTURES.map((l) => (
              <li key={l.id}>
                <button
                  type="button"
                  onClick={() => onSelect(l)}
                  className="flex w-full items-center gap-3 rounded-xl bg-white/5 px-4 py-3 text-right transition-colors hover:bg-white/10"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold-500/20 text-xs font-extrabold text-gold-500">
                    {l.label}
                  </span>
                  <span className="text-sm font-bold text-ink-100">{l.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
