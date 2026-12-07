import {ArrowLeft, ArrowRight, BookOpen, Users} from 'lucide-react';
import {CustomSectionsBlock, DocumentaryFigure} from '../components/EditorialVisuals.tsx';
import {useAppContext} from '../context/AppContext.tsx';
import type {AppRoute} from '../types/research.ts';

interface HomePageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function HomePage({onNavigate}: HomePageProps) {
  const {language, cms, t, getStudentForChapter} = useAppContext();
  const isAr = language === 'ar';
  const visibleChapters = cms.chapters.filter((ch) => !ch.hidden);
  const isHidden = (blockId: string) => cms.hiddenBuiltInBlocks.includes(blockId);

  const highlights = [
    {
      value: '1946–2026',
      label: isAr ? 'التغطية التاريخية للمعالجات' : 'Processor Evolution Span',
      detail: isAr ? 'خمس مراحل هندسية موثقة' : 'Five architectural eras',
    },
    {
      value: '4.38×',
      label: isAr ? 'تحسن كفاءة الخادم (SPECpower)' : 'Server Efficiency Gain',
      detail: isAr ? 'بين خادم 2010 وخادم 2023' : '2010 vs. 2023 2U servers',
    },
    {
      value: '415 TWh',
      label: isAr ? 'كهرباء مراكز البيانات (2024)' : 'Data Center Demand (2024)',
      detail: isAr ? 'وفق تقديرات وكالة الطاقة الدولية' : 'IEA global estimate (~1.5%)',
    },
    {
      value: String(visibleChapters.length),
      label: isAr ? 'فصول الدراسة الرسمية' : 'Core Research Chapters',
      detail: isAr ? 'لكل فصل صفحة وتحليل مستقل' : 'Dedicated chapter pages',
    },
  ];

  return (
    <div>
      {/* Monograph Cover / Entry Portal */}
      <section className="border-b border-[#E4E4E7] bg-[#FFFFFF] dark:border-[#2D2D32] dark:bg-[#18181B]">
        <div className="mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-14 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
            <span className="font-semibold text-[#141416] dark:text-[#FFFFFF]">
              {t(cms.courseContext)}
            </span>
            <span aria-hidden="true">·</span>
            <span>{t(cms.ministryContext)}</span>
          </div>

          <div className="mt-6 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <h1 className="font-display text-2xl font-bold leading-tight text-[#141416] dark:text-[#FFFFFF] sm:text-4xl lg:text-[2.5rem]">
                  {t(cms.officialTitle)}
                </h1>
                <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {t(cms.heroIntro)}
                </p>

                {/* Primary Research Question */}
                <div className="mt-6 border-y border-[#E4E4E7] bg-[#FAFAFA] px-5 py-4 dark:border-[#2D2D32] dark:bg-[#111113]">
                  <p className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                    {isAr ? 'السؤال البحثي الرئيسي' : 'Primary Research Question'}
                  </p>
                  <p className="mt-1.5 text-base sm:text-lg font-semibold leading-relaxed text-[#141416] dark:text-[#FFFFFF]">
                    {t(cms.mainQuestion)}
                  </p>
                </div>
              </div>

              {/* Clean Entry Links */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {visibleChapters[0] && (
                  <button
                    type="button"
                    onClick={() => onNavigate(visibleChapters[0].route)}
                    className="inline-flex items-center gap-2 bg-[#141416] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#2D2D32] dark:bg-[#F4F4F5] dark:text-[#111113] dark:hover:bg-[#FFFFFF]"
                  >
                    <span>{isAr ? 'الدخول إلى الفصل الأول' : 'Enter Chapter 1'}</span>
                    {isAr ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onNavigate('/team')}
                  className="inline-flex items-center gap-2 border border-[#E4E4E7] bg-[#FAFAFA] px-4 py-2.5 text-sm font-medium text-[#141416] transition-colors hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#222226] dark:text-[#F4F4F5] dark:hover:bg-[#2D2D32]"
                >
                  <Users className="h-4 w-4 text-[#52525B] dark:text-[#A1A1AA]" />
                  <span>{isAr ? 'فريق البحث العلمي' : 'Research Team'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/references')}
                  className="inline-flex items-center gap-2 border border-[#E4E4E7] bg-[#FAFAFA] px-4 py-2.5 text-sm font-medium text-[#141416] transition-colors hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#222226] dark:text-[#F4F4F5] dark:hover:bg-[#2D2D32]"
                >
                  <BookOpen className="h-4 w-4 text-[#52525B] dark:text-[#A1A1AA]" />
                  <span>{isAr ? 'المراجع العلمية' : 'References'}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <div className="flex-1 flex flex-col justify-between">
                <DocumentaryFigure
                  src={cms.heroImageUrl}
                  alt={t(cms.heroImageCaption)}
                  figureNumber={isAr ? 'شكل 0' : 'Fig. 0'}
                  caption={t(cms.heroImageCaption)}
                  source={isAr ? 'توثيق بصري لبيئة الخوادم المؤسسية' : 'Enterprise Hardware Archive'}
                  aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[240px]"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Study Scope Strip */}
          <div className="mt-10 grid grid-cols-2 gap-px border border-[#E4E4E7] bg-[#E4E4E7] lg:grid-cols-4 dark:border-[#2D2D32] dark:bg-[#2D2D32]">
            {highlights.map((item) => (
              <div key={item.label} className="bg-[#FAFAFA] p-4 sm:p-5 dark:bg-[#111113]">
                <p className="font-mono text-xl sm:text-2xl font-bold text-[#141416] dark:text-[#FFFFFF] tabular-nums" dir="ltr">
                  {item.value}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#141416] dark:text-[#F4F4F5]">
                  {item.label}
                </p>
                <p className="mt-0.5 text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Study Objective & Methodology */}
        {!isHidden('home-methodology') && (
          <section className="grid grid-cols-1 gap-8 border-b border-[#E4E4E7] pb-12 lg:grid-cols-12 dark:border-[#2D2D32]">
            <div className="lg:col-span-4">
              <h2 className="font-display text-xl font-bold text-[#141416] dark:text-[#FFFFFF]">
                {isAr ? 'هدف الدراسة ومنهجيتها' : 'Objective & Methodology'}
              </h2>
              <p className="mt-2 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                {isAr
                  ? 'الإطار التحليلي والبيانات المعتمدة في المشروع الأول'
                  : 'Analytical framework and primary sources used in Project 1'}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
              <div>
                <h3 className="text-sm font-bold text-[#141416] dark:text-[#FFFFFF]">
                  {t(cms.objectiveTitle)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {t(cms.objectiveBody)}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#141416] dark:text-[#FFFFFF]">
                  {t(cms.methodologyTitle)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {t(cms.methodologyBody)}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Five Chapters Entry Directory */}
        {!isHidden('home-chapters') && (
          <section className="py-12 border-b border-[#E4E4E7] dark:border-[#2D2D32]">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#141416] dark:text-[#FFFFFF]">
                  {isAr ? 'بوابة الدخول إلى فصول البحث' : 'Chapter Directory'}
                </h2>
                <p className="mt-1 text-sm text-[#52525B] dark:text-[#A1A1AA]">
                  {isAr
                    ? 'لكل فصل صفحة مستقلة تضم التحليل العلمي، الرسوم البيانية، واسم الطالب المسؤول عن إعداده.'
                    : 'Each chapter opens on its own dedicated page with interactive figures, charts, and student attribution.'}
                </p>
              </div>
              <span className="text-xs font-mono text-[#52525B] dark:text-[#A1A1AA] tabular-nums">
                {visibleChapters.length} {isAr ? 'فصول' : 'CHAPTERS'}
              </span>
            </div>

            <div className="mt-6 divide-y divide-[#E4E4E7] border-y border-[#E4E4E7] bg-[#FFFFFF] dark:divide-[#2D2D32] dark:border-[#2D2D32] dark:bg-[#18181B]">
              {visibleChapters.map((chapter) => {
                const author = getStudentForChapter(chapter.id);
                return (
                  <a
                    key={chapter.id}
                    href={chapter.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(chapter.route);
                    }}
                    className="group grid grid-cols-1 gap-4 px-5 py-6 transition-colors hover:bg-[#F2F2F3] dark:hover:bg-[#222226] sm:px-7 md:grid-cols-12 md:items-center"
                  >
                    <div className="md:col-span-1">
                      <span className="font-mono text-lg font-semibold text-[#78716C] dark:text-[#A8A29E] tabular-nums">
                        0{chapter.id}
                      </span>
                    </div>
                    <div className="md:col-span-4">
                      <h3 className="font-display text-base font-bold text-[#141416] dark:text-[#FFFFFF]">
                        {t(chapter.title)}
                      </h3>
                      <p className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA] font-medium">
                        {t(chapter.readingFocus)}
                      </p>
                      {author && (
                        <p className="mt-1.5 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                          {isAr ? 'إعداد: ' : 'By: '}
                          <span className="font-semibold text-[#141416] dark:text-[#F4F4F5]">
                            {t(author.name)}
                          </span>
                        </p>
                      )}
                    </div>
                    <div className="md:col-span-6">
                      <p className="text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                        {t(chapter.summary)}
                      </p>
                    </div>
                    <div className="flex items-center justify-end md:col-span-1">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#141416] dark:text-[#FFFFFF]">
                        <span>{isAr ? 'دخول' : 'Open'}</span>
                        {isAr ? <ArrowLeft className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
        )}

        {/* Custom Sections added via CMS */}
        <CustomSectionsBlock targetPage="home" />

        {/* Dedicated Site Pages Entry Strip */}
        {!isHidden('home-team') && (
          <section className="pt-12">
            <h2 className="font-display text-xl font-bold text-[#141416] dark:text-[#FFFFFF]">
              {isAr ? 'أقسام البحث المستقلة' : 'Dedicated Study Sections'}
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              <a
                href="/team"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/team');
                }}
                className="border border-[#E4E4E7] bg-[#FFFFFF] p-6 transition-colors hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#18181B] dark:hover:bg-[#222226]"
              >
                <p className="text-xs font-semibold text-[#78716C] dark:text-[#A8A29E]">
                  {isAr ? 'صفحة مستقلة' : 'Dedicated Page'}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-[#141416] dark:text-[#FFFFFF]">
                  {isAr ? 'فريق البحث العلمي' : 'Research Team'}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {isAr
                    ? 'استعراض أسماء الطلاب الخمسة وما أنجزه كل طالب في فصول الدراسة.'
                    : 'View all five student researchers and the chapter each member prepared.'}
                </p>
              </a>

              <a
                href="/chapter/3#survey-section"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/chapter/3', 'survey-section');
                }}
                className="border border-[#E4E4E7] bg-[#FFFFFF] p-6 transition-colors hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#18181B] dark:hover:bg-[#222226]"
              >
                <p className="text-xs font-semibold text-[#78716C] dark:text-[#A8A29E]">
                  {isAr ? 'مشاركة ميدانية' : 'Field Data'}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-[#141416] dark:text-[#FFFFFF]">
                  {isAr ? 'الاستطلاع الميداني' : 'Empirical Field Survey'}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {isAr
                    ? 'شارك بإجاباتك حول استخدام الخدمات السحابية وشاهد التوزيع الإحصائي المباشر.'
                    : 'Submit your daily cloud usage patterns and inspect live participant charts.'}
                </p>
              </a>

              <a
                href="/references"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/references');
                }}
                className="border border-[#E4E4E7] bg-[#FFFFFF] p-6 transition-colors hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#18181B] dark:hover:bg-[#222226]"
              >
                <p className="text-xs font-semibold text-[#78716C] dark:text-[#A8A29E]">
                  {isAr ? 'صفحة مستقلة' : 'Dedicated Page'}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-[#141416] dark:text-[#FFFFFF]">
                  {isAr ? 'المراجع العلمية' : 'Scientific References'}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {isAr
                    ? 'تصفح المصادر الرسمية من Intel وIBM وIEA وSPECpower وIEEE.'
                    : 'Browse primary technical documentation from Intel, IBM, IEA, SPEC, and IEEE.'}
                </p>
              </a>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
