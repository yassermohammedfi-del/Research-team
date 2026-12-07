import {useState} from 'react';
import {ArrowLeft, ArrowRight, BookOpen, Users} from 'lucide-react';
import {CustomSectionsBlock, DocumentaryFigure} from '../components/EditorialVisuals.tsx';
import {useAppContext} from '../context/AppContext.tsx';
import type {AppRoute} from '../types/research.ts';
import {buildRouteHref, resolveAssetUrl} from '../utils/routing.ts';

interface HomePageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function HomePage({onNavigate}: HomePageProps) {
  const {language, cms, t, getStudentForChapter} = useAppContext();
  const isAr = language === 'ar';
  const visibleChapters = cms.chapters.filter((ch) => !ch.hidden);
  const isHidden = (blockId: string) => cms.hiddenBuiltInBlocks.includes(blockId);
  const [thesisLens, setThesisLens] = useState<'per-op' | 'total'>('per-op');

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
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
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
                <div className="mt-6 border-y border-[#E4E4E7] bg-[#FAFAFA] px-4 sm:px-5 py-4 dark:border-[#2D2D32] dark:bg-[#111113]">
                  <p className="text-xs font-semibold text-[#78716C] dark:text-[#A8A29E]">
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
                    className="inline-flex min-h-[44px] items-center gap-2 bg-[#141416] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#2D2D32] dark:bg-[#F4F4F5] dark:text-[#111113] dark:hover:bg-[#FFFFFF]"
                  >
                    <span>{isAr ? 'الدخول إلى الفصل الأول' : 'Enter Chapter 1'}</span>
                    {isAr ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onNavigate('/team')}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#E4E4E7] bg-[#FAFAFA] px-4 py-2.5 text-sm font-medium text-[#141416] transition-colors hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#222226] dark:text-[#F4F4F5] dark:hover:bg-[#2D2D32]"
                >
                  <Users className="h-4 w-4 text-[#52525B] dark:text-[#A1A1AA]" />
                  <span>{isAr ? 'فريق البحث العلمي' : 'Research Team'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/references')}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#E4E4E7] bg-[#FAFAFA] px-4 py-2.5 text-sm font-medium text-[#141416] transition-colors hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#222226] dark:text-[#F4F4F5] dark:hover:bg-[#2D2D32]"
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
                <p
                  className="font-mono text-xl sm:text-2xl font-bold text-[#141416] dark:text-[#FFFFFF] tabular-nums"
                  dir="ltr"
                >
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

      <div className="mx-auto max-w-6xl px-4 py-10 sm:py-12 sm:px-6 lg:px-8">
        {/* Study Objective, Methodology & Interactive Core Paradox Lens */}
        {!isHidden('home-methodology') && (
          <section className="grid grid-cols-1 gap-8 border-b border-[#E4E4E7] pb-12 lg:grid-cols-12 dark:border-[#2D2D32]">
            <div className="lg:col-span-5">
              <h2 className="font-display text-xl font-bold text-[#141416] dark:text-[#FFFFFF]">
                {isAr ? 'هدف الدراسة ومنهجيتها' : 'Objective & Methodology'}
              </h2>
              <p className="mt-2 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                {isAr
                  ? 'الإطار التحليلي والبيانات المعتمدة في المشروع الأول'
                  : 'Analytical framework and primary sources used in Project 1'}
              </p>

              {/* Interactive Paradox Comparison */}
              <div className="mt-5 border border-[#E4E4E7] bg-[#FFFFFF] p-4 dark:border-[#2D2D32] dark:bg-[#18181B]">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#141416] dark:text-[#FFFFFF]">
                  <span>{isAr ? 'المفارقة المركزية للدراسة' : 'Central Study Paradox'}</span>
                </div>
                <div
                  role="tablist"
                  className="mt-3 grid grid-cols-2 gap-1 bg-[#F2F2F3] p-1 dark:bg-[#222226]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={thesisLens === 'per-op'}
                    onClick={() => setThesisLens('per-op')}
                    className={`min-h-[36px] px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      thesisLens === 'per-op'
                        ? 'bg-[#FFFFFF] text-[#141416] shadow-xs dark:bg-[#111113] dark:text-[#FFFFFF]'
                        : 'text-[#52525B] hover:text-[#141416] dark:text-[#A1A1AA] dark:hover:text-[#FFFFFF]'
                    }`}
                  >
                    {isAr ? 'كفاءة العملية الواحدة ↓' : 'Energy / Operation ↓'}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={thesisLens === 'total'}
                    onClick={() => setThesisLens('total')}
                    className={`min-h-[36px] px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      thesisLens === 'total'
                        ? 'bg-[#FFFFFF] text-[#141416] shadow-xs dark:bg-[#111113] dark:text-[#FFFFFF]'
                        : 'text-[#52525B] hover:text-[#141416] dark:text-[#A1A1AA] dark:hover:text-[#FFFFFF]'
                    }`}
                  >
                    {isAr ? 'الطلب الكلي للكهرباء ↑' : 'Total Facility Power ↑'}
                  </button>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {thesisLens === 'per-op'
                    ? isAr
                      ? 'وفق SPECpower_ssj2008، تحسنت كفاءة الطاقة لكل عملية حسابية بنحو 4.38× بين خادم 2010 (3,034 ssj_ops/W) وخادم 2023 (13,296 ssj_ops/W) بفضل تصغير العقد النانومترية وتحسين المعمارية.'
                      : 'Under SPECpower_ssj2008, computational efficiency per watt jumped 4.38× from 2010 (3,034 ssj_ops/W) to 2023 (13,296 ssj_ops/W) through miniaturization and multi-core architecture.'
                    : isAr
                      ? 'رغم ارتفاع الكفاءة لكل واط، ارتفع استهلاك الخادم الواحد عند الحمل الكامل من 232W إلى 689W، وتضاعف استهلاك مراكز البيانات عالميًا إلى ~415 TWh بسبب تيارات التسرب ونمو السحابة والذكاء الاصطناعي.'
                      : 'Despite higher efficiency per watt, single-server full-load draw rose from 232 W to 689 W and global data center demand climbed toward 415 TWh due to leakage limits and AI/cloud expansion.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              <div className="border border-[#E4E4E7] bg-[#FFFFFF] p-5 dark:border-[#2D2D32] dark:bg-[#18181B]">
                <h3 className="text-sm font-bold text-[#141416] dark:text-[#FFFFFF]">
                  {t(cms.objectiveTitle)}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {t(cms.objectiveBody)}
                </p>
                <div className="mt-4 overflow-hidden border border-[#E4E4E7] dark:border-[#2D2D32]">
                  <img
                    src={resolveAssetUrl('/images/academic-research-cover.jpg')}
                    alt={t(cms.objectiveTitle)}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
              </div>

              <div className="border border-[#E4E4E7] bg-[#FFFFFF] p-5 dark:border-[#2D2D32] dark:bg-[#18181B]">
                <h3 className="text-sm font-bold text-[#141416] dark:text-[#FFFFFF]">
                  {t(cms.methodologyTitle)}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {t(cms.methodologyBody)}
                </p>
                <div className="mt-4 overflow-hidden border border-[#E4E4E7] dark:border-[#2D2D32]">
                  <img
                    src={resolveAssetUrl('/images/datacenter-ai-clusters.jpg')}
                    alt={t(cms.methodologyTitle)}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Five Chapters Entry Directory with Visual Thumbnails */}
        {!isHidden('home-chapters') && (
          <section className="py-12 border-b border-[#E4E4E7] dark:border-[#2D2D32]">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#141416] dark:text-[#FFFFFF]">
                  {isAr ? 'بوابة الدخول إلى فصول البحث' : 'Chapter Directory'}
                </h2>
                <p className="mt-1 text-sm text-[#52525B] dark:text-[#A1A1AA]">
                  {isAr
                    ? 'لكل فصل صفحة مستقلة تضم التحليل العلمي، الصور التوضيحية، الرسوم البيانية، واسم الطالب المسؤول عن إعداده.'
                    : 'Each chapter opens on its own dedicated page with documentary imagery, interactive figures, charts, and student attribution.'}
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
                    href={buildRouteHref(chapter.route)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(chapter.route);
                    }}
                    className="group grid grid-cols-1 gap-4 px-4 py-5 transition-colors hover:bg-[#F2F2F3] dark:hover:bg-[#222226] sm:px-6 md:grid-cols-12 md:items-center"
                  >
                    <div className="md:col-span-2 flex items-center gap-3">
                      <span className="font-mono text-lg font-bold text-[#78716C] dark:text-[#A8A29E] tabular-nums shrink-0">
                        0{chapter.id}
                      </span>
                      <div className="w-24 sm:w-28 md:w-full aspect-[4/3] overflow-hidden border border-[#E4E4E7] bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#222226]">
                        <img
                          src={resolveAssetUrl(chapter.imageUrl)}
                          alt={t(chapter.shortLabel)}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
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

                    <div className="md:col-span-5">
                      <p className="text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                        {t(chapter.summary)}
                      </p>
                    </div>

                    <div className="flex items-center justify-end md:col-span-1">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#141416] dark:text-[#FFFFFF] whitespace-nowrap">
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

        {/* Research Team Summary Strip & Quick Links */}
        {!isHidden('home-team') && (
          <section className="pt-12">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-display text-xl font-bold text-[#141416] dark:text-[#FFFFFF]">
                  {isAr ? 'فريق البحث العلمي وتوزيع المهام' : 'Research Team & Chapter Attribution'}
                </h2>
                <p className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  {isAr
                    ? 'أسماء الطلاب الخمسة المشاركين ومهام كل عضو في الفصول الخمسة.'
                    : 'The five student authors and their assigned research responsibilities.'}
                </p>
              </div>
              <a
                href={buildRouteHref('/team')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/team');
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#141416] dark:text-[#FFFFFF] hover:underline"
              >
                <span>{isAr ? 'صفحة الفريق الكاملة' : 'Full Team Page'}</span>
                {isAr ? <ArrowLeft className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
              </a>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-px border border-[#E4E4E7] bg-[#E4E4E7] sm:grid-cols-2 lg:grid-cols-5 dark:border-[#2D2D32] dark:bg-[#2D2D32]">
              {cms.students.map((stu, idx) => (
                <div key={stu.id} className="bg-[#FFFFFF] p-4 dark:bg-[#18181B]">
                  <span className="font-mono text-xs text-[#78716C] dark:text-[#A8A29E] tabular-nums">
                    {String(idx + 1).padStart(2, '0')} · {isAr ? `فصل ${stu.assignedChapterId}` : `Ch. ${stu.assignedChapterId}`}
                  </span>
                  <h3 className="mt-1.5 font-display text-sm font-bold text-[#141416] dark:text-[#FFFFFF]">
                    {t(stu.name)}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {t(stu.role)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              <a
                href={buildRouteHref('/team')}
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
                href={buildRouteHref('/chapter/3', 'survey-section')}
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
                href={buildRouteHref('/references')}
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
