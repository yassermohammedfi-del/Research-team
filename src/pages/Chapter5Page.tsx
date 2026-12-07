import {useState} from 'react';
import {ChapterFooterNav, ChapterHeader} from '../components/ChapterChrome.tsx';
import {CustomSectionsBlock, DocumentaryFigure} from '../components/EditorialVisuals.tsx';
import {useAppContext} from '../context/AppContext.tsx';
import {ACCELERATOR_COMPARISON} from '../data/bilingualData.ts';
import type {AppRoute} from '../types/research.ts';

interface Chapter5PageProps {
  onNavigate: (route: AppRoute) => void;
}

const WORKLOAD_ADVISOR = [
  {
    id: 'os-db',
    titleEn: 'OS, Web Servers & SQL Databases',
    titleAr: 'أنظمة التشغيل، الويب، وقواعد البيانات',
    winner: 'CPU',
    tdp: '125 W – 350 W / socket',
    reasonEn:
      'Branch-heavy conditional logic, low-latency pointer chasing, and I/O orchestration fit large CPU cores with deep caches. GPUs and TPUs stall when threads diverge.',
    reasonAr:
      'الأحمال المعتمدة على التفرعات الشرطية وزمن الاستجابة المنخفض تتطلب أنوية CPU كبيرة وذاكرة Cache سريعة، بينما تتعطل أنوية GPU/TPU عند كثرة التفرعات.',
  },
  {
    id: 'training',
    titleEn: 'Deep Learning & Scientific Simulation',
    titleAr: 'تدريب الشبكات العصبية والمحاكاة العلمية',
    winner: 'GPU',
    tdp: '350 W (PCIe) – 700 W (SXM)',
    reasonEn:
      'Thousands of parallel SIMT cores plus Tensor cores paired with broad CUDA/ROCm ecosystems deliver order-of-magnitude higher parallel FLOPs per watt than general CPUs.',
    reasonAr:
      'تجمع آلاف الأنوية المتوازية مع وحدات Tensor وبيئة CUDA/ROCm المرنة، مما يمنح قفزة هائلة في العمليات الحسابية لكل واط مقارنة بالمعالج المركزي.',
  },
  {
    id: 'tensor-scale',
    titleEn: 'Massive Matrix / Tensor Workloads (XLA)',
    titleAr: 'ضرب المصفوفات الضخم في تعلم الآلة',
    winner: 'TPU',
    tdp: '200 W (v4) – 450 W (v5p)',
    reasonEn:
      'Systolic arrays stream matrix weights directly from ALU to ALU without repeated SRAM/DRAM fetches, maximizing matrix operations per watt inside compatible frameworks.',
    reasonAr:
      'تمرر المصفوفات الانقباضية البيانات مباشرة بين وحدات الحساب دون تكرار القراءة من الذاكرة، مما يقلل الطاقة المهدرة لكل عملية مصفوفات.',
  },
] as const;

export function Chapter5Page({onNavigate}: Chapter5PageProps) {
  const {language, cms, t} = useAppContext();
  const isAr = language === 'ar';
  const chapter = cms.chapters.find((c) => c.id === 5) ?? cms.chapters[4];
  const isHidden = (blockId: string) => cms.hiddenBuiltInBlocks.includes(blockId);

  const [selectedWorkloadId, setSelectedWorkloadId] = useState<string>('training');
  const activeWorkload =
    WORKLOAD_ADVISOR.find((w) => w.id === selectedWorkloadId) ?? WORKLOAD_ADVISOR[1];

  return (
    <div>
      <ChapterHeader chapterNumber={5} onNavigate={onNavigate} />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-xl font-bold text-[#141416] dark:text-[#FFFFFF]">
              {t(chapter.introHeading)}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#141416] dark:text-[#F4F4F5]">
              {t(chapter.introBody)}
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              {isAr
                ? 'بدلًا من الاعتماد فقط على تصغير الترانزستور لخفض الطاقة، تغيّر هذه المعالجات المعمارية نفسها بحيث تتوافق مع العمليات المطلوبة، مما يرفع العمليات الحسابية لكل واط في الذكاء الاصطناعي.'
                : 'Instead of relying purely on shrinking transistor geometry, domain-specific accelerators match hardware silicon directly to tensor and vector math—boosting FLOPs per watt for AI while leaving general control flow to CPUs.'}
            </p>

            {/* Interactive Workload Matcher */}
            <div className="mt-7 border border-[#E4E4E7] bg-[#FFFFFF] p-5 dark:border-[#2D2D32] dark:bg-[#18181B]">
              <h3 className="text-sm font-bold text-[#141416] dark:text-[#FFFFFF]">
                {isAr
                  ? 'مُختبِر المعمارية الأنسب حسب نوع العمل'
                  : 'Interactive Architecture Matcher by Workload'}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {WORKLOAD_ADVISOR.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedWorkloadId(item.id)}
                    className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold border transition-colors ${
                      selectedWorkloadId === item.id
                        ? 'border-[#141416] bg-[#141416] text-[#FFFFFF] dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#111113]'
                        : 'border-[#E4E4E7] bg-[#FAFAFA] text-[#52525B] hover:text-[#141416] dark:border-[#2D2D32] dark:bg-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#FFFFFF]'
                    }`}
                  >
                    {isAr ? item.titleAr : item.titleEn}
                  </button>
                ))}
              </div>
              <div className="mt-4 border-t border-[#E4E4E7] pt-3 dark:border-[#2D2D32]">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#141416] dark:text-[#FFFFFF]">
                    {isAr ? 'الاختيار الأكفأ طاقيًا: ' : 'Optimal Processor: '}
                    <span className="font-mono underline underline-offset-4">{activeWorkload.winner}</span>
                  </span>
                  <span className="font-mono text-[#78716C] dark:text-[#A8A29E]" dir="ltr">
                    TDP: {activeWorkload.tdp}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {isAr ? activeWorkload.reasonAr : activeWorkload.reasonEn}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <DocumentaryFigure
              src={chapter.imageUrl}
              alt={t(chapter.imageCaption)}
              figureNumber={isAr ? 'شكل 5.1' : 'Fig. 5.1'}
              caption={
                isAr
                  ? 'وحدة تسريع متخصصة مزودة بصفائح تبريد نحاسية للسوائل ومشتت مؤكسد للتعامل مع الكثافة الحرارية العالية.'
                  : 'Liquid-cooled enterprise tensor/GPU accelerator module with copper cold plate channels and anodized heatsink fins.'
              }
              source={isAr ? 'توثيق بصري لعتاد المسرّعات المؤسسية' : 'Enterprise Accelerator Hardware'}
            />
            <DocumentaryFigure
              src="/images/gpu-tpu-accelerator.jpg"
              alt={isAr ? 'بطاقة مسرّع حاسوبي للخوادم' : 'Server PCIe compute accelerator card'}
              figureNumber={isAr ? 'شكل 5.2' : 'Fig. 5.2'}
              caption={
                isAr
                  ? 'تصميم بطاقة مسرّع للخوادم عبر منفذ PCIe مخصص للمعالجة المتوازية الكثيفة.'
                  : 'PCIe form-factor parallel compute accelerator engineered for dense server nodes.'
              }
              source={isAr ? 'أرشيف عتاد الخوادم' : 'Server Hardware Archive'}
            />
          </div>
        </div>

        {/* CPU vs GPU vs TPU Roles */}
        <section className="mt-12 grid grid-cols-1 gap-6 border-y border-[#E4E4E7] py-8 md:grid-cols-3 dark:border-[#2D2D32]">
          <div>
            <h3 className="font-display text-lg font-bold text-[#141416] dark:text-[#FFFFFF]">
              {isAr ? '1. المعالج المركزي (CPU)' : '1. Central Processing Unit (CPU)'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              {isAr
                ? 'يُصمم لزمن استجابة منخفض في المهام المتنوعة عبر أنوية قوية وذاكرة Cache ضخمة. يظل الخيار الأفضل لأنظمة التشغيل، قواعد البيانات، المنطق الشرطي المعقد، وإدارة المسرّعات.'
                : 'Engineered for low-latency serial execution and complex branching with deep caches. Remains indispensable for operating systems, databases, web backends, and orchestrating accelerators.'}
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold text-[#141416] dark:text-[#FFFFFF]">
              {isAr ? '2. معالج الرسوميات (GPU)' : '2. Graphics Processing Unit (GPU)'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              {isAr
                ? 'يخصص السيليكون لآلاف الأنوية الصغيرة المتوازية (SIMT) وأنوية Tensor لتنفيذ نفس العملية على آلاف العناصر معًا في تدريب الذكاء الاصطناعي والمحاكاة العلمية.'
                : 'Dedicates silicon area to thousands of parallel SIMT cores plus Tensor units, achieving far higher throughput per watt than CPUs across deep learning and scientific simulation.'}
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold text-[#78716C] dark:text-[#A8A29E]">
              {isAr ? '3. وحدة معالجة التنسورات (TPU)' : '3. Tensor Processing Unit (TPU)'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              {isAr
                ? 'دائرة مخصصة (ASIC) من Google تعتمد على المصفوفات الانقباضية (Systolic Arrays) لتقليل الرجوع المتكرر للذاكرة، ما يخفض الطاقة المهدرة في نقل البيانات أثناء تعلم الآلة.'
                : 'Custom Google ASIC built around systolic arrays that pass matrix data directly between arithmetic units, minimizing energy-costly memory round-trips during machine learning.'}
            </p>
          </div>
        </section>

        {/* Scientific Comparison Table */}
        <section className="mt-12">
          <h2 className="font-display text-xl font-bold text-[#141416] dark:text-[#FFFFFF]">
            {isAr
              ? 'جدول المقارنة العلمية بين CPU وGPU وTPU'
              : 'Scientific Comparison: CPU vs. GPU vs. TPU'}
          </h2>
          <div className="mt-4 overflow-x-auto border border-[#E4E4E7] bg-[#FFFFFF] dark:border-[#2D2D32] dark:bg-[#18181B]">
            <table className="w-full min-w-[720px] border-collapse text-start text-sm">
              <thead>
                <tr className="border-b border-[#E4E4E7] bg-[#F2F2F3] text-xs font-semibold text-[#141416] dark:border-[#2D2D32] dark:bg-[#222226] dark:text-[#FFFFFF]">
                  <th className="p-3.5 text-start w-48">{isAr ? 'معيار المقارنة' : 'Criterion'}</th>
                  <th className="p-3.5 text-start">CPU</th>
                  <th className="p-3.5 text-start">GPU</th>
                  <th className="p-3.5 text-start">TPU</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E4E7] dark:divide-[#2D2D32]">
                {ACCELERATOR_COMPARISON.map((row) => (
                  <tr key={row.criterion.en} className="align-top">
                    <td className="p-3.5 font-semibold text-[#141416] dark:text-[#FFFFFF]">
                      {t(row.criterion)}
                    </td>
                    <td className="p-3.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      {t(row.cpu)}
                    </td>
                    <td className="p-3.5 text-xs leading-relaxed text-[#141416] dark:text-[#F4F4F5]">
                      {t(row.gpu)}
                    </td>
                    <td className="p-3.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      {t(row.tpu)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Limitations */}
        <section className="mt-12 border border-[#E4E4E7] bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#2D2D32] dark:bg-[#18181B]">
          <h2 className="font-display text-xl font-bold text-[#141416] dark:text-[#FFFFFF]">
            {isAr
              ? 'حدود GPU وTPU: متى تكون أكثر كفاءة ومتى لا تناسب الاستخدام؟'
              : 'Limits of GPUs & TPUs: Why Accelerators Are Not Universal Replacements'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#141416] dark:text-[#F4F4F5]">
            {isAr
              ? 'تظهر كفاءة GPU وTPU العالية فقط في المهام القابلة للتوازي الكثيف وضرب المصفوفات؛ أما في الأحمال التسلسلية والتطبيقات العامة فتبقى للـ CPU الأفضلية:'
              : 'Accelerators deliver superior energy efficiency only on massively parallel or matrix-structured workloads. General-purpose serial tasks face clear engineering constraints:'}
          </p>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3 text-sm">
            <div className="border border-[#E4E4E7] bg-[#FAFAFA] p-4 dark:border-[#2D2D32] dark:bg-[#111113]">
              <h3 className="font-bold text-[#141416] dark:text-[#FFFFFF]">
                {isAr ? 'التكلفة والعائد الاقتصادي' : 'Hardware Cost & ROI'}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {isAr
                  ? 'أسعار المسرّعات المؤسسية مرتفعة جدًا ولا تكون مجدية في خوادم الويب أو قواعد البيانات التقليدية.'
                  : 'Enterprise AI accelerators carry steep acquisition costs unjustified for standard web or transactional database servers.'}
              </p>
            </div>
            <div className="border border-[#E4E4E7] bg-[#FAFAFA] p-4 dark:border-[#2D2D32] dark:bg-[#111113]">
              <h3 className="font-bold text-[#141416] dark:text-[#FFFFFF]">
                {isAr ? 'المرونة والتوافق البرمجي' : 'Flexibility & Software Lock-In'}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {isAr
                  ? 'الشيفرات المليئة بالتفرعات تهدر أنوية GPU، بينما يرتبط TPU بأطر معينة (JAX/XLA/TensorFlow).'
                  : 'Branch-heavy logic stalls parallel GPU cores, while TPUs require XLA-compatible ML frameworks inside Google Cloud.'}
              </p>
            </div>
            <div className="border border-[#E4E4E7] bg-[#FAFAFA] p-4 dark:border-[#2D2D32] dark:bg-[#111113]">
              <h3 className="font-bold text-[#141416] dark:text-[#FFFFFF]">
                {isAr ? 'الطاقة والتبريد العالي للوحدة' : 'High Per-Unit Power & Cooling'}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {isAr
                  ? 'استهلاك الشريحة الواحدة مرتفع جدًا (حتى 700 W في H100 SXM و450 W في TPU v5p)، ما يتطلب تبريدًا سائلًا.'
                  : 'Single-chip thermal power reaches 700 W (H100 SXM) and 450 W (TPU v5p), demanding liquid cooling and heavy power delivery.'}
              </p>
            </div>
          </div>
        </section>

        {/* Final Synthesis */}
        {!isHidden('ch5-synthesis') && (
          <section className="mt-12 border-y-2 border-[#141416] bg-[#F2F2F3] p-6 sm:p-9 dark:border-[#F4F4F5] dark:bg-[#18181B]">
            <p className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
              {isAr ? 'التقرير البحثي الموجز والخلاصة النهائية' : 'Brief Research Report & Final Synthesis'}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#141416] dark:text-[#FFFFFF]">
              {isAr ? 'الإجابة العلمية عن السؤال البحثي الرئيسي' : 'Answering the Primary Research Question'}
            </h2>
            <p className="mt-3 text-sm font-semibold text-[#141416] dark:text-[#F4F4F5]">
              «{t(cms.mainQuestion)}»
            </p>

            <div className="mt-4 space-y-3 text-base leading-relaxed text-[#141416] dark:text-[#F4F4F5]">
              <p>
                {isAr
                  ? 'تُظهر الأدلة التاريخية والقياسات المعيارية أن استمرار تصغير حجم الترانزستورات أسهم تاريخيًا في خفض جذري للطاقة اللازمة للعملية الحسابية الواحدة؛ إذ حققت الخوادم الحديثة قفزة موثقة تجاوزت 4.38 أضعاف بين 2010 و2023 (من 3,034 إلى 13,296 ssj_ops/watt وفق SPECpower_ssj2008).'
                  : 'Historical trajectories and standardized benchmarks show that transistor miniaturization dramatically lowered energy per individual operation—modern servers gained 4.38× in efficiency per watt between 2010 and 2023 (from 3,034 to 13,296 ssj_ops/W under SPECpower_ssj2008).'}
              </p>
              <p>
                {isAr
                  ? 'ومع ذلك، فإن تصغير الترانزستورات لم يُخفض إجمالي استهلاك الكهرباء في الخوادم ومراكز البيانات؛ بسبب التحديات الفيزيائية (تيارات التسرب ونهاية تحجيم دينارد وارتفاع السحب الحراري للخادم من 232W إلى 689W) وبسبب التوسع المتسارع في الحوسبة السحابية والذكاء الاصطناعي بين 2010 و2025.'
                  : 'However, miniaturization did not reduce total server and data center electricity consumption. Physical limits (quantum leakage, stalled voltage scaling, and peak server draw rising from 232 W to 689 W) combined with rapid cloud and AI demand mean total energy continues climbing.'}
              </p>
              <p className="font-semibold text-[#141416] dark:text-[#FFFFFF]">
                {isAr
                  ? 'لذلك، باتت كفاءة الطاقة المستقبلية تعتمد على التكامل بين العقد النانومترية، والمعالجات المتخصصة (GPU/TPU) في المهام المناسبة لها، وتقنيات التبريد وإدارة الأحمال البرمجية.'
                  : 'Consequently, future energy efficiency depends on combining advanced semiconductor nodes with domain-specific accelerators (GPUs/TPUs), modern cooling systems, and intelligent workload scheduling.'}
              </p>
            </div>
          </section>
        )}

        <CustomSectionsBlock targetPage="chapter5" />
        <ChapterFooterNav chapterNumber={5} onNavigate={onNavigate} />
      </div>
    </div>
  );
}
