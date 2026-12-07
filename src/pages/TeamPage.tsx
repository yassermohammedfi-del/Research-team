import {ArrowLeft, ArrowRight, Home} from 'lucide-react';
import {useAppContext} from '../context/AppContext.tsx';
import type {AppRoute} from '../types/research.ts';
import {buildRouteHref} from '../utils/routing.ts';

interface TeamPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function TeamPage({onNavigate}: TeamPageProps) {
  const {language, cms, t} = useAppContext();
  const isAr = language === 'ar';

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
            <span>{isAr ? 'فريق البحث العلمي' : 'Research Team'}</span>
          </div>

          <h1 className="mt-4 font-display text-2xl font-bold text-[#141416] dark:text-[#FFFFFF] sm:text-3xl">
            {isAr ? 'فريق البحث العلمي' : 'Research Team'}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            {t(cms.courseContext)} · {t(cms.ministryContext)}.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="divide-y divide-[#E4E4E7] border border-[#E4E4E7] bg-[#FFFFFF] dark:divide-[#2D2D32] dark:border-[#2D2D32] dark:bg-[#18181B]">
          {cms.students.map((student, idx) => {
            const targetChapter = cms.chapters.find((c) => c.id === student.assignedChapterId);
            return (
              <div
                key={student.id}
                className="grid grid-cols-1 gap-4 p-5 sm:p-6 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-1">
                  <span className="font-mono text-sm font-semibold text-[#78716C] dark:text-[#A8A29E] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h2 className="font-display text-base font-bold text-[#141416] dark:text-[#FFFFFF]">
                    {t(student.name)}
                  </h2>
                  <p className="mt-1 text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                    {isAr ? `الفصل ${student.assignedChapterId}` : `Chapter 0${student.assignedChapterId}`}
                  </p>
                </div>
                <div className="md:col-span-5">
                  <p className="text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {t(student.role)}
                  </p>
                </div>
                <div className="flex justify-start md:justify-end md:col-span-2">
                  {targetChapter && !targetChapter.hidden && (
                    <a
                      href={buildRouteHref(targetChapter.route)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(targetChapter.route);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141416] dark:text-[#FFFFFF] hover:underline"
                    >
                      <span>{isAr ? 'فتح الفصل' : 'Open Chapter'}</span>
                      {isAr ? <ArrowLeft className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
