import {useState} from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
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
  ServerCrossSectionDiagram,
} from '../components/EditorialVisuals.tsx';
import {useAppContext} from '../context/AppContext.tsx';
import {SERVER_SPEC_COMPARISON} from '../data/bilingualData.ts';
import type {AppRoute} from '../types/research.ts';

interface Chapter4PageProps {
  onNavigate: (route: AppRoute) => void;
}

const EFFICIENCY_CHART_DATA = [
  {
    server: 'Dell R710 (2010)',
    efficiency: 3034,
    peakWatts: 232,
    idleWatts: 64,
  },
  {
    server: 'HPE DL380 Gen11 (2023)',
    efficiency: 13296,
    peakWatts: 689,
    idleWatts: 201,
  },
];

const LOAD_PROFILES = [
  {level: 'Active Idle', labelAr: 'خمول نشط (0%)', r710Watts: 64, r710Ops: 0, gen11Watts: 201, gen11Ops: 0},
  {level: '20% Load', labelAr: 'حمل 20%', r710Watts: 132, r710Ops: 182195, gen11Watts: 348, gen11Ops: 2240000},
  {level: '50% Load', labelAr: 'حمل 50%', r710Watts: 171, r710Ops: 455489, gen11Watts: 462, gen11Ops: 5600000},
  {level: '80% Load', labelAr: 'حمل 80%', r710Watts: 206, r710Ops: 728782, gen11Watts: 584, gen11Ops: 8960000},
  {level: '100% Target', labelAr: 'حمل كامل 100%', r710Watts: 232, r710Ops: 910978, gen11Watts: 689, gen11Ops: 11200000},
] as const;

export function Chapter4Page({onNavigate}: Chapter4PageProps) {
  const {language, theme, cms, t} = useAppContext();
  const isAr = language === 'ar';
  const isDark = theme === 'dark';
  const chapter = cms.chapters.find((c) => c.id === 4) ?? cms.chapters[3];
  const isHidden = (blockId: string) => cms.hiddenBuiltInBlocks.includes(blockId);

  const [selectedLoadIdx, setSelectedLoadIdx] = useState<number>(4);
  const activeProfile = LOAD_PROFILES[selectedLoadIdx];

  const primaryFill = isDark ? '#F4F4F5' : '#141416';
  const secondaryFill = isDark ? '#A8A29E' : '#78716C';
  const gridStroke = isDark ? '#2D2D32' : '#E4E4E7';
  const tickFill = isDark ? '#A1A1AA' : '#52525B';

  return (
    <div>
      <ChapterHeader chapterNumber={4} onNavigate={onNavigate} />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Intro + Overhead Hardware Photography */}
        <section className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="border border-[#E4E4E7] bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-6 dark:border-[#2D2D32] dark:bg-[#18181B]">
            <h2 className="font-display text-lg font-bold text-[#141416] dark:text-[#FFFFFF]">
              {t(chapter.introHeading)}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#141416] dark:text-[#F4F4F5]">
              {t(chapter.introBody)}
            </p>
            <div className="mt-5 grid grid-cols-1 gap-4">
              <div className="border border-[#E4E4E7] bg-[#FAFAFA] p-4 dark:border-[#2D2D32] dark:bg-[#111113]">
                <p className="text-xs font-semibold text-[#78716C] dark:text-[#A8A29E]">
                  {isAr ? 'خادم عام 2010' : '2010 Reference Server'}
                </p>
                <h3 className="mt-1 font-display text-base font-bold text-[#141416] dark:text-[#FFFFFF]" dir="ltr">
                  Dell PowerEdge R710 (August 2010)
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {isAr
                    ? 'معالجان Intel Xeon X5670 (إجمالي 12 نواة / 24 خيطًا)، 12 GB DDR3، النتيجة الرسمية: 3,034 ssj_ops/watt.'
                    : 'Dual Intel Xeon X5670 (12 cores / 24 threads total), 12 GB DDR3, official score: 3,034 ssj_ops/watt.'}
                </p>
              </div>
              <div className="border border-[#E4E4E7] bg-[#FAFAFA] p-4 dark:border-[#2D2D32] dark:bg-[#111113]">
                <p className="text-xs font-semibold text-[#141416] dark:text-[#FFFFFF]">
                  {isAr ? 'خادم حديث (2023)' : 'Modern Reference Server (2023)'}
                </p>
                <h3 className="mt-1 font-display text-base font-bold text-[#141416] dark:text-[#FFFFFF]" dir="ltr">
                  HPE ProLiant DL380 Gen11 (February 2023)
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {isAr
                    ? 'معالجان Intel Xeon Platinum 8480+ (إجمالي 112 نواة / 224 خيطًا)، 256 GB DDR5، النتيجة الرسمية: 13,296 ssj_ops/watt.'
                    : 'Dual Intel Xeon Platinum 8480+ (112 cores / 224 threads total), 256 GB DDR5, official score: 13,296 ssj_ops/watt.'}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <DocumentaryFigure
              src={chapter.imageUrl}
              alt={t(chapter.imageCaption)}
              figureNumber={isAr ? 'شكل 4.1' : 'Fig. 4.1'}
              caption={
                isAr
                  ? 'صورة علوية توضح الهيكل الداخلي لخادم 2U حديث: مشتتات نحاسية بأنابيب حرارية، 16 منفذ ذاكرة DDR5، وأنفاق تبريد عالية الضغط.'
                  : 'Overhead inspection inside a dual-socket 2U enterprise chassis revealing copper heat-pipe coolers, DDR5 banks, air baffles, and high-static-pressure fans.'
              }
              source={isAr ? 'التوثيق الهندسي لعتاد الخوادم 2U' : 'Enterprise 2U Hardware Archive'}
              aspectClass="aspect-[16/10]"
            />
          </div>
        </section>

        {/* Interactive Load Utilization Comparator */}
        <section className="mt-10 border border-[#E4E4E7] bg-[#FFFFFF] p-5 sm:p-7 dark:border-[#2D2D32] dark:bg-[#18181B]">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#141416] dark:text-[#FFFFFF]">
                {isAr
                  ? 'محاكي مستويات الحمل التفاعلي (0% إلى 100%)'
                  : 'Interactive Server Load Level Comparator (Idle to 100%)'}
              </h2>
              <p className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                {isAr
                  ? 'اختر نسبة تشغيل الخادم لمقارنة الإنتاجية الحسابية واستهلاك الطاقة بالواط بين خادم 2010 وخادم 2023.'
                  : 'Select a target server utilization level to compare electrical power draw and throughput.'}
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-1.5 sm:grid-cols-5">
            {LOAD_PROFILES.map((p, idx) => (
              <button
                key={p.level}
                type="button"
                onClick={() => setSelectedLoadIdx(idx)}
                className={`min-h-[40px] px-3 py-2 text-xs font-semibold transition-colors border ${
                  selectedLoadIdx === idx
                    ? 'border-[#141416] bg-[#141416] text-[#FFFFFF] dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#111113]'
                    : 'border-[#E4E4E7] bg-[#FAFAFA] text-[#52525B] hover:text-[#141416] dark:border-[#2D2D32] dark:bg-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#FFFFFF]'
                }`}
              >
                {isAr ? p.labelAr : p.level}
              </button>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="border border-[#E4E4E7] bg-[#FAFAFA] p-4 dark:border-[#2D2D32] dark:bg-[#111113]">
              <p className="text-xs font-semibold text-[#78716C] dark:text-[#A8A29E]" dir="ltr">
                Dell PowerEdge R710 (2010)
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div>
                  <span className="text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
                    {isAr ? 'السحب الكهربائي' : 'Power Draw'}
                  </span>
                  <p className="font-mono text-xl font-bold text-[#141416] dark:text-[#FFFFFF] tabular-nums" dir="ltr">
                    {activeProfile.r710Watts} W
                  </p>
                </div>
                <div>
                  <span className="text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
                    {isAr ? 'العمليات/ثانية' : 'Throughput'}
                  </span>
                  <p className="font-mono text-xl font-bold text-[#141416] dark:text-[#FFFFFF] tabular-nums" dir="ltr">
                    {activeProfile.r710Ops.toLocaleString('en-US')}
                  </p>
                </div>
              </div>
            </div>

            <div className="border border-[#E4E4E7] bg-[#FAFAFA] p-4 dark:border-[#2D2D32] dark:bg-[#111113]">
              <p className="text-xs font-semibold text-[#141416] dark:text-[#FFFFFF]" dir="ltr">
                HPE ProLiant DL380 Gen11 (2023)
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div>
                  <span className="text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
                    {isAr ? 'السحب الكهربائي' : 'Power Draw'}
                  </span>
                  <p className="font-mono text-xl font-bold text-[#141416] dark:text-[#FFFFFF] tabular-nums" dir="ltr">
                    {activeProfile.gen11Watts} W
                  </p>
                </div>
                <div>
                  <span className="text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
                    {isAr ? 'العمليات/ثانية (فئة)' : 'Throughput Class'}
                  </span>
                  <p className="font-mono text-xl font-bold text-[#141416] dark:text-[#FFFFFF] tabular-nums" dir="ltr">
                    {activeProfile.gen11Ops === 0 ? '0' : `~${(activeProfile.gen11Ops / 1e6).toFixed(2)}M`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {!isHidden('ch4-diagram') && (
          <div className="mt-10">
            <ServerCrossSectionDiagram />
          </div>
        )}

        {!isHidden('ch4-charts') && (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ChartContainer
              title={
                isAr
                  ? 'الكفاءة الكهربائية: عدد العمليات لكل واط'
                  : 'Energy Efficiency: Overall ssj_ops per Watt'
              }
              subtitle={
                isAr ? 'المؤشر الإجمالي لمعيار SPECpower_ssj2008' : 'Official SPECpower_ssj2008 Benchmark Score'
              }
              yAxisUnit="ssj_ops / watt"
              source="SPECpower_ssj2008 Official Results (2010 Q3 & 2023 Q1)"
              caption={
                isAr
                  ? 'ارتفعت الكفاءة من 3,034 إلى 13,296 عملية لكل واط، أي تحسن يقارب 4.38 أضعاف خلال 13 عامًا.'
                  : 'Performance per watt climbed from 3,034 to 13,296 ssj_ops/W—a 4.38× improvement over 13 years.'
              }
            >
              <div className="h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={EFFICIENCY_CHART_DATA} margin={{top: 12, right: 16, left: 4, bottom: 16}}>
                    <CartesianGrid stroke={gridStroke} strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="server" tick={{fill: tickFill, fontSize: 11}} />
                    <YAxis width={50} tick={{fill: tickFill, fontSize: 11}} domain={[0, 15000]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: isDark ? '#18181B' : '#FFFFFF',
                        borderColor: gridStroke,
                        color: isDark ? '#F4F4F5' : '#141416',
                        fontSize: '12px',
                      }}
                      formatter={(v: unknown) => [`${Number(v).toLocaleString('en-US')} ssj_ops/W`, isAr ? 'الكفاءة' : 'Efficiency']}
                    />
                    <Bar dataKey="efficiency" fill={primaryFill} maxBarSize={72} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </ChartContainer>

            <ChartContainer
              title={
                isAr
                  ? 'استهلاك الطاقة للخادم الواحد (الحمل الكامل مقابل الخمول)'
                  : 'Server Power Draw: 100% Target Load vs. Active Idle'
              }
              subtitle={
                isAr ? 'متوسط القدرة الكهربائية المسحوبة بالواط' : 'Average system wattage measured in the same test'
              }
              yAxisUnit="Watts (W)"
              source="SPECpower_ssj2008 Official Results (2010 & 2023)"
              caption={
                isAr
                  ? 'رغم تحسن الكفاءة لكل واط، ارتفع السحب الكهربائي للخادم الواحد عند 100% من 232W إلى 689W لأن الخادم الحديث ينجز عملاً أكبر بأكثر من 12 ضعفًا.'
                  : 'Even as ops/watt soared 4.38×, full-load server draw rose from 232 W to 689 W because total throughput expanded >12×.'
              }
            >
              <div className="h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={EFFICIENCY_CHART_DATA} margin={{top: 12, right: 16, left: 4, bottom: 16}}>
                    <CartesianGrid stroke={gridStroke} strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="server" tick={{fill: tickFill, fontSize: 11}} />
                    <YAxis width={42} tick={{fill: tickFill, fontSize: 11}} domain={[0, 800]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: isDark ? '#18181B' : '#FFFFFF',
                        borderColor: gridStroke,
                        color: isDark ? '#F4F4F5' : '#141416',
                        fontSize: '12px',
                      }}
                      formatter={(v: unknown, name: unknown) => [
                        `${v} W`,
                        name === 'peakWatts'
                          ? isAr
                            ? 'الحمل الكامل 100%'
                            : '100% Target Load'
                          : isAr
                            ? 'الخمول النشط'
                            : 'Active Idle',
                      ]}
                    />
                    <Legend wrapperStyle={{fontSize: '12px'}} />
                    <Bar
                      dataKey="peakWatts"
                      name={isAr ? 'الحمل الكامل 100%' : '100% Load (W)'}
                      fill={primaryFill}
                      maxBarSize={54}
                    />
                    <Bar
                      dataKey="idleWatts"
                      name={isAr ? 'الخمول النشط' : 'Active Idle (W)'}
                      fill={secondaryFill}
                      maxBarSize={54}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </ChartContainer>
          </div>
        )}

        <section className="mt-12">
          <h2 className="font-display text-xl font-bold text-[#141416] dark:text-[#FFFFFF]">
            {isAr
              ? 'جدول المقارنة الكمية والنوعية الشاملة (2010 مقابل 2023)'
              : 'Comprehensive Quantitative & Qualitative Server Matrix (2010 vs. 2023)'}
          </h2>
          <p className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
            {isAr
              ? 'تستند القيم التالية إلى سجلات الاختبار المنشورة لنظام SPECpower_ssj2008.'
              : 'All figures reflect official published SPECpower_ssj2008 system filings.'}
          </p>

          <div className="mt-4 overflow-x-auto border border-[#E4E4E7] bg-[#FFFFFF] dark:border-[#2D2D32] dark:bg-[#18181B]">
            <table className="w-full min-w-[760px] border-collapse text-start text-sm">
              <thead>
                <tr className="border-b border-[#E4E4E7] bg-[#F2F2F3] text-xs font-semibold text-[#141416] dark:border-[#2D2D32] dark:bg-[#222226] dark:text-[#FFFFFF]">
                  <th className="p-3.5 text-start w-48">{isAr ? 'بُعد المقارنة' : 'Dimension'}</th>
                  <th className="p-3.5 text-start">Dell PowerEdge R710 (2010)</th>
                  <th className="p-3.5 text-start">HPE ProLiant DL380 Gen11 (2023)</th>
                  <th className="p-3.5 text-start">{isAr ? 'الدلالة العلمية' : 'Analytical Significance'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E4E7] dark:divide-[#2D2D32]">
                {SERVER_SPEC_COMPARISON.map((row) => (
                  <tr key={row.dimension.en} className="align-top">
                    <td className="p-3.5 font-semibold text-[#141416] dark:text-[#FFFFFF]">
                      {t(row.dimension)}
                    </td>
                    <td className="p-3.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA] tabular-nums">
                      {row.server2010}
                    </td>
                    <td className="p-3.5 text-xs leading-relaxed font-medium text-[#141416] dark:text-[#FFFFFF] tabular-nums">
                      {row.serverModern}
                    </td>
                    <td className="p-3.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      {t(row.analyticalNote)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <CustomSectionsBlock targetPage="chapter4" />
        <ChapterFooterNav chapterNumber={4} onNavigate={onNavigate} />
      </div>
    </div>
  );
}
