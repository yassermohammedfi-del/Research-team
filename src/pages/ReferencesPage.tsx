import {useState} from 'react';
import {ExternalLink, Home} from 'lucide-react';
import {useAppContext} from '../context/AppContext.tsx';
import type {AppRoute, ReferenceItem} from '../types/research.ts';
import {buildRouteHref} from '../utils/routing.ts';

interface ReferencesPageProps {
  onNavigate: (route: AppRoute) => void;
}

const CATEGORIES: Array<'All' | ReferenceItem['category']> = [
  'All',
  'Intel',
  'IBM',
  'NASA',
  'IEA',
  'SPEC',
  'IEEE',
  'Hardware Docs',
];

export function ReferencesPage({onNavigate}: ReferencesPageProps) {
  const {language, cms, t} = useAppContext();
  const isAr = language === 'ar';
  const [selectedCategory, setSelectedCategory] = useState<'All' | ReferenceItem['category']>('All');

  const filtered =
    selectedCategory === 'All'
      ? cms.references
      : cms.references.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <div className="border-b border-[#E4E4E7] bg-[#FFFFFF] dark:border-[#2D2D32] dark:bg-[#18181B]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-11 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-[#52525B] dark:text-[#A1A1AA]">
            <a
              href={buildRouteHref('/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-1.5 text-[#141416] dark:text-[#FFFFFF] font-medium hover:underline"
            >
              <Home className="h-3.5 w-3.5" />
              <span>{isAr ? 'الصفحة الرئيسية' : 'Home'}</span>
            </a>
            <span aria-hidden="true">/</span>
            <span>{isAr ? 'المراجع العلمية' : 'References'}</span>
          </div>

          <h1 className="mt-4 font-display text-2xl font-bold text-[#141416] dark:text-[#FFFFFF] sm:text-3xl">
            {isAr ? 'قائمة المراجع والمصادر العلمية' : 'Scientific References & Primary Sources'}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            {isAr
              ? 'قائمة المصادر العلمية والتقارير الدولية والمعايير الهندسية المعتمدة في إعداد فصول البحث.'
              : 'Primary institutional publications, energy agency reports, and standardized hardware benchmarks cited across this study.'}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div
          role="tablist"
          aria-label={isAr ? 'تصفية المراجع حسب الجهة' : 'Filter references by publisher'}
          className="flex flex-wrap items-center gap-1.5 border border-[#E4E4E7] bg-[#FFFFFF] p-1.5 dark:border-[#2D2D32] dark:bg-[#18181B]"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const label = category === 'All' && isAr ? 'الكل' : category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#141416] text-[#FFFFFF] dark:bg-[#F4F4F5] dark:text-[#111113]'
                    : 'text-[#52525B] hover:bg-[#F2F2F3] hover:text-[#141416] dark:text-[#A1A1AA] dark:hover:bg-[#222226] dark:hover:text-[#FFFFFF]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 divide-y divide-[#E4E4E7] border border-[#E4E4E7] bg-[#FFFFFF] dark:divide-[#2D2D32] dark:border-[#2D2D32] dark:bg-[#18181B]">
          {filtered.map((ref, idx) => (
            <article key={ref.id} className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[#78716C] dark:text-[#A8A29E] tabular-nums">
                    [{String(idx + 1).padStart(2, '0')}]
                  </span>
                  <span className="font-semibold text-[#141416] dark:text-[#FFFFFF]">{ref.publisher}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{ref.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {isAr ? 'يخدم: ' : 'Supports: '}
                    {t(ref.supportsAxis)}
                  </span>
                </div>
                <span className="text-[11px] font-mono">{ref.category}</span>
              </div>

              <h2 className="mt-2 font-display text-base font-bold text-[#141416] dark:text-[#FFFFFF]" dir="ltr">
                {ref.title}
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {t(ref.annotation)}
              </p>

              <div className="mt-3">
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141416] dark:text-[#FFFFFF] hover:underline break-all"
                  dir="ltr"
                >
                  <span>{ref.url}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
