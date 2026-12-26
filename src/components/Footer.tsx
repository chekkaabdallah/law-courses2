import { Scale, BookOpen, GraduationCap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy-800 text-ink-100">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
              <Scale className="h-6 w-6 text-gold-500" aria-hidden />
            </span>
            <div>
              <p className="text-lg font-extrabold text-white">بوابة المحاضرات</p>
              <p className="text-sm font-semibold text-gold-500">مدخل إلى العلوم القانونية</p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-7 text-ink-200">
            منصة تعليمية لتقديم محاضرات المقياس بشكل منظم وسهل الوصول، تساعد الطالب على التعلم
            والمراجعة والاستعداد للامتحانات.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-extrabold uppercase tracking-wide text-gold-500">
            روابط سريعة
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#/home" className="inline-flex items-center gap-2 hover:text-gold-500">
                <BookOpen className="h-4 w-4" aria-hidden /> الرئيسية
              </a>
            </li>
            <li>
              <a href="#/lectures" className="inline-flex items-center gap-2 hover:text-gold-500">
                <GraduationCap className="h-4 w-4" aria-hidden /> المحاضرات
              </a>
            </li>
            <li>
              <a href="#/about" className="inline-flex items-center gap-2 hover:text-gold-500">
                <Scale className="h-4 w-4" aria-hidden /> حول المقياس
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-extrabold uppercase tracking-wide text-gold-500">
            إعداد وتقديم
          </h3>
          <p className="text-sm font-bold text-white">الدكتور شكة عبد الله</p>
          <p className="mt-1 text-sm text-ink-200">سنة أولى جذع مشترك — علوم اقتصادية وتجارية وعلوم التسيير</p>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <p className="container-page text-center text-xs text-ink-300">
          جميع الحقوق محفوظة © {new Date().getFullYear()} بوابة المحاضرات — د. شكة عبدالله
        </p>
      </div>
    </footer>
  );
}
