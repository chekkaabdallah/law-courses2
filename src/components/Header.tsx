import { useEffect, useState } from 'react';
import { Menu, X, Scale } from 'lucide-react';

const NAV_LINKS = [
  { label: 'الرئيسية', href: '#/home' },
  { label: 'المحاضرات', href: '#/lectures' },
  { label: 'حول المقياس', href: '#/about' },
];

export default function Header({ currentView }: { currentView: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [currentView]);

  const isActive = (href: string) => {
    if (href === '#/lectures') {
      return currentView.startsWith('lecture-') || currentView === 'lectures';
    }
    return currentView === href.slice(2);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-navy-100 bg-white/90 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-20">
        <a href="#/home" className="flex items-center gap-3" aria-label="الرئيسية">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-800 shadow-card">
            <Scale className="h-6 w-6 text-gold-500" aria-hidden />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold text-navy-800">بوابة المحاضرات</span>
            <span className="block text-xs font-semibold text-gold-600">
              مدخل إلى العلوم القانونية
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="التنقل الرئيسي">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? 'page' : undefined}
              className={`rounded-lg px-4 py-2 text-sm font-bold transition-colors duration-200 ${
                isActive(link.href)
                  ? 'bg-navy-50 text-navy-800'
                  : 'text-ink-600 hover:bg-navy-50 hover:text-navy-800'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a href="#/lectures" className="btn-gold mr-2 !px-5 !py-2.5">
            ابدأ التعلم
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy-100 text-navy-800 transition-colors hover:bg-navy-50 md:hidden"
          aria-expanded={open}
          aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
        >
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-navy-100 bg-white px-4 pb-5 pt-2 md:hidden"
          aria-label="التنقل في الجوال"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`block rounded-lg px-4 py-3 text-sm font-bold transition-colors ${
                isActive(link.href) ? 'bg-navy-50 text-navy-800' : 'text-ink-700 hover:bg-navy-50'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a href="#/lectures" className="btn-gold mt-2 w-full">
            ابدأ التعلم
          </a>
        </nav>
      )}
    </header>
  );
}
