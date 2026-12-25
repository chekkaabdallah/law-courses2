export interface Lecture {
  id: number;
  label: string;
  title: string;
  /** Path under public/, served verbatim and loaded in the viewer iframe */
  file: string;
}

export const LECTURES: Lecture[] = [
  {
    id: 1,
    label: '01',
    title: 'مفهوم القانون وعلاقته بالعلوم الاجتماعية',
    file: 'lectures/coure01_law_social_sciences.html',
  },
  {
    id: 2,
    label: '02',
    title: 'القاعدة القانونية وخصائصها',
    file: 'lectures/course02_al_qaida_al_qanuniya.html',
  },
  {
    id: 3,
    label: '03',
    title: 'تقسيمات القانون',
    file: 'lectures/course03_taqsimat_al_qanun.html',
  },
  {
    id: 4,
    label: '04',
    title: 'مصادر القانون',
    file: 'lectures/course04_masadir_al_qanun.html',
  },
  {
    id: 5,
    label: '05-06',
    title: 'تطبيق القانون',
    file: 'lectures/course05_06_tatbiq_al_qanun.html',
  },
  {
    id: 6,
    label: '07',
    title: 'الحقوق وأنواعها',
    file: 'lectures/course07_al_huquq_wa_anwaouha.html',
  },
  {
    id: 7,
    label: '08',
    title: 'أشخاص الحق ومحله',
    file: 'lectures/course08_ashkhas_al_haq_wa_mahalluhu.html',
  },
  {
    id: 8,
    label: '09',
    title: 'إثبات الحق وانقضاؤه',
    file: 'lectures/course09_ithbat_wa_inqida_al_haq.html',
  },
  {
    id: 9,
    label: '10',
    title: 'المسؤولية القانونية',
    file: 'lectures/course10_al_masouliya_al_qanuniya.html',
  },
  {
    id: 10,
    label: '11',
    title: 'التنظيم القضائي',
    file: 'lectures/course11_al_tanzim_al_qadai.html',
  },
];

const STORAGE_KEY = 'law-portal:continue-lecture';

export function loadLastLectureId(): number | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return null;
    const id = Number(raw);
    return LECTURES.some((l) => l.id === id) ? id : null;
  } catch {
    return null;
  }
}

export function saveLastLectureId(id: number): void {
  try {
    localStorage.setItem(STORAGE_KEY, String(id));
  } catch {
    // storage unavailable (private mode) — the continue feature is optional
  }
}

export const HERO_IMAGE =
  'https://images.pexels.com/photos/6077091/pexels-photo-6077091.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
