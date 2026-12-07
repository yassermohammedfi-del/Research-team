import {useMemo, useState} from 'react';
import {ChevronLeft, ChevronRight} from 'lucide-react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {ChapterFooterNav, ChapterHeader} from '../components/ChapterChrome.tsx';
import {
  ChartContainer,
  CustomSectionsBlock,
  DocumentaryFigure,
} from '../components/EditorialVisuals.tsx';
import {useAppContext} from '../context/AppContext.tsx';
import {PROCESSOR_MILESTONES, TIMELINE_ERAS} from '../data/bilingualData.ts';
import type {AppRoute} from '../types/research.ts';
import {resolveAssetUrl} from '../utils/routing.ts';

interface Chapter1PageProps {
  onNavigate: (route: AppRoute) => void;
}

export function Chapter1Page({onNavigate}: Chapter1PageProps) {
  const {language, theme, cms, t} = useAppContext();
  const isAr = language === 'ar';
  const isDark = theme === 'dark';
  const chapter = cms.chapters.find((c) => c.id === 1) ?? cms.chapters[0];
  const isHidden = (blockId: string) => cms.hiddenBuiltInBlocks.includes(blockId);

  const [sliderYear, setSliderYear] = useState<number>(1946);
  const [koomeyYear, setKoomeyYear] = useState<number>(2000);

  const selectedEra = useMemo(() => {
    let closest = TIMELINE_ERAS[0];
    let minDist = Math.abs(sliderYear - closest.yearMarker);
    for (const era of TIMELINE_ERAS) {
      const dist = Math.abs(sliderYear - era.yearMarker);
      if (dist < minDist) {
        minDist = dist;
        closest = era;
      }
    }
    return closest;
  }, [sliderYear]);

  const activeIndex = TIMELINE_ERAS.findIndex((e) => e.id === selectedEra.id);

  // Koomey's Law estimation: doubled every ~1.57 years until 2000, then ~2.6 years post-2000
  const koomeyMultiplier = useMemo(() => {
    const yearsFast = Math.max(0, Math.min(koomeyYear, 2000) - 1946);
    const yearsSlow = Math.max(0, koomeyYear - 2000);
    const doublings = yearsFast / 1.57 + yearsSlow / 2.6;
    return Math.pow(2, doublings);
  }, [koomeyYear]);

  const chartData = PROCESSOR_MILESTONES.map((item) => ({
    year: item.year,
    name: item.name,
    transistors: item.transistors,
    nodeLabel: item.nodeLabel,
  }));

  const stepEra = (delta: number) => {
    const nextIdx = Math.min(TIMELINE_ERAS.length - 1, Math.max(0, activeIndex + delta));
    setSliderYear(TIMELINE_ERAS[nextIdx].yearMarker);
  };

  const primaryStroke = isDark ? '#F4F4F5' : '#141416';
  const gridStroke = isDark ? '#2D2D32' : '#E4E4E7';
  const tickFill = isDark ? '#A1A1AA' : '#52525B';

  return (
    <div>
      <ChapterHeader chapterNumber={1} onNavigate={onNavigate} />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Chapter Introduction + Documentary Image */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-xl font-bold text-[#141416] dark:text-[#FFFFFF]">
              {t(chapter.introHeading)}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#141416] dark:text-[#F4F4F5]">
              {t(chapter.introBody)}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              {isAr
                ? 'اسحب المؤشر الزمني أدناه من عام 1946 حتى 2026 أو اختر أي مرحلة لمشاهدة صورتها التوثيقية وتغيّر أبعاد المكونات وكفاءة الطاقة لكل عملية.'
                : 'Drag the chronological scrubber below from 1946 to 2026 or select an era to inspect its archival photograph, component dimensions, hardware milestones, and energy-per-operation shifts.'}
            </p>
          </div>

          <div className="lg:col-span-5">
            <DocumentaryFigure
              src={chapter.imageUrl}
              alt={t(chapter.imageCaption)}
              figureNumber={isAr ? 'شكل 1.1' : 'Fig. 1.1'}
              caption={t(chapter.imageCaption)}
              source={isAr ? 'مادة توثيقية لأجيال أشباه الموصلات' : 'Semiconductor Hardware Archive'}
            />
          </div>
        </div>

        {/* Draggable Chronological Slider Timeline with Dynamic Era Photography */}
        {!isHidden('ch1-timeline') && (
          <section className="mt-12 border border-[#E4E4E7] bg-[#FFFFFF] p-4 sm:p-8 dark:border-[#2D2D32] dark:bg-[#18181B]">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E4E4E7] pb-5 sm:flex-row sm:items-end dark:border-[#2D2D32]">
              <div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-[#141416] dark:text-[#FFFFFF]">
                  {isAr
                    ? 'المؤشر الزمني المصور لتطور المعالجات (1946–2026)'
                    : 'Illustrated Chronology Scrubber (1946–2026)'}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA]">
                  {isAr
                    ? 'اسحب المؤشر أفقيًا للانتقال عبر المراحل الفيزيائية الخمس ومشاهدة توثيق كل مرحلة.'
                    : 'Slide across the timeline to trace how switching elements shrank from centimeters to nanometers.'}
                </p>
              </div>

              {/* Active Year Readout & Prev/Next Steppers */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => stepEra(-1)}
                  disabled={activeIndex === 0}
                  aria-label={isAr ? 'المرحلة السابقة' : 'Previous era'}
                  className="border border-[#E4E4E7] bg-[#FAFAFA] min-h-[44px] min-w-[44px] flex items-center justify-center text-[#141416] disabled:opacity-40 hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#222226] dark:text-[#F4F4F5]"
                >
                  {isAr ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                </button>
                <div className="border border-[#E4E4E7] bg-[#FAFAFA] px-4 py-2 text-center dark:border-[#2D2D32] dark:bg-[#111113]">
                  <span className="font-mono text-base font-bold text-[#141416] dark:text-[#FFFFFF] tabular-nums">
                    {sliderYear}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => stepEra(1)}
                  disabled={activeIndex === TIMELINE_ERAS.length - 1}
                  aria-label={isAr ? 'المرحلة التالية' : 'Next era'}
                  className="border border-[#E4E4E7] bg-[#FAFAFA] min-h-[44px] min-w-[44px] flex items-center justify-center text-[#141416] disabled:opacity-40 hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#222226] dark:text-[#F4F4F5]"
                >
                  {isAr ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Slider Track & Milestone Detents */}
            <div className="mt-6 px-1" dir="ltr">
              <input
                type="range"
                min={1945}
                max={2026}
                step={1}
                value={sliderYear}
                onChange={(e) => setSliderYear(Number(e.target.value))}
                aria-label="Processor Evolution Year Slider"
                className="chronology-slider w-full"
              />
              <div className="mt-3 grid grid-cols-5 gap-1 text-[11px] font-mono text-[#52525B] dark:text-[#A1A1AA]">
                {TIMELINE_ERAS.map((era) => {
                  const isCurrent = era.id === selectedEra.id;
                  return (
                    <button
                      key={era.id}
                      type="button"
                      onClick={() => setSliderYear(era.yearMarker)}
                      className={`text-center transition-colors px-1 py-2 min-h-[40px] border ${
                        isCurrent
                          ? 'border-[#141416] bg-[#141416] font-bold text-[#FFFFFF] dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#111113]'
                          : 'border-transparent hover:border-[#E4E4E7] hover:text-[#141416] dark:hover:border-[#2D2D32] dark:hover:text-[#FFFFFF]'
                      }`}
                    >
                      <span className="block tabular-nums">{era.yearMarker}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Era Scientific Card + Archival Era Photograph */}
            <div className="mt-7 border-t border-[#E4E4E7] pt-6 dark:border-[#2D2D32]">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C] dark:text-[#A8A29E] font-semibold">
                    <span>{t(selectedEra.period)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {activeIndex + 1} / {TIMELINE_ERAS.length}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#141416] dark:text-[#FFFFFF]">
                    {t(selectedEra.title)}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#141416] dark:text-[#F4F4F5]">
                    {t(selectedEra.scientificExplanation)}
                  </p>
                  <p className="mt-4 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                    <span className="font-semibold text-[#141416] dark:text-[#FFFFFF]">
                      {isAr ? 'المرجع: ' : 'Source: '}
                    </span>
                    {selectedEra.sourceLabel}
                  </p>

                  {/* 4 Key Specification Rows */}
                  <div className="mt-5 divide-y divide-[#E4E4E7] border border-[#E4E4E7] bg-[#FAFAFA] dark:divide-[#2D2D32] dark:border-[#2D2D32] dark:bg-[#111113]">
                    <div className="p-3.5">
                      <p className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                        {isAr ? 'مثال تاريخي موثق' : 'Documented Hardware Example'}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[#141416] dark:text-[#FFFFFF]">
                        {t(selectedEra.representativeExample)}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                        {t(selectedEra.exampleSpecs)}
                      </p>
                    </div>
                    <div className="p-3.5">
                      <p className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                        {isAr ? 'أبعاد المكونات الفيزيائية' : 'Physical Component Scale'}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#141416] dark:text-[#F4F4F5]">
                        {t(selectedEra.componentScale)}
                      </p>
                    </div>
                    <div className="p-3.5">
                      <p className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                        {isAr ? 'التغير في كفاءة الطاقة لكل عملية' : 'Energy Efficiency Per Operation'}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#141416] dark:text-[#F4F4F5]">
                        {t(selectedEra.energyEfficiencyNote)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 flex flex-col justify-between gap-4">
                  <DocumentaryFigure
                    src={selectedEra.imageUrl || chapter.imageUrl}
                    alt={t(selectedEra.title)}
                    figureNumber={isAr ? `توثيق المرحلة ${activeIndex + 1}` : `Era ${activeIndex + 1} Visual`}
                    caption={`${t(selectedEra.representativeExample)} — ${t(selectedEra.componentScale)}`}
                    source={selectedEra.sourceLabel}
                    aspectClass="aspect-[4/3]"
                  />

                  {/* Visual Thumbnail Selector Strip across all 5 eras */}
                  <div className="grid grid-cols-5 gap-2">
                    {TIMELINE_ERAS.map((era, idx) => {
                      const active = era.id === selectedEra.id;
                      return (
                        <button
                          key={era.id}
                          type="button"
                          onClick={() => setSliderYear(era.yearMarker)}
                          aria-label={t(era.title)}
                          className={`group overflow-hidden border transition-all ${
                            active
                              ? 'border-[#141416] ring-1 ring-[#141416] dark:border-[#FFFFFF] dark:ring-[#FFFFFF]'
                              : 'border-[#E4E4E7] opacity-65 hover:opacity-100 dark:border-[#2D2D32]'
                          }`}
                        >
                          <img
                            src={resolveAssetUrl(era.imageUrl || chapter.imageUrl)}
                            alt={t(era.title)}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="aspect-[4/3] w-full object-cover"
                          />
                          <span className="block bg-[#FAFAFA] py-1 text-center font-mono text-[10px] font-semibold text-[#141416] dark:bg-[#111113] dark:text-[#F4F4F5]">
                            0{idx + 1}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Interactive Koomey's Law Energy-per-Computation Estimator */}
        <section className="mt-10 border border-[#E4E4E7] bg-[#FFFFFF] p-5 sm:p-7 dark:border-[#2D2D32] dark:bg-[#18181B]">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#141416] dark:text-[#FFFFFF]">
                {isAr
                  ? 'حاسبة قانون كومي التفاعلية: تطور كفاءة العمليات لكل كيلوواط ساعة'
                  : "Interactive Koomey's Law Explorer: Computations per kWh vs. 1946"}
              </h2>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {isAr
                  ? 'حرّك السنة بين 1946 و2025 لملاحظة التسارع التاريخي في الكفاءة (تضاعف كل 1.57 سنة حتى عام 2000) ثم تباطؤ الوتيرة بعد عام 2000 (كل ~2.6 سنة) بسبب قيود الجهد والتسرب.'
                  : 'Adjust the target year (1946–2025) to trace historical electrical efficiency gains (doubling every ~1.57 years before 2000, slowing to ~2.6 years thereafter due to voltage limits).'}
              </p>

              <div className="mt-4" dir="ltr">
                <div className="flex justify-between text-xs font-medium text-[#141416] dark:text-[#F4F4F5]">
                  <span>Target Year</span>
                  <span className="font-mono font-bold tabular-nums">{koomeyYear}</span>
                </div>
                <input
                  type="range"
                  min={1946}
                  max={2025}
                  step={1}
                  value={koomeyYear}
                  onChange={(e) => setKoomeyYear(Number(e.target.value))}
                  aria-label="Koomey Law Year"
                  className="chronology-slider mt-1.5 w-full"
                />
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-px border border-[#E4E4E7] bg-[#E4E4E7] dark:border-[#2D2D32] dark:bg-[#2D2D32]">
              <div className="bg-[#FAFAFA] p-4 dark:bg-[#111113]">
                <span className="text-[11px] font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                  {isAr ? 'مضاعفة الكفاءة منذ 1946' : 'Efficiency Gain vs. 1946'}
                </span>
                <p
                  className="mt-1 font-mono text-lg sm:text-xl font-bold text-[#141416] dark:text-[#FFFFFF] tabular-nums"
                  dir="ltr"
                >
                  {koomeyMultiplier >= 1e9
                    ? `${(koomeyMultiplier / 1e9).toFixed(2)}×10⁹×`
                    : koomeyMultiplier >= 1e6
                      ? `${(koomeyMultiplier / 1e6).toFixed(2)}×10⁶×`
                      : `${Math.round(koomeyMultiplier).toLocaleString('en-US')}×`}
                </p>
              </div>
              <div className="bg-[#FAFAFA] p-4 dark:bg-[#111113]">
                <span className="text-[11px] font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                  {isAr ? 'وتيرة التضاعف' : 'Doubling Cadence'}
                </span>
                <p className="mt-1 font-mono text-lg sm:text-xl font-bold text-[#78716C] dark:text-[#A8A29E] tabular-nums">
                  {koomeyYear <= 2000
                    ? isAr
                      ? 'كل ~1.57 سنة'
                      : '~1.57 yrs'
                    : isAr
                      ? 'تباطؤ ~2.6 سنة'
                      : '~2.6 yrs'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Logarithmic Chart */}
        {!isHidden('ch1-chart') && (
          <div className="mt-12">
            <ChartContainer
              title={
                isAr
                  ? 'نمو عدد الترانزستورات في المعالجات (1971–2022)'
                  : 'Microprocessor Transistor Growth (1971–2022)'
              }
              subtitle={
                isAr
                  ? 'مقياس لوغاريتمي يوثق المعالجات المرجعية من Intel 4004 حتى معالجات الخوادم الحديثة'
                  : 'Logarithmic scale charting reference processors from Intel 4004 to chiplet server CPUs'
              }
              yAxisUnit={isAr ? 'عدد الترانزستورات (لوغاريتمي)' : 'Transistor Count (Log Scale)'}
              source="Intel Historic Timeline · Apple Silicon Disclosures · AMD EPYC Technical Briefs"
              caption={
                isAr
                  ? 'يوضح المنحنى انتقال الصناعة من 2,300 ترانزستور في Intel 4004 (بدقة 10 ميكرومتر) إلى 90 مليار ترانزستور في AMD EPYC Genoa عبر بنية Chiplets.'
                  : 'Tracks hardware scaling from 2,300 transistors in the 1971 Intel 4004 (10 µm) to 90 billion transistors in AMD EPYC Genoa (5 nm chiplet architecture).'
              }
            >
              <div className="h-[300px] sm:h-[340px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{top: 12, right: 16, left: 4, bottom: 20}}>
                    <CartesianGrid stroke={gridStroke} strokeDasharray="3 3" />
                    <XAxis
                      dataKey="year"
                      tick={{fill: tickFill, fontSize: 11}}
                      label={{
                        value: isAr ? 'سنة الإطلاق' : 'Release Year',
                        position: 'insideBottom',
                        offset: -12,
                        fill: tickFill,
                        fontSize: 11,
                      }}
                    />
                    <YAxis
                      width={48}
                      scale="log"
                      domain={[1000, 200000000000]}
                      tick={{fill: tickFill, fontSize: 11}}
                      tickFormatter={(v: number) => {
                        if (v >= 1e9) return `${v / 1e9}B`;
                        if (v >= 1e6) return `${v / 1e6}M`;
                        if (v >= 1e3) return `${v / 1e3}K`;
                        return String(v);
                      }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: isDark ? '#18181B' : '#FFFFFF',
                        borderColor: gridStroke,
                        color: isDark ? '#F4F4F5' : '#141416',
                        fontSize: '12px',
                      }}
                      formatter={(value: unknown) => [
                        Number(value).toLocaleString('en-US'),
                        isAr ? 'عدد الترانزستورات' : 'Transistors',
                      ]}
                      labelFormatter={(_label, payload) => {
                        const row = payload?.[0]?.payload as {name?: string; year?: number; nodeLabel?: string} | undefined;
                        return row ? `${row.name} (${row.year}) — ${row.nodeLabel}` : '';
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="transistors"
                      stroke={primaryStroke}
                      strokeWidth={2.5}
                      dot={{r: 4, fill: primaryStroke, strokeWidth: 1.5, stroke: isDark ? '#111113' : '#FFFFFF'}}
                      activeDot={{r: 6, fill: isDark ? '#A8A29E' : '#78716C'}}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </ChartContainer>
          </div>
        )}

        {/* Summary Table */}
        <section className="mt-12">
          <h2 className="font-display text-xl font-bold text-[#141416] dark:text-[#FFFFFF]">
            {isAr
              ? 'جدول ملخص المراحل الخمس وأثرها على الطاقة والأداء'
              : 'Summary Matrix: Five Computing Eras & Energy Impact'}
          </h2>
          <div className="mt-4 overflow-x-auto border border-[#E4E4E7] bg-[#FFFFFF] dark:border-[#2D2D32] dark:bg-[#18181B]">
            <table className="w-full min-w-[700px] border-collapse text-start text-sm">
              <thead>
                <tr className="border-b border-[#E4E4E7] bg-[#F2F2F3] text-xs font-semibold text-[#141416] dark:border-[#2D2D32] dark:bg-[#222226] dark:text-[#FFFFFF]">
                  <th className="p-3.5 text-start">{isAr ? 'المرحلة' : 'Era'}</th>
                  <th className="p-3.5 text-start">{isAr ? 'الحقبة' : 'Period'}</th>
                  <th className="p-3.5 text-start">{isAr ? 'مثال مرجعي' : 'Reference Example'}</th>
                  <th className="p-3.5 text-start">{isAr ? 'مقياس المكون' : 'Component Scale'}</th>
                  <th className="p-3.5 text-start">{isAr ? 'أثر كفاءة الطاقة' : 'Energy Efficiency Shift'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E4E7] dark:divide-[#2D2D32]">
                {TIMELINE_ERAS.map((era) => (
                  <tr key={era.id} className="align-top">
                    <td className="p-3.5 font-semibold text-[#141416] dark:text-[#FFFFFF]">
                      {t(era.title)}
                    </td>
                    <td className="p-3.5 text-xs text-[#52525B] dark:text-[#A1A1AA] whitespace-nowrap">
                      {t(era.period)}
                    </td>
                    <td className="p-3.5 text-xs text-[#141416] dark:text-[#F4F4F5]">
                      {t(era.representativeExample)}
                    </td>
                    <td className="p-3.5 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                      {t(era.componentScale)}
                    </td>
                    <td className="p-3.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      {t(era.energyEfficiencyNote)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <CustomSectionsBlock targetPage="chapter1" />
        <ChapterFooterNav chapterNumber={1} onNavigate={onNavigate} />
      </div>
    </div>
  );
}
