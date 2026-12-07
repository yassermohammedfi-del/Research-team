import {useState} from 'react';
import {
  CartesianGrid,
  Legend,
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
import {PROCESSOR_MILESTONES} from '../data/bilingualData.ts';
import type {AppRoute} from '../types/research.ts';

interface Chapter2PageProps {
  onNavigate: (route: AppRoute) => void;
}

export function Chapter2Page({onNavigate}: Chapter2PageProps) {
  const {language, theme, cms, t} = useAppContext();
  const isAr = language === 'ar';
  const isDark = theme === 'dark';
  const chapter = cms.chapters.find((c) => c.id === 2) ?? cms.chapters[1];
  const isHidden = (blockId: string) => cms.hiddenBuiltInBlocks.includes(blockId);

  const [freqGhz, setFreqGhz] = useState<number>(3.2);
  const [voltage, setVoltage] = useState<number>(0.95);
  const [nodeNm, setNodeNm] = useState<number>(5);

  const dynamicIndex = Math.round(voltage * voltage * freqGhz * 32);
  const leakageIndex = Math.round((14 / Math.max(nodeNm, 2)) * Math.pow(voltage / 0.85, 2) * 18);
  const totalPowerIndex = dynamicIndex + leakageIndex;
  const leakageShare = Math.round((leakageIndex / Math.max(totalPowerIndex, 1)) * 100);

  const applyPreset = (v: number, f: number, n: number) => {
    setVoltage(v);
    setFreqGhz(f);
    setNodeNm(n);
  };

  const primaryStroke = isDark ? '#F4F4F5' : '#141416';
  const secondaryStroke = isDark ? '#A8A29E' : '#78716C';
  const gridStroke = isDark ? '#2D2D32' : '#E4E4E7';
  const tickFill = isDark ? '#A1A1AA' : '#52525B';

  return (
    <div>
      <ChapterHeader chapterNumber={2} onNavigate={onNavigate} />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <section>
              <h2 className="font-display text-xl font-bold text-[#141416] dark:text-[#FFFFFF]">
                {t(chapter.introHeading)}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#141416] dark:text-[#F4F4F5]">
                {t(chapter.introBody)}
              </p>
            </section>

            <section className="border-t border-[#E4E4E7] pt-7 dark:border-[#2D2D32]">
              <h2 className="font-display text-xl font-bold text-[#141416] dark:text-[#FFFFFF]">
                {isAr ? 'ثانيًا: تيارات التسرب (Leakage Currents)' : '2. Leakage Currents & Quantum Tunneling'}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#141416] dark:text-[#F4F4F5]">
                {isAr
                  ? 'يتكوّن الترانزستور الحديث من بوابة تتحكم في مرور الإلكترونات عبر طبقة عازلة فائقة الرقّة. عند التصغير النانومتري، تصبح هذه الطبقة بسماكة بضع ذرات فقط، فتظهر ظاهرة النفق الكمومي (Quantum Tunneling) التي تسمح للإلكترونات بالتسرب حتى في حالة الإيقاف (OFF)، ما يحوّل جزءًا متزايدًا من الكهرباء إلى طاقة ساكنة مهدورة وحرارة مستمرة.'
                  : 'Modern transistors rely on an insulating gate dielectric only a few atoms thick. At single-digit nanometer scales, quantum tunneling allows electrons to leak across the barrier even when the transistor is switched OFF—turning electricity into wasted static power and continuous heat.'}
              </p>

              {/* Quantum Tunneling Figure right next to section explanation */}
              <div className="mt-5">
                <DocumentaryFigure
                  src="/images/quantum-leakage-diagram.jpg"
                  alt={
                    isAr
                      ? 'توضيح فيزيائي لطبقة العزل النانومترية وظاهرة تسرب الإلكترونات'
                      : 'Physical illustration of nanometer gate dielectric and electron leakage tunneling'
                  }
                  figureNumber={isAr ? 'شكل 2.2' : 'Fig. 2.2'}
                  caption={
                    isAr
                      ? 'رسم توضيحي لبنية بوابة الترانزستور النانومتري وتسرّب الإلكترونات عبر الحاجز العازل الرقيق مما يرفع الطاقة الساكنة.'
                      : 'Nanometer transistor gate stack illustrating how thin oxide barriers permit static electron leakage currents.'
                  }
                  source={isAr ? 'توثيق هندسي لفيزياء أشباه الموصلات' : 'Semiconductor Physics Archive'}
                  aspectClass="aspect-[16/9]"
                />
              </div>
            </section>

            <section className="border-t border-[#E4E4E7] pt-7 dark:border-[#2D2D32]">
              <h2 className="font-display text-xl font-bold text-[#141416] dark:text-[#FFFFFF]">
                {isAr
                  ? 'ثالثًا: تبديد الحرارة ونهاية تحجيم دينارد'
                  : '3. Heat Dissipation & The End of Dennard Scaling'}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#141416] dark:text-[#F4F4F5]">
                {isAr
                  ? 'طوال الفترة من السبعينيات حتى 2005 تقريبًا، حافظ تحجيم دينارد (Dennard Scaling) على ثبات كثافة الطاقة لأن الجهد الكهربائي كان ينخفض بالتوازي مع تصغير الترانزستور. لكن مع تعذّر خفض الجهد دون زيادة تيارات التسرب، انهار تحجيم دينارد قرابة 2005، وأدت المعادلة (P ≈ C · V² · f) إلى اصطدام المعالجات بجدار حراري أجبر الصناعة على تثبيت الترددات عند 3–5 GHz والانتقال لتعدد الأنوية.'
                  : 'From the 1970s through ~2005, Dennard Scaling kept power density constant because supply voltage dropped alongside transistor dimensions. Once voltage hit a floor near ~0.7–1.0 V due to leakage, dynamic power (P ≈ C · V² · f) surged per square millimeter, creating a thermal wall that capped clock speeds around 3–5 GHz and forced the shift to multi-core designs and Dark Silicon.'}
              </p>
            </section>

            <section className="border-t border-[#E4E4E7] pt-7 dark:border-[#2D2D32]">
              <h2 className="font-display text-xl font-bold text-[#141416] dark:text-[#FFFFFF]">
                {isAr
                  ? 'رابعًا: حدود تصغير الترانزستورات وأثرها على الخوادم'
                  : '4. Atomic Miniaturization Limits & Server Impact'}
              </h2>
              <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                <li>
                  <strong className="text-[#141416] dark:text-[#FFFFFF]">
                    {isAr ? 'الحد الذري والتصنيعي:' : 'Atomic & Lithographic Floor:'}
                  </strong>{' '}
                  {isAr
                    ? 'يقترب حجم القناة الفعال من ثابت الشبكة البلورية للسيليكون (0.543 nm)، مع ارتفاع هائل في تكلفة الطباعة الضوئية بالأشعة فوق البنفسجية (EUV).'
                    : 'Channel dimensions approach silicon lattice spacing (0.543 nm), escalating EUV lithography complexity and defect sensitivity.'}
                </li>
                <li>
                  <strong className="text-[#141416] dark:text-[#FFFFFF]">
                    {isAr ? 'تأخير ومقاومة الوصلات (Interconnect RC):' : 'Interconnect RC Bottlenecks:'}
                  </strong>{' '}
                  {isAr
                    ? 'تزداد مقاومة الأسلاك النحاسية الدقيقة داخل الشريحة، فيستهلك نقل البيانات طاقة تقارب طاقة الحساب نفسها.'
                    : 'Ultra-thin copper interconnects suffer higher resistance, making data movement nearly as energy-expensive as computation.'}
                </li>
                <li>
                  <strong className="text-[#141416] dark:text-[#FFFFFF]">
                    {isAr ? 'الأثر على الخوادم:' : 'Server Socket Impact:'}
                  </strong>{' '}
                  {isAr
                    ? 'يرتفع الاستهلاك الحراري للمعالج الخادمي الحديث (TDP) إلى 350–450 W، ما يجعل التبريد والمعمارية المتخصصة حاسمين.'
                    : 'Modern server CPU sockets now reach 350–450 W TDP, shifting efficiency efforts to multi-core throttling, packaging, and cooling.'}
                </li>
              </ul>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <DocumentaryFigure
              src={chapter.imageUrl}
              alt={t(chapter.imageCaption)}
              figureNumber={isAr ? 'شكل 2.1' : 'Fig. 2.1'}
              caption={t(chapter.imageCaption)}
              source={isAr ? 'مادة توثيقية لهندسة التبديد الحراري' : 'Thermal Engineering Documentation'}
            />

            {/* Interactive Educational Physics Model */}
            {!isHidden('ch2-simulator') && (
              <div className="border border-[#E4E4E7] bg-[#FFFFFF] p-5 dark:border-[#2D2D32] dark:bg-[#18181B]">
                <h3 className="text-sm font-bold text-[#141416] dark:text-[#FFFFFF]">
                  {isAr
                    ? 'نموذج تفاعلي: علاقة الجهد والتردد بالحرارة والتسرب'
                    : 'Physics Explorer: P ≈ C·V²·f + Leakage'}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {isAr
                    ? 'اختر سيناريو جاهزًا أو حرّك المؤشرات لمقارنة القدرة الديناميكية بتيارات التسرب الساكنة.'
                    : 'Pick a real historical preset or adjust voltage, clock frequency, and node geometry to compare dynamic power vs. static leakage.'}
                </p>

                {/* Historical Era Presets */}
                <div className="mt-3 grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={() => applyPreset(1.35, 3.8, 14)}
                    className="min-h-[38px] border border-[#E4E4E7] bg-[#FAFAFA] px-2 py-1.5 text-[11px] font-medium text-[#141416] hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#111113] dark:text-[#F4F4F5] dark:hover:bg-[#222226]"
                  >
                    {isAr ? '2005 جدار حراري' : '2005 Wall'}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset(0.95, 3.2, 5)}
                    className="min-h-[38px] border border-[#E4E4E7] bg-[#FAFAFA] px-2 py-1.5 text-[11px] font-medium text-[#141416] hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#111113] dark:text-[#F4F4F5] dark:hover:bg-[#222226]"
                  >
                    {isAr ? '5nm خادم حديث' : '5nm Server'}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset(0.75, 2.6, 3)}
                    className="min-h-[38px] border border-[#E4E4E7] bg-[#FAFAFA] px-2 py-1.5 text-[11px] font-medium text-[#141416] hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#111113] dark:text-[#F4F4F5] dark:hover:bg-[#222226]"
                  >
                    {isAr ? '3nm GAAFET' : '3nm Node'}
                  </button>
                </div>

                <div className="mt-4 space-y-3.5 text-xs">
                  <div>
                    <div className="flex justify-between font-medium">
                      <span>{isAr ? 'الجهد الكهربائي (Voltage)' : 'Supply Voltage (V)'}</span>
                      <span className="font-mono tabular-nums">{voltage.toFixed(2)} V</span>
                    </div>
                    <input
                      type="range"
                      min={0.7}
                      max={1.35}
                      step={0.05}
                      value={voltage}
                      onChange={(e) => setVoltage(Number(e.target.value))}
                      className="chronology-slider mt-1 w-full"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-medium">
                      <span>{isAr ? 'التردد (Frequency)' : 'Clock Frequency (f)'}</span>
                      <span className="font-mono tabular-nums">{freqGhz.toFixed(1)} GHz</span>
                    </div>
                    <input
                      type="range"
                      min={1.5}
                      max={5.0}
                      step={0.1}
                      value={freqGhz}
                      onChange={(e) => setFreqGhz(Number(e.target.value))}
                      className="chronology-slider mt-1 w-full"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-medium">
                      <span>{isAr ? 'عقدة التصنيع (Process Node)' : 'Process Node (nm)'}</span>
                      <span className="font-mono tabular-nums">{nodeNm} nm</span>
                    </div>
                    <input
                      type="range"
                      min={3}
                      max={14}
                      step={1}
                      value={nodeNm}
                      onChange={(e) => setNodeNm(Number(e.target.value))}
                      className="chronology-slider mt-1 w-full"
                    />
                  </div>
                </div>

                {/* Proportional Heat Composition Bar */}
                <div className="mt-4 border-t border-[#E4E4E7] pt-3 dark:border-[#2D2D32]">
                  <div className="flex justify-between text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
                    <span>{isAr ? 'توزيع الطاقة:' : 'Power Split:'}</span>
                    <span className="font-mono tabular-nums">
                      {100 - leakageShare}% {isAr ? 'تشغيل' : 'Dynamic'} · {leakageShare}% {isAr ? 'تسرب' : 'Leakage'}
                    </span>
                  </div>
                  <div className="mt-1.5 flex h-2.5 w-full overflow-hidden bg-[#F2F2F3] dark:bg-[#222226]" dir="ltr">
                    <div
                      style={{width: `${100 - leakageShare}%`}}
                      className="bg-[#141416] dark:bg-[#F4F4F5] transition-all duration-200"
                    />
                    <div
                      style={{width: `${leakageShare}%`}}
                      className="bg-[#78716C] dark:bg-[#A8A29E] transition-all duration-200"
                    />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="border border-[#E4E4E7] bg-[#FAFAFA] p-2 dark:border-[#2D2D32] dark:bg-[#111113]">
                    <span className="block text-[10px] text-[#52525B] dark:text-[#A1A1AA]">
                      {isAr ? 'ديناميكية' : 'Dynamic'}
                    </span>
                    <span className="font-mono text-sm font-bold text-[#141416] dark:text-[#FFFFFF] tabular-nums">
                      {dynamicIndex}
                    </span>
                  </div>
                  <div className="border border-[#E4E4E7] bg-[#FAFAFA] p-2 dark:border-[#2D2D32] dark:bg-[#111113]">
                    <span className="block text-[10px] text-[#52525B] dark:text-[#A1A1AA]">
                      {isAr ? 'تسرب' : 'Leakage'}
                    </span>
                    <span className="font-mono text-sm font-bold text-[#78716C] dark:text-[#A8A29E] tabular-nums">
                      {leakageIndex}
                    </span>
                  </div>
                  <div className="border border-[#E4E4E7] bg-[#FAFAFA] p-2 dark:border-[#2D2D32] dark:bg-[#111113]">
                    <span className="block text-[10px] text-[#52525B] dark:text-[#A1A1AA]">
                      {isAr ? 'الحرارة الكلية' : 'Total Heat'}
                    </span>
                    <span className="font-mono text-sm font-bold text-[#141416] dark:text-[#FFFFFF] tabular-nums">
                      {totalPowerIndex}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Moore's Law Chart */}
        {!isHidden('ch2-chart') && (
          <div className="mt-12">
            <ChartContainer
              title={
                isAr
                  ? 'قانون مور: التوقع النظري (تضاعف كل عامين) مقابل البيانات الفعلية للمعالجات'
                  : "Moore's Law: Theoretical 2-Year Doubling vs. Actual Processors"
              }
              subtitle={
                isAr
                  ? 'مقارنة المنحنى النظري لمضاعفة 1971 مع القياسات المسجلة في المعالجات التجارية والخوادم'
                  : 'Comparing the theoretical 1971 doubling trend against commercial and server silicon'
              }
              yAxisUnit={isAr ? 'عدد الترانزستورات (لوغاريتمي)' : 'Transistor Count (Log Scale)'}
              source="Intel Historic Specifications · Apple & AMD Technical Disclosures (1971–2022)"
              caption={
                isAr
                  ? 'يبين الرسم أن المعالجات الفعلية تتبعت المنحنى النظري حتى أواخر العقد الأول من الألفية، ثم تباطأت على الرقاقة الأحادية قبل أن تعوّض معمارية الشرائح المتعددة (Chiplets) الفجوة.'
                  : 'Actual chips tracked the 2-year doubling line closely until the late 2000s, slowed on single monolithic dies (Apple M1), and bridged the gap through multi-die chiplet packaging (AMD EPYC Genoa).'
              }
            >
              <div className="h-[310px] sm:h-[360px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={PROCESSOR_MILESTONES}
                    margin={{top: 12, right: 16, left: 4, bottom: 20}}
                  >
                    <CartesianGrid stroke={gridStroke} strokeDasharray="3 3" />
                    <XAxis
                      dataKey="year"
                      tick={{fill: tickFill, fontSize: 11}}
                      label={{
                        value: isAr ? 'السنة' : 'Year',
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
                        if (v >= 1e9) return `${Math.round(v / 1e9)}B`;
                        if (v >= 1e6) return `${Math.round(v / 1e6)}M`;
                        if (v >= 1e3) return `${Math.round(v / 1e3)}K`;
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
                      formatter={(value: unknown, name: unknown) => [
                        Number(value).toLocaleString('en-US'),
                        name === 'theoreticalMoore'
                          ? isAr
                            ? 'التوقع النظري (×2 كل سنتين)'
                            : 'Theoretical (×2 / 2 yrs)'
                          : isAr
                            ? 'العدد الفعلي'
                            : 'Actual Processors',
                      ]}
                      labelFormatter={(_label, payload) => {
                        const row = payload?.[0]?.payload as {name?: string; year?: number} | undefined;
                        return row ? `${row.name} (${row.year})` : '';
                      }}
                    />
                    <Legend wrapperStyle={{paddingTop: '12px', fontSize: '12px'}} />
                    <Line
                      type="monotone"
                      dataKey="theoreticalMoore"
                      name={isAr ? 'التوقع النظري (مضاعفة كل سنتين)' : 'Theoretical Trend (×2 / 2 yrs)'}
                      stroke={secondaryStroke}
                      strokeWidth={2}
                      strokeDasharray="6 4"
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="transistors"
                      name={isAr ? 'البيانات الفعلية للمعالجات' : 'Actual Processors'}
                      stroke={primaryStroke}
                      strokeWidth={2.5}
                      dot={{r: 4, fill: primaryStroke}}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </ChartContainer>
          </div>
        )}

        <CustomSectionsBlock targetPage="chapter2" />
        <ChapterFooterNav chapterNumber={2} onNavigate={onNavigate} />
      </div>
    </div>
  );
}
