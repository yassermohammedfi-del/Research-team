import {ArrowLeft, ArrowRight, Home, UserCheck} from 'lucide-react';
import {useAppContext} from '../context/AppContext.tsx';
import type {AppRoute} from '../types/research.ts';
import {buildRouteHref} from '../utils/routing.ts';

interface ChapterHeaderProps {
  chapterNumber: number;
  onNavigate: (route: AppRoute) => void;
}

export function ChapterHeader({chapterNumber, onNavigate}: ChapterHeaderProps) {
  const {language, cms, t, getStudentForChapter} = useAppContext();
  const isAr = language === 'ar';
  const chapter = cms.chapters.find((c) => c.id === chapterNumber) ?? cms.chapters[0];
  const assignedStudent = getStudentForChapter(chapter.id);

  return (
    <div className="border-b border-[#E4E4E7] bg-[#FFFFFF] dark:border-[#2D2D32] dark:bg-[#18181B]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-11 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#52525B] dark:text-[#A1A1AA]">
          <div className="flex flex-wrap items-center gap-2">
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
            <span className="tabular-nums">
              {isAr ? `الفصل ${chapter.id} من ${cms.chapters.length}` : `Chapter ${chapter.id} of ${cms.chapters.length}`}
            </span>
            <span aria-hidden="true">·</span>
            <span>{t(chapter.readingFocus)}</span>
          </div>
        </div>

        <h1 className="mt-4 max-w-4xl font-display text-2xl font-bold leading-snug text-[#141416] dark:text-[#FFFFFF] sm:text-3xl lg:text-4xl">
          {t(chapter.title)}
        </h1>

        {assignedStudent && (
          <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
            <UserCheck className="h-3.5 w-3.5 text-[#141416] dark:text-[#F4F4F5]" />
            <span>
              {isAr ? 'إعداد:' : 'Prepared by:'}{' '}
              <strong className="text-[#141416] dark:text-[#FFFFFF]">
                {t(assignedStudent.name)}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>{t(assignedStudent.role)}</span>
          </div>
        )}

        <div className="mt-5 border-y border-[#E4E4E7] py-3.5 dark:border-[#2D2D32]">
          <p className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
            {isAr ? 'السؤال البحثي للفصل' : 'Chapter Research Question'}
          </p>
          <p className="mt-1 text-base leading-relaxed text-[#141416] dark:text-[#F4F4F5]">
            {t(chapter.officialQuestion)}
          </p>
        </div>
      </div>
    </div>
  );
}

interface ChapterFooterNavProps {
  chapterNumber: number;
  onNavigate: (route: AppRoute) => void;
}

export function ChapterFooterNav({chapterNumber, onNavigate}: ChapterFooterNavProps) {
  const {language, cms, t} = useAppContext();
  const isAr = language === 'ar';
  const visible = cms.chapters.filter((c) => !c.hidden);
  const currentIdx = visible.findIndex((c) => c.id === chapterNumber);
  const prevChapter = currentIdx > 0 ? visible[currentIdx - 1] : undefined;
  const nextChapter = currentIdx >= 0 && currentIdx < visible.length - 1 ? visible[currentIdx + 1] : undefined;

  return (
    <nav
      aria-label={isAr ? 'التنقل بين الفصول' : 'Chapter Navigation'}
      className="mt-14 border-t border-[#E4E4E7] pt-8 dark:border-[#2D2D32]"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-stretch">
        {prevChapter ? (
          <a
            href={buildRouteHref(prevChapter.route)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(prevChapter.route);
            }}
            className="flex flex-1 items-center gap-3 border border-[#E4E4E7] bg-[#FFFFFF] p-4 transition-colors hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#18181B] dark:hover:bg-[#222226]"
          >
            {isAr ? (
              <ArrowRight className="h-4 w-4 shrink-0 text-[#141416] dark:text-[#FFFFFF]" />
            ) : (
              <ArrowLeft className="h-4 w-4 shrink-0 text-[#141416] dark:text-[#FFFFFF]" />
            )}
            <div>
              <span className="block text-xs text-[#52525B] dark:text-[#A1A1AA]">
                {isAr ? 'الفصل السابق' : 'Previous Chapter'}
              </span>
              <span className="mt-0.5 block text-sm font-semibold text-[#141416] dark:text-[#FFFFFF]">
                {t(prevChapter.title)}
              </span>
            </div>
          </a>
        ) : (
          <a
            href={buildRouteHref('/')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="flex flex-1 items-center gap-3 border border-[#E4E4E7] bg-[#FFFFFF] p-4 transition-colors hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#18181B] dark:hover:bg-[#222226]"
          >
            <Home className="h-4 w-4 shrink-0 text-[#141416] dark:text-[#FFFFFF]" />
            <div>
              <span className="block text-xs text-[#52525B] dark:text-[#A1A1AA]">
                {isAr ? 'العودة' : 'Return'}
              </span>
              <span className="mt-0.5 block text-sm font-semibold text-[#141416] dark:text-[#FFFFFF]">
                {isAr ? 'الصفحة الرئيسية وفهرس البحث' : 'Home & Study Index'}
              </span>
            </div>
          </a>
        )}

        {nextChapter ? (
          <a
            href={buildRouteHref(nextChapter.route)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(nextChapter.route);
            }}
            className="flex flex-1 items-center justify-between gap-3 border border-[#E4E4E7] bg-[#FFFFFF] p-4 transition-colors hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#18181B] dark:hover:bg-[#222226]"
          >
            <div>
              <span className="block text-xs text-[#52525B] dark:text-[#A1A1AA]">
                {isAr ? 'الفصل التالي' : 'Next Chapter'}
              </span>
              <span className="mt-0.5 block text-sm font-semibold text-[#141416] dark:text-[#FFFFFF]">
                {t(nextChapter.title)}
              </span>
            </div>
            {isAr ? (
              <ArrowLeft className="h-4 w-4 shrink-0 text-[#141416] dark:text-[#FFFFFF]" />
            ) : (
              <ArrowRight className="h-4 w-4 shrink-0 text-[#141416] dark:text-[#FFFFFF]" />
            )}
          </a>
        ) : (
          <a
            href={buildRouteHref('/references')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/references');
            }}
            className="flex flex-1 items-center justify-between gap-3 border border-[#E4E4E7] bg-[#FFFFFF] p-4 transition-colors hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#18181B] dark:hover:bg-[#222226]"
          >
            <div>
              <span className="block text-xs text-[#52525B] dark:text-[#A1A1AA]">
                {isAr ? 'الخطوة التالية' : 'Next Section'}
              </span>
              <span className="mt-0.5 block text-sm font-semibold text-[#141416] dark:text-[#FFFFFF]">
                {isAr ? 'عرض صفحة المراجع العلمية' : 'View Scientific References'}
              </span>
            </div>
            {isAr ? (
              <ArrowLeft className="h-4 w-4 shrink-0 text-[#141416] dark:text-[#FFFFFF]" />
            ) : (
              <ArrowRight className="h-4 w-4 shrink-0 text-[#141416] dark:text-[#FFFFFF]" />
            )}
          </a>
        )}
      </div>
    </nav>
  );
}
