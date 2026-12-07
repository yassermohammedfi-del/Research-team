import React, {useEffect, useMemo, useState} from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {AlertCircle, CheckCircle2} from 'lucide-react';
import {ChapterFooterNav, ChapterHeader} from '../components/ChapterChrome.tsx';
import {
  ChartContainer,
  CustomSectionsBlock,
  DocumentaryFigure,
} from '../components/EditorialVisuals.tsx';
import surveySeedJson from '../../data/survey-responses.json';
import {useAppContext} from '../context/AppContext.tsx';
import {IEA_DATA_CENTER_DEMAND, SURVEY_OPTIONS_BILINGUAL} from '../data/bilingualData.ts';
import type {AppRoute, SurveySummary} from '../types/research.ts';

interface Chapter3PageProps {
  onNavigate: (route: AppRoute) => void;
}

interface LocalSurveyRecord {
  id: string;
  submittedAt: string;
  role: string;
  dailyHours: string;
  services: string[];
  aiFrequency: string;
  awareness: string;
}

export const STATIC_SURVEY_STORAGE_KEY = 'cb_static_survey_v1';

const SEED_SURVEY_RECORDS: LocalSurveyRecord[] = Array.isArray(surveySeedJson)
  ? (surveySeedJson as LocalSurveyRecord[])
  : [];

function summarizeLocalSurvey(records: LocalSurveyRecord[]): SurveySummary {
  const dates = records
    .map((r) => new Date(r.submittedAt).getTime())
    .filter((t) => Number.isFinite(t))
    .sort((a, b) => a - b);

  const countBy = (
    items: ReadonlyArray<{value: string}>,
    getter: (r: LocalSurveyRecord) => string,
  ) =>
    items.map((opt) => ({
      label: opt.value,
      count: records.filter((r) => getter(r) === opt.value).length,
    }));

  return {
    totalParticipants: records.length,
    firstSubmissionAt: dates.length > 0 ? new Date(dates[0]).toISOString() : null,
    lastSubmissionAt: dates.length > 0 ? new Date(dates[dates.length - 1]).toISOString() : null,
    byRole: countBy(SURVEY_OPTIONS_BILINGUAL.roles, (r) => r.role),
    byDailyHours: countBy(SURVEY_OPTIONS_BILINGUAL.dailyHours, (r) => r.dailyHours),
    byService: SURVEY_OPTIONS_BILINGUAL.services.map((srv) => ({
      label: srv.value,
      count: records.filter((r) => r.services.includes(srv.value)).length,
    })),
    byAiFrequency: countBy(SURVEY_OPTIONS_BILINGUAL.aiFrequencies, (r) => r.aiFrequency),
    byAwareness: countBy(SURVEY_OPTIONS_BILINGUAL.awarenessLevels, (r) => r.awareness),
  };
}

function readLocalSurveyRecords(): LocalSurveyRecord[] {
  try {
    const raw = localStorage.getItem(STATIC_SURVEY_STORAGE_KEY);
    if (!raw) return SEED_SURVEY_RECORDS;
    const parsed = JSON.parse(raw) as LocalSurveyRecord[];
    return Array.isArray(parsed) ? parsed : SEED_SURVEY_RECORDS;
  } catch {
    return SEED_SURVEY_RECORDS;
  }
}

function formatDate(iso: string | null, isAr: boolean): string {
  if (!iso) return isAr ? 'لم تبدأ المشاركات بعد' : 'No submissions yet';
  try {
    return new Intl.DateTimeFormat(isAr ? 'ar-EG' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function Chapter3Page({onNavigate}: Chapter3PageProps) {
  const {language, theme, cms, t} = useAppContext();
  const isAr = language === 'ar';
  const isDark = theme === 'dark';
  const chapter = cms.chapters.find((c) => c.id === 3) ?? cms.chapters[2];
  const isHidden = (blockId: string) => cms.hiddenBuiltInBlocks.includes(blockId);

  const [summary, setSummary] = useState<SurveySummary | null>(null);
  const [loadingSurvey, setLoadingSurvey] = useState(true);
  const [isStaticHost, setIsStaticHost] = useState(false);

  // Interactive personal cloud footprint estimator
  const [videoHours, setVideoHours] = useState<number>(3);
  const [aiPrompts, setAiPrompts] = useState<number>(20);
  const [cloudMeetingsHours, setCloudMeetingsHours] = useState<number>(1.5);

  const estimatedDailyWh = useMemo(() => {
    // Representative IEA/academic ranges: ~36 Wh/hr streaming+network, ~0.4-1.5 Wh/AI query, ~25 Wh/hr video meeting
    const videoWh = videoHours * 36;
    const aiWh = aiPrompts * 0.9;
    const meetingWh = cloudMeetingsHours * 28;
    return Math.round(videoWh + aiWh + meetingWh);
  }, [videoHours, aiPrompts, cloudMeetingsHours]);

  // Survey state
  const [role, setRole] = useState<string>(SURVEY_OPTIONS_BILINGUAL.roles[0].value);
  const [dailyHours, setDailyHours] = useState<string>(SURVEY_OPTIONS_BILINGUAL.dailyHours[1].value);
  const [services, setServices] = useState<string[]>([]);
  const [aiFrequency, setAiFrequency] = useState<string>(SURVEY_OPTIONS_BILINGUAL.aiFrequencies[1].value);
  const [awareness, setAwareness] = useState<string>(SURVEY_OPTIONS_BILINGUAL.awarenessLevels[1].value);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [surveyChartTab, setSurveyChartTab] = useState<'hours' | 'services' | 'ai' | 'awareness'>('hours');

  useEffect(() => {
    let active = true;
    async function loadSurvey() {
      try {
        setLoadingSurvey(true);
        const res = await fetch('/api/survey');
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.includes('application/json')) {
          const data = (await res.json()) as SurveySummary;
          if (active) {
            setSummary(data);
            setIsStaticHost(false);
          }
          return;
        }
      } catch {
        // Fallback to local static browser persistence
      }
      if (active) {
        setIsStaticHost(true);
        setSummary(summarizeLocalSurvey(readLocalSurveyRecords()));
      }
    }
    loadSurvey().finally(() => {
      if (active) setLoadingSurvey(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const toggleService = (serviceVal: string) => {
    setServices((prev) =>
      prev.includes(serviceVal) ? prev.filter((item) => item !== serviceVal) : [...prev, serviceVal],
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);

    if (services.length === 0) {
      setSubmitError(
        isAr
          ? 'يرجى اختيار خدمة رقمية واحدة على الأقل قبل الإرسال.'
          : 'Please select at least one daily digital service before submitting.',
      );
      return;
    }

    try {
      setSubmitting(true);
      if (!isStaticHost) {
        try {
          const res = await fetch('/api/survey', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({role, dailyHours, services, aiFrequency, awareness}),
          });
          const contentType = res.headers.get('content-type') || '';
          if (contentType.includes('application/json')) {
            const payload = (await res.json()) as {summary?: SurveySummary; error?: string};
            if (!res.ok) throw new Error(payload.error || 'Submission failed');
            if (payload.summary) setSummary(payload.summary);
            setSubmitSuccess(
              isAr
                ? 'تم تسجيل إجابتك وتحديث الرسوم الإحصائية بنجاح.'
                : 'Your response has been saved and the statistics have been updated.',
            );
            setServices([]);
            return;
          }
        } catch (err) {
          if (err instanceof Error && err.message !== 'Failed to fetch') {
            throw err;
          }
        }
      }

      // Static/GitHub Pages persistence
      const existing = readLocalSurveyRecords();
      const next: LocalSurveyRecord[] = [
        ...existing,
        {
          id: `resp_${Date.now()}`,
          submittedAt: new Date().toISOString(),
          role,
          dailyHours,
          services: Array.from(new Set(services)),
          aiFrequency,
          awareness,
        },
      ];
      localStorage.setItem(STATIC_SURVEY_STORAGE_KEY, JSON.stringify(next));
      setSummary(summarizeLocalSurvey(next));
      setSubmitSuccess(
        isAr
          ? 'تم تسجيل إجابتك وتحديث الرسوم الإحصائية بنجاح.'
          : 'Your response has been recorded and the statistics have been updated.',
      );
      setServices([]);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Submission error');
    } finally {
      setSubmitting(false);
    }
  };

  const mapCanonicalLabel = (
    val: string,
    list: ReadonlyArray<{value: string; en: string; ar: string}>,
  ) => {
    const match = list.find((item) => item.value === val);
    if (!match) return val;
    return isAr ? match.ar : match.en;
  };

  const ieaChartData = IEA_DATA_CENTER_DEMAND.map((pt) => ({
    label: isAr ? pt.yearAr : pt.year,
    twh: pt.twh,
    type: pt.type,
    note: t(pt.shareNote),
  }));

  const primaryFill = isDark ? '#F4F4F5' : '#141416';
  const secondaryFill = isDark ? '#A8A29E' : '#78716C';
  const gridStroke = isDark ? '#2D2D32' : '#E4E4E7';
  const tickFill = isDark ? '#A1A1AA' : '#52525B';

  return (
    <div>
      <ChapterHeader chapterNumber={3} onNavigate={onNavigate} />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <DocumentaryFigure
          src={chapter.imageUrl}
          alt={t(chapter.imageCaption)}
          figureNumber={isAr ? 'شكل 3.1' : 'Fig. 3.1'}
          caption={t(chapter.imageCaption)}
          source={isAr ? 'توثيق بصري لبيئة مراكز البيانات' : 'Data Center Infrastructure Archive'}
          aspectClass="aspect-[16/8] sm:aspect-[16/7]"
        />

        {/* Digital Growth Drivers (2010–2025) */}
        <section className="mt-12">
          <h2 className="font-display text-xl font-bold text-[#141416] dark:text-[#FFFFFF]">
            {t(chapter.introHeading)}
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#141416] dark:text-[#F4F4F5]">
            {t(chapter.introBody)}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 border-y border-[#E4E4E7] py-8 md:grid-cols-3 dark:border-[#2D2D32]">
            <div>
              <span className="font-mono text-xs text-[#78716C] dark:text-[#A8A29E] tabular-nums">01</span>
              <h3 className="mt-1 font-display text-lg font-bold text-[#141416] dark:text-[#FFFFFF]">
                {isAr ? 'الحوسبة السحابية (Cloud Computing)' : 'Cloud Computing'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {isAr
                  ? 'منذ 2010، انتقلت المؤسسات من خوادم محلية متفرقة إلى مراكز بيانات سحابية عملاقة (Hyperscale)، ما حسّن معامل الطاقة (PUE) لكنه جعل الأحمال المستمرة متاحة على مدار الساعة.'
                  : 'Since 2010, workloads migrated from fragmented on-premise servers to hyperscale cloud facilities, improving facility PUE while sustaining 24/7 continuous compute and replication.'}
              </p>
            </div>

            <div>
              <span className="font-mono text-xs text-[#78716C] dark:text-[#A8A29E] tabular-nums">02</span>
              <h3 className="mt-1 font-display text-lg font-bold text-[#141416] dark:text-[#FFFFFF]">
                {isAr ? 'تطبيقات الذكاء الاصطناعي' : 'AI Compute Workloads'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {isAr
                  ? 'بين عامي 2022 و2025، أصبح تدريب وتشغيل النماذج الذكية المحرك الأسرع لاستهلاك الطاقة عبر مجمّعات GPU/TPU ذات السحب الكهربائي المرتفع في الرف الواحد.'
                  : 'From 2022 through 2025, large-scale training and inference emerged as the fastest-growing load, deploying dense accelerator racks drawing several times more power per cabinet.'}
              </p>
            </div>

            <div>
              <span className="font-mono text-xs text-[#78716C] dark:text-[#A8A29E] tabular-nums">03</span>
              <h3 className="mt-1 font-display text-lg font-bold text-[#141416] dark:text-[#FFFFFF]">
                {isAr ? 'الهواتف الذكية والخدمات اليومية' : 'Smartphones & Daily Digital Services'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {isAr
                  ? 'رغم استهلاك الهاتف بضع واطات فقط، فإن مليارات الهواتف تعتمد على بث الفيديو والمزامنة السحابية التي تولّد عبئًا مستمرًا على الخوادم البعيدة.'
                  : 'While a smartphone draws only a few watts locally, billions of connected handsets trigger constant HD video streaming, cloud sync, and remote server processing.'}
              </p>
            </div>
          </div>

          {/* Two Documentary Photographic Plates illustrating Mobile/Cloud link & AI Clusters */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <DocumentaryFigure
              src="/images/chapter3-cloud-devices.jpg"
              alt={
                isAr
                  ? 'ربط استخدام الهاتف الذكي اليومي بالخوادم السحابية عبر شبكات الألياف الضوئية'
                  : 'Connecting daily smartphone analytics to fiber-optic cloud switching racks'
              }
              figureNumber={isAr ? 'شكل 3.2' : 'Fig. 3.2'}
              caption={
                isAr
                  ? 'استخدام الهاتف الذكي يستهلك بضع واطات محليًا لكنه يستدعي معالجة متواصلة عبر خزائن الشبكات والخوادم السحابية.'
                  : 'A handheld smartphone draws low local power while triggering continuous processing across remote cloud racks.'
              }
              source={isAr ? 'توثيق البنية الشبكية والسحابية' : 'Cloud & Edge Infrastructure Visual'}
            />

            <DocumentaryFigure
              src="/images/datacenter-ai-clusters.jpg"
              alt={
                isAr
                  ? 'مجمّعات خوادم الذكاء الاصطناعي عالية الكثافة الكهربائية'
                  : 'High-density AI server clusters inside modern data halls'
              }
              figureNumber={isAr ? 'شكل 3.3' : 'Fig. 3.3'}
              caption={
                isAr
                  ? 'مجمّعات خوادم مترابطة ذات كثافة طاقة مرتفعة لدعم تدريب النماذج وتحليل البيانات الضخمة (2022–2025).'
                  : 'Interconnected high-density server clusters driving rapid facility load growth between 2022 and 2025.'
              }
              source={isAr ? 'توثيق مراكز البيانات الحديثة' : 'Data Center Cluster Documentation'}
            />
          </div>

          {/* Interactive Personal Cloud Footprint Estimator */}
          <div className="mt-8 border border-[#E4E4E7] bg-[#FFFFFF] p-5 sm:p-7 dark:border-[#2D2D32] dark:bg-[#18181B]">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h3 className="font-display text-lg font-bold text-[#141416] dark:text-[#FFFFFF]">
                  {isAr
                    ? 'حاسبة تفاعلية: الأثر الطاقي لاستخدامك السحابي اليومي على الخوادم'
                    : 'Interactive Estimator: Remote Server Energy From Daily Digital Habits'}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA]">
                  {isAr
                    ? 'اضبط معدلات استخدامك اليومي لتقدير الطاقة المستهلكة في مراكز البيانات والشبكات بعيدًا عن شاشة هاتفك.'
                    : 'Adjust your daily usage below to estimate remote data center and network watt-hours triggered behind the scenes.'}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3 text-xs" dir="ltr">
                  <div>
                    <div className="flex justify-between font-medium text-[#141416] dark:text-[#F4F4F5]">
                      <span>{isAr ? 'بث فيديو (ساعة)' : 'Streaming (hrs)'}</span>
                      <span className="font-mono tabular-nums">{videoHours} h</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={10}
                      step={0.5}
                      value={videoHours}
                      onChange={(e) => setVideoHours(Number(e.target.value))}
                      className="chronology-slider mt-1.5 w-full"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between font-medium text-[#141416] dark:text-[#F4F4F5]">
                      <span>{isAr ? 'طلبات ذكية/يوم' : 'Cloud Queries'}</span>
                      <span className="font-mono tabular-nums">{aiPrompts}</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={aiPrompts}
                      onChange={(e) => setAiPrompts(Number(e.target.value))}
                      className="chronology-slider mt-1.5 w-full"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between font-medium text-[#141416] dark:text-[#F4F4F5]">
                      <span>{isAr ? 'اجتماعات/تعلم (ساعة)' : 'Video Calls (hrs)'}</span>
                      <span className="font-mono tabular-nums">{cloudMeetingsHours} h</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={8}
                      step={0.5}
                      value={cloudMeetingsHours}
                      onChange={(e) => setCloudMeetingsHours(Number(e.target.value))}
                      className="chronology-slider mt-1.5 w-full"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-px border border-[#E4E4E7] bg-[#E4E4E7] dark:border-[#2D2D32] dark:bg-[#2D2D32]">
                <div className="bg-[#FAFAFA] p-4 dark:bg-[#111113]">
                  <span className="text-[11px] font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                    {isAr ? 'الطاقة السحابية المقدرة يوميًا' : 'Est. Remote Energy / Day'}
                  </span>
                  <p className="mt-1 font-mono text-2xl font-bold text-[#141416] dark:text-[#FFFFFF] tabular-nums" dir="ltr">
                    {estimatedDailyWh} Wh
                  </p>
                </div>
                <div className="bg-[#FAFAFA] p-4 dark:bg-[#111113]">
                  <span className="text-[11px] font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                    {isAr ? 'الإجمالي السنوي للفرد' : 'Annualized Footprint'}
                  </span>
                  <p className="mt-1 font-mono text-2xl font-bold text-[#78716C] dark:text-[#A8A29E] tabular-nums" dir="ltr">
                    {((estimatedDailyWh * 365) / 1000).toFixed(1)} kWh
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 border border-[#E4E4E7] bg-[#FFFFFF] p-6 dark:border-[#2D2D32] dark:bg-[#18181B]">
            <h3 className="font-display text-lg font-bold text-[#141416] dark:text-[#FFFFFF]">
              {isAr
                ? 'دور مراكز البيانات والخوادم في استهلاك الطاقة'
                : 'How Data Centers & Servers Consume Electricity'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#141416] dark:text-[#F4F4F5]">
              {isAr
                ? 'يتوزع استهلاك مركز البيانات بين: (1) المعالجات والذاكرة، (2) التخزين والشبكات، (3) أنظمة التبريد لإزالة الحرارة، و(4) فاقد توزيع الطاقة (UPS)؛ ويُقاس هذا التوازن بمؤشر فعالية استخدام الطاقة (PUE).'
                : 'Facility electricity splits across: (1) server CPUs, accelerators, and memory; (2) storage and optical networking; (3) thermal cooling systems; and (4) UPS power conversion—summarized by Power Usage Effectiveness (PUE).'}
            </p>
          </div>
        </section>

        {/* IEA Energy Demand Chart */}
        {!isHidden('ch3-iea-chart') && (
          <div className="mt-12">
            <ChartContainer
              title={
                isAr
                  ? 'الطلب العالمي للكهرباء في مراكز البيانات (تقارير وتوقعات IEA)'
                  : 'Global Data Center Electricity Demand (IEA Reports & Projection)'
              }
              subtitle={
                isAr
                  ? 'البيانات المسجلة بين 2022 و2025 مقارنة بالتوقع المستقبلي لعام 2030'
                  : 'Documented IEA estimates (2022–2025) alongside the 2030 central projection'
              }
              yAxisUnit="TWh / Year"
              source="International Energy Agency (IEA) — Electricity 2024 & Energy and AI Reports"
              caption={
                isAr
                  ? 'تشير بيانات IEA إلى ارتفاع الطلب من نحو 200 TWh في 2022 إلى قرابة 415 TWh في 2024 (~1.5% من كهرباء العالم)، مع توقع تجاوز الضعف بحلول 2030.'
                  : 'IEA tracks global data center electricity rising from ~200 TWh in 2022 to ~415 TWh in 2024 (~1.5% of world electricity), approaching ~490 TWh in 2025 and projected near ~945 TWh by 2030.'
              }
            >
              <div className="h-[300px] sm:h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={ieaChartData} margin={{top: 12, right: 16, left: 4, bottom: 20}}>
                    <CartesianGrid stroke={gridStroke} strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="label" tick={{fill: tickFill, fontSize: 11}} />
                    <YAxis width={45} tick={{fill: tickFill, fontSize: 11}} domain={[0, 1100]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: isDark ? '#18181B' : '#FFFFFF',
                        borderColor: gridStroke,
                        color: isDark ? '#F4F4F5' : '#141416',
                        fontSize: '12px',
                      }}
                      formatter={(value: unknown) => [`${value} TWh`, isAr ? 'استهلاك الكهرباء' : 'Electricity Demand']}
                      labelFormatter={(_label, payload) => {
                        const row = payload?.[0]?.payload as {label?: string; note?: string} | undefined;
                        return row ? `${row.label} — ${row.note}` : '';
                      }}
                    />
                    <Bar dataKey="twh" radius={[2, 2, 0, 0]} maxBarSize={64}>
                      {ieaChartData.map((entry) => (
                        <Cell
                          key={entry.label}
                          fill={entry.type === 'projected' ? secondaryFill : primaryFill}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-6 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block h-3 w-3 bg-[#141416] dark:bg-[#F4F4F5]" />
                  <span>{isAr ? 'بيانات مسجلة (2022–2025)' : 'Observed IEA Estimates (2022–2025)'}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block h-3 w-3 bg-[#78716C] dark:bg-[#A8A29E]" />
                  <span>{isAr ? 'توقع مستقبلي (2030)' : 'IEA 2030 Projection'}</span>
                </span>
              </div>
            </ChartContainer>
          </div>
        )}

        {/* Field Survey */}
        {!isHidden('ch3-survey') && (
          <section id="survey-section" className="mt-14 border-t border-[#E4E4E7] pt-12 dark:border-[#2D2D32]">
            <div className="max-w-3xl">
              <h2 className="font-display text-2xl font-bold text-[#141416] dark:text-[#FFFFFF]">
                {isAr
                  ? 'الاستطلاع الميداني: استخدام الخدمات السحابية والرقمية يوميًا'
                  : 'Field Survey: Daily Cloud & Digital Service Usage'}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {isAr
                  ? 'استبيان ميداني يوثّق أنماط الاستخدام اليومي للخدمات السحابية والرقمية لدى الطلاب والمعلمين، وتُحدَّث الرسوم البيانية أدناه تلقائيًا مع كل مشاركة.'
                  : 'Field questionnaire documenting daily cloud, video, and digital service habits among students and educators. Charts below update automatically with each submitted response.'}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <form
                onSubmit={handleSubmit}
                className="border border-[#E4E4E7] bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-5 dark:border-[#2D2D32] dark:bg-[#18181B]"
              >
                <h3 className="font-display text-lg font-bold text-[#141416] dark:text-[#FFFFFF]">
                  {isAr ? 'نموذج المشاركة في الاستطلاع' : 'Survey Questionnaire'}
                </h3>

                <div className="mt-5 space-y-5 text-sm">
                  <div>
                    <label htmlFor="survey-role" className="block font-semibold text-[#141416] dark:text-[#FFFFFF]">
                      {isAr ? '1. الصفة أو الفئة' : '1. Participant Role'}
                    </label>
                    <select
                      id="survey-role"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-sm text-[#141416] dark:border-[#2D2D32] dark:bg-[#111113] dark:text-[#F4F4F5]"
                    >
                      {SURVEY_OPTIONS_BILINGUAL.roles.map((r) => (
                        <option key={r.value} value={r.value}>
                          {isAr ? r.ar : r.en}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block font-semibold text-[#141416] dark:text-[#FFFFFF]">
                      {isAr ? '2. متوسط الاستخدام اليومي للخدمات الرقمية' : '2. Daily Digital Service Usage'}
                    </span>
                    <div className="mt-2 space-y-2">
                      {SURVEY_OPTIONS_BILINGUAL.dailyHours.map((h) => (
                        <label
                          key={h.value}
                          className="flex min-h-[36px] cursor-pointer items-center gap-2.5 text-xs text-[#141416] dark:text-[#F4F4F5]"
                        >
                          <input
                            type="radio"
                            name="dailyHours"
                            value={h.value}
                            checked={dailyHours === h.value}
                            onChange={(e) => setDailyHours(e.target.value)}
                            className="h-4 w-4 accent-[#141416] dark:accent-[#F4F4F5]"
                          />
                          <span>{isAr ? h.ar : h.en}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block font-semibold text-[#141416] dark:text-[#FFFFFF]">
                      {isAr ? '3. الخدمات السحابية المستخدمة يوميًا' : '3. Daily Cloud Services Used'}
                    </span>
                    <div className="mt-2 space-y-2">
                      {SURVEY_OPTIONS_BILINGUAL.services.map((srv) => (
                        <label
                          key={srv.value}
                          className="flex min-h-[36px] cursor-pointer items-center gap-2.5 text-xs text-[#141416] dark:text-[#F4F4F5]"
                        >
                          <input
                            type="checkbox"
                            checked={services.includes(srv.value)}
                            onChange={() => toggleService(srv.value)}
                            className="h-4 w-4 accent-[#141416] dark:accent-[#F4F4F5]"
                          />
                          <span>{isAr ? srv.ar : srv.en}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="survey-ai" className="block font-semibold text-[#141416] dark:text-[#FFFFFF]">
                      {isAr ? '4. معدل استخدام التطبيقات الذكية السحابية' : '4. Cloud Tool Usage Frequency'}
                    </label>
                    <select
                      id="survey-ai"
                      value={aiFrequency}
                      onChange={(e) => setAiFrequency(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-sm text-[#141416] dark:border-[#2D2D32] dark:bg-[#111113] dark:text-[#F4F4F5]"
                    >
                      {SURVEY_OPTIONS_BILINGUAL.aiFrequencies.map((freq) => (
                        <option key={freq.value} value={freq.value}>
                          {isAr ? freq.ar : freq.en}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="survey-awareness" className="block font-semibold text-[#141416] dark:text-[#FFFFFF]">
                      {isAr ? '5. الوعي باستهلاك طاقة الخوادم' : '5. Awareness of Server Energy Consumption'}
                    </label>
                    <select
                      id="survey-awareness"
                      value={awareness}
                      onChange={(e) => setAwareness(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-sm text-[#141416] dark:border-[#2D2D32] dark:bg-[#111113] dark:text-[#F4F4F5]"
                    >
                      {SURVEY_OPTIONS_BILINGUAL.awarenessLevels.map((lvl) => (
                        <option key={lvl.value} value={lvl.value}>
                          {isAr ? lvl.ar : lvl.en}
                        </option>
                      ))}
                    </select>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 border border-[#78716C] bg-[#FAFAFA] p-3 text-xs text-[#141416] dark:bg-[#111113] dark:text-[#F4F4F5]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0 text-[#78716C] dark:text-[#A8A29E]" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {submitSuccess && (
                    <div
                      role="status"
                      className="flex items-start gap-2 border border-[#141416] bg-[#FAFAFA] p-3 text-xs text-[#141416] dark:border-[#F4F4F5] dark:bg-[#111113] dark:text-[#F4F4F5]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#141416] dark:text-[#F4F4F5]" />
                      <span>{submitSuccess}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="min-h-[44px] w-full bg-[#141416] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#2D2D32] disabled:opacity-60 dark:bg-[#F4F4F5] dark:text-[#111113] dark:hover:bg-[#FFFFFF]"
                  >
                    {submitting
                      ? isAr
                        ? 'جارٍ الحفظ...'
                        : 'Submitting...'
                      : isAr
                        ? 'إرسال المشاركة'
                        : 'Submit Response'}
                  </button>
                </div>
              </form>

              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="grid grid-cols-1 gap-px border border-[#E4E4E7] bg-[#E4E4E7] sm:grid-cols-3 dark:border-[#2D2D32] dark:bg-[#2D2D32]">
                  <div className="bg-[#FFFFFF] p-4 dark:bg-[#18181B]">
                    <span className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
                      {isAr ? 'عدد المشاركين' : 'Participants'}
                    </span>
                    <p className="mt-1 font-mono text-2xl font-bold text-[#141416] dark:text-[#FFFFFF] tabular-nums">
                      {loadingSurvey ? '...' : summary?.totalParticipants ?? 0}
                    </p>
                  </div>
                  <div className="bg-[#FFFFFF] p-4 dark:bg-[#18181B]">
                    <span className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
                      {isAr ? 'تاريخ بدء الجمع' : 'Collection Start'}
                    </span>
                    <p className="mt-1 text-sm font-semibold text-[#141416] dark:text-[#FFFFFF]">
                      {loadingSurvey ? '...' : formatDate(summary?.firstSubmissionAt ?? null, isAr)}
                    </p>
                  </div>
                  <div className="bg-[#FFFFFF] p-4 dark:bg-[#18181B]">
                    <span className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
                      {isAr ? 'آخر مشاركة' : 'Latest Entry'}
                    </span>
                    <p className="mt-1 text-sm font-semibold text-[#141416] dark:text-[#FFFFFF]">
                      {loadingSurvey ? '...' : formatDate(summary?.lastSubmissionAt ?? null, isAr)}
                    </p>
                  </div>
                </div>

                {/* Interactive Survey Dimension Tabs */}
                {summary && summary.totalParticipants > 0 && (
                  <div className="flex flex-wrap gap-1 border border-[#E4E4E7] bg-[#FFFFFF] p-1 dark:border-[#2D2D32] dark:bg-[#18181B]">
                    {(
                      [
                        {id: 'hours', en: 'Daily Hours', ar: 'الساعات اليومية'},
                        {id: 'services', en: 'Cloud Services', ar: 'الخدمات السحابية'},
                        {id: 'ai', en: 'Cloud AI Freq', ar: 'الاستخدام الذكي'},
                        {id: 'awareness', en: 'Energy Awareness', ar: 'الوعي بالطاقة'},
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSurveyChartTab(tab.id)}
                        className={`flex-1 min-h-[38px] px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                          surveyChartTab === tab.id
                            ? 'bg-[#141416] text-[#FFFFFF] dark:bg-[#F4F4F5] dark:text-[#111113]'
                            : 'text-[#52525B] hover:bg-[#F2F2F3] dark:text-[#A1A1AA] dark:hover:bg-[#222226]'
                        }`}
                      >
                        {isAr ? tab.ar : tab.en}
                      </button>
                    ))}
                  </div>
                )}

                {loadingSurvey ? (
                  <div className="border border-[#E4E4E7] bg-[#FFFFFF] p-8 text-center text-sm text-[#52525B] dark:border-[#2D2D32] dark:bg-[#18181B] dark:text-[#A1A1AA]">
                    {isAr ? 'جارٍ تحميل بيانات الاستطلاع...' : 'Loading survey data...'}
                  </div>
                ) : !summary || summary.totalParticipants === 0 ? (
                  <div className="border border-[#E4E4E7] bg-[#FFFFFF] p-8 dark:border-[#2D2D32] dark:bg-[#18181B]">
                    <h3 className="font-display text-lg font-bold text-[#141416] dark:text-[#FFFFFF]">
                      {isAr ? 'لم تُسجّل مشاركات بعد' : 'No Submissions Recorded Yet'}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      {isAr
                        ? 'شارك بإجاباتك في النموذج لعرض التوزيع الإحصائي للمشاركين.'
                        : 'Complete the questionnaire to display the participant distribution charts.'}
                    </p>
                  </div>
                ) : (
                  <ChartContainer
                    title={
                      surveyChartTab === 'hours'
                        ? isAr
                          ? 'نتائج الاستطلاع: ساعات الاستخدام اليومي'
                          : 'Survey Results: Daily Usage Hours'
                        : surveyChartTab === 'services'
                          ? isAr
                            ? 'نتائج الاستطلاع: الخدمات السحابية الأكثر استخدامًا'
                            : 'Survey Results: Most-Used Cloud Services'
                          : surveyChartTab === 'ai'
                            ? isAr
                              ? 'نتائج الاستطلاع: تكرار استخدام الأدوات السحابية الذكية'
                              : 'Survey Results: Cloud Tool Usage Frequency'
                            : isAr
                              ? 'نتائج الاستطلاع: مستوى الوعي باستهلاك طاقة الخوادم'
                              : 'Survey Results: Server Energy Awareness'
                    }
                    yAxisUnit={isAr ? 'عدد المشاركين' : 'Participants'}
                    source={`COMPUTING & BEYOND Field Survey (n=${summary.totalParticipants})`}
                    caption={
                      isAr
                        ? 'التوزيع الإحصائي المباشر لإجابات المشاركين المسجلة في الاستطلاع الميداني.'
                        : 'Live statistical breakdown across submitted empirical survey responses.'
                    }
                  >
                    <div className="h-[260px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={
                            surveyChartTab === 'hours'
                              ? summary.byDailyHours.map((d) => ({
                                  label: mapCanonicalLabel(d.label, SURVEY_OPTIONS_BILINGUAL.dailyHours),
                                  count: d.count,
                                }))
                              : surveyChartTab === 'services'
                                ? summary.byService.map((d) => ({
                                    label: mapCanonicalLabel(d.label, SURVEY_OPTIONS_BILINGUAL.services),
                                    count: d.count,
                                  }))
                                : surveyChartTab === 'ai'
                                  ? summary.byAiFrequency.map((d) => ({
                                      label: mapCanonicalLabel(d.label, SURVEY_OPTIONS_BILINGUAL.aiFrequencies),
                                      count: d.count,
                                    }))
                                  : summary.byAwareness.map((d) => ({
                                      label: mapCanonicalLabel(d.label, SURVEY_OPTIONS_BILINGUAL.awarenessLevels),
                                      count: d.count,
                                    }))
                          }
                          layout="vertical"
                          margin={{top: 6, right: 16, left: 6, bottom: 6}}
                        >
                          <CartesianGrid stroke={gridStroke} strokeDasharray="3 3" horizontal={false} />
                          <XAxis type="number" allowDecimals={false} tick={{fill: tickFill, fontSize: 11}} />
                          <YAxis
                            type="category"
                            dataKey="label"
                            width={145}
                            tick={{fill: isDark ? '#F4F4F5' : '#141416', fontSize: 11}}
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: isDark ? '#18181B' : '#FFFFFF',
                              borderColor: gridStroke,
                              color: isDark ? '#F4F4F5' : '#141416',
                              fontSize: '12px',
                            }}
                          />
                          <Bar
                            dataKey="count"
                            fill={surveyChartTab === 'services' ? secondaryFill : primaryFill}
                            barSize={22}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </ChartContainer>
                )}
              </div>
            </div>
          </section>
        )}

        <CustomSectionsBlock targetPage="chapter3" />
        <ChapterFooterNav chapterNumber={3} onNavigate={onNavigate} />
      </div>
    </div>
  );
}
