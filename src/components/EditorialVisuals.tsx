import React, {useEffect, useState} from 'react';
import {Cpu, Maximize2, X} from 'lucide-react';
import {useAppContext} from '../context/AppContext.tsx';
import type {CustomSection} from '../types/research.ts';
import {resolveAssetUrl} from '../utils/routing.ts';

interface DocumentaryFigureProps {
  src: string;
  alt: string;
  figureNumber: string;
  caption: string;
  source?: string;
  aspectClass?: string;
}

export function DocumentaryFigure({
  src,
  alt,
  figureNumber,
  caption,
  source,
  aspectClass = 'aspect-[4/3]',
}: DocumentaryFigureProps) {
  const [hasError, setHasError] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const {language} = useAppContext();
  const isAr = language === 'ar';
  const resolvedSrc = resolveAssetUrl(src);

  useEffect(() => {
    setHasError(false);
  }, [resolvedSrc]);

  useEffect(() => {
    if (!zoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [zoomed]);

  return (
    <>
      <figure className="my-0">
        <div
          className={`group relative overflow-hidden border border-[#E4E4E7] bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#222226] ${aspectClass}`}
        >
          {!hasError && resolvedSrc ? (
            <>
              <img
                src={resolvedSrc}
                alt={alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={() => setHasError(true)}
                onClick={() => setZoomed(true)}
                className="h-full w-full cursor-zoom-in object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <button
                type="button"
                onClick={() => setZoomed(true)}
                aria-label={isAr ? 'تكبير الصورة' : 'Inspect figure full size'}
                className="absolute bottom-2.5 end-2.5 inline-flex items-center gap-1 border border-[#E4E4E7]/80 bg-[#FFFFFF]/90 px-2.5 py-1.5 text-[11px] font-medium text-[#141416] opacity-90 shadow-xs backdrop-blur-xs transition-opacity hover:opacity-100 dark:border-[#2D2D32] dark:bg-[#18181B]/90 dark:text-[#F4F4F5]"
              >
                <Maximize2 className="h-3 w-3" />
                <span>{isAr ? 'تكبير' : 'Zoom'}</span>
              </button>
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-[#52525B] dark:text-[#A1A1AA]">
              <Cpu className="h-8 w-8 text-[#141416] dark:text-[#F4F4F5]" />
              <p className="text-sm font-medium text-[#141416] dark:text-[#F4F4F5]">{alt}</p>
            </div>
          )}
        </div>
        <figcaption className="mt-2.5 flex flex-col gap-1 border-b border-[#E4E4E7] pb-2.5 text-xs leading-relaxed text-[#52525B] dark:border-[#2D2D32] dark:text-[#A1A1AA]">
          <div>
            <span className="font-semibold text-[#141416] dark:text-[#FFFFFF]">{figureNumber} — </span>
            <span>{caption}</span>
          </div>
          {source && (
            <span className="text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
              {isAr ? 'المصدر: ' : 'Source: '}
              {source}
            </span>
          )}
        </figcaption>
      </figure>

      {zoomed && !hasError && resolvedSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setZoomed(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141416]/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl border border-[#2D2D32] bg-[#FFFFFF] p-3 sm:p-4 dark:bg-[#18181B]"
          >
            <div className="mb-2.5 flex items-center justify-between gap-4 border-b border-[#E4E4E7] pb-2 dark:border-[#2D2D32]">
              <span className="text-xs font-semibold text-[#141416] dark:text-[#FFFFFF] truncate">
                {figureNumber} — {caption}
              </span>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                aria-label={isAr ? 'إغلاق التكبير' : 'Close enlarged view'}
                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center border border-[#E4E4E7] bg-[#FAFAFA] text-[#141416] hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#222226] dark:text-[#F4F4F5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex max-h-[76vh] items-center justify-center overflow-hidden bg-[#111113]">
              <img
                src={resolvedSrc}
                alt={alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

interface ChartContainerProps {
  title: string;
  subtitle?: string;
  yAxisUnit: string;
  source: string;
  caption: string;
  children: React.ReactNode;
}

export function ChartContainer({
  title,
  subtitle,
  yAxisUnit,
  source,
  caption,
  children,
}: ChartContainerProps) {
  const {language} = useAppContext();
  const isAr = language === 'ar';

  return (
    <section className="border border-[#E4E4E7] bg-[#FFFFFF] p-4 sm:p-7 dark:border-[#2D2D32] dark:bg-[#18181B]">
      <div className="mb-5 flex flex-col justify-between gap-2 border-b border-[#E4E4E7] pb-4 sm:flex-row sm:items-end dark:border-[#2D2D32]">
        <div>
          <h3 className="text-base sm:text-xl font-bold text-[#141416] dark:text-[#FFFFFF]">{title}</h3>
          {subtitle && (
            <p className="mt-1 text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA]">{subtitle}</p>
          )}
        </div>
        <div className="text-xs font-medium text-[#52525B] dark:text-[#A1A1AA] tabular-nums shrink-0">
          {isAr ? 'وحدة القياس: ' : 'Unit: '}
          <span className="text-[#141416] dark:text-[#FFFFFF]">{yAxisUnit}</span>
        </div>
      </div>

      <div className="w-full" dir="ltr">
        {children}
      </div>

      <div className="mt-4 flex flex-col gap-1.5 border-t border-[#E4E4E7] pt-3.5 text-xs leading-relaxed text-[#52525B] dark:border-[#2D2D32] dark:text-[#A1A1AA]">
        <p className="text-[#141416] dark:text-[#F4F4F5]">
          <span className="font-semibold text-[#141416] dark:text-[#FFFFFF]">
            {isAr ? 'قراءة تحليلية: ' : 'Analytical Takeaway: '}
          </span>
          {caption}
        </p>
        <p>
          <span className="font-semibold">{isAr ? 'مصدر البيانات: ' : 'Data Source: '}</span>
          {source}
        </p>
      </div>
    </section>
  );
}

export function ServerCrossSectionDiagram() {
  const {language, theme} = useAppContext();
  const isAr = language === 'ar';
  const isDark = theme === 'dark';

  const cardBg = isDark ? '#111113' : '#FFFFFF';
  const subFill = isDark ? '#222226' : '#F2F2F3';
  const borderCol = isDark ? '#E4E4E7' : '#141416';
  const subtleStroke = isDark ? '#3F3F46' : '#D4D4D8';
  const stoneAccent = isDark ? '#A8A29E' : '#78716C';
  const textPrimary = isDark ? '#F4F4F5' : '#141416';
  const textMuted = isDark ? '#A1A1AA' : '#52525B';

  return (
    <figure className="border border-[#E4E4E7] bg-[#FFFFFF] p-4 sm:p-7 dark:border-[#2D2D32] dark:bg-[#18181B]">
      <div className="mb-4 flex flex-col justify-between gap-2 border-b border-[#E4E4E7] pb-3 sm:flex-row sm:items-center dark:border-[#2D2D32]">
        <h3 className="text-base sm:text-lg font-bold text-[#141416] dark:text-[#FFFFFF]">
          {isAr
            ? 'مخطط معماري داخلي: تطور تنظيم الحيز الحراري والحوسبة في خوادم 2U'
            : 'Internal 2U Rack Architecture: Thermal & Compute Density Evolution'}
        </h3>
        <span className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
          {isAr ? 'مقارنة هندسية (2010 مقابل 2023)' : 'Engineering Comparison (2010 vs. 2023)'}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* 2010 Server */}
        <div className="border border-[#E4E4E7] bg-[#FAFAFA] p-4 dark:border-[#2D2D32] dark:bg-[#111113]">
          <div className="mb-3 flex items-baseline justify-between gap-2">
            <span className="text-sm font-bold text-[#141416] dark:text-[#FFFFFF]">
              {isAr ? 'خادم 2010 (Dell PowerEdge R710)' : '2010 Server (Dell PowerEdge R710)'}
            </span>
            <span className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA] tabular-nums shrink-0">
              232 W @ 100%
            </span>
          </div>
          <svg viewBox="0 0 420 210" className="w-full h-auto" role="img" aria-label="2010 2U Server Layout">
            <rect x="8" y="8" width="404" height="194" rx="4" fill={cardBg} stroke={borderCol} strokeWidth="1.5" />
            <rect x="18" y="20" width="76" height="170" fill={subFill} stroke={subtleStroke} />
            <text x="56" y="102" textAnchor="middle" fontSize="11" fill={textPrimary} fontWeight="600">
              {isAr ? 'أقراص HDD' : 'HDD Bays'}
            </text>
            <text x="56" y="118" textAnchor="middle" fontSize="10" fill={textMuted}>
              SAS / SATA
            </text>
            <rect x="104" y="20" width="24" height="170" fill={stoneAccent} fillOpacity="0.16" stroke={stoneAccent} />
            <text x="116" y="108" textAnchor="middle" fontSize="9" fill={textPrimary} transform="rotate(-90 116 108)">
              {isAr ? 'مراوح قياسية' : 'Standard Fans'}
            </text>
            <rect x="148" y="34" width="64" height="54" fill={subFill} stroke={borderCol} strokeWidth="1.25" />
            <text x="180" y="59" textAnchor="middle" fontSize="10" fill={textPrimary} fontWeight="600">
              Xeon X5670
            </text>
            <text x="180" y="74" textAnchor="middle" fontSize="9" fill={textMuted}>
              6 Cores
            </text>
            <rect x="148" y="122" width="64" height="54" fill={subFill} stroke={borderCol} strokeWidth="1.25" />
            <text x="180" y="147" textAnchor="middle" fontSize="10" fill={textPrimary} fontWeight="600">
              Xeon X5670
            </text>
            <text x="180" y="162" textAnchor="middle" fontSize="9" fill={textMuted}>
              6 Cores
            </text>
            <rect x="224" y="34" width="60" height="54" fill={subFill} stroke={stoneAccent} />
            <text x="254" y="59" textAnchor="middle" fontSize="10" fill={textPrimary}>
              DDR3 RAM
            </text>
            <text x="254" y="74" textAnchor="middle" fontSize="9" fill={textMuted}>
              12 GB
            </text>
            <rect x="224" y="122" width="60" height="54" fill={subFill} stroke={stoneAccent} />
            <text x="254" y="147" textAnchor="middle" fontSize="10" fill={textPrimary}>
              DDR3 RAM
            </text>
            <text x="254" y="162" textAnchor="middle" fontSize="9" fill={textMuted}>
              ECC
            </text>
            <rect x="298" y="22" width="102" height="72" fill={subFill} stroke={subtleStroke} />
            <text x="349" y="56" textAnchor="middle" fontSize="10" fill={textPrimary}>
              PCIe Gen2
            </text>
            <text x="349" y="71" textAnchor="middle" fontSize="9" fill={textMuted}>
              {isAr ? 'توسعة محدودة' : 'Limited I/O'}
            </text>
            <rect x="298" y="106" width="102" height="82" fill={subFill} stroke={borderCol} />
            <text x="349" y="145" textAnchor="middle" fontSize="10" fill={textPrimary} fontWeight="600">
              {isAr ? 'مزود طاقة مزدوج' : 'Dual PSU'}
            </text>
            <text x="349" y="162" textAnchor="middle" fontSize="9" fill={textMuted}>
              570 W – 870 W
            </text>
          </svg>
        </div>

        {/* 2023 Modern Server */}
        <div className="border border-[#E4E4E7] bg-[#FAFAFA] p-4 dark:border-[#2D2D32] dark:bg-[#111113]">
          <div className="mb-3 flex items-baseline justify-between gap-2">
            <span className="text-sm font-bold text-[#141416] dark:text-[#FFFFFF]">
              {isAr ? 'خادم حديث (HPE ProLiant DL380 Gen11)' : '2023 Server (HPE DL380 Gen11)'}
            </span>
            <span className="font-mono text-xs text-[#141416] dark:text-[#FFFFFF] font-semibold tabular-nums shrink-0">
              689 W @ 100%
            </span>
          </div>
          <svg viewBox="0 0 420 210" className="w-full h-auto" role="img" aria-label="2023 2U Server Layout">
            <rect x="8" y="8" width="404" height="194" rx="4" fill={cardBg} stroke={borderCol} strokeWidth="1.5" />
            <rect x="18" y="20" width="76" height="170" fill={subFill} stroke={stoneAccent} />
            <text x="56" y="100" textAnchor="middle" fontSize="11" fill={textPrimary} fontWeight="600">
              {isAr ? 'وحدات NVMe' : 'NVMe Bays'}
            </text>
            <text x="56" y="116" textAnchor="middle" fontSize="9.5" fill={textMuted}>
              PCIe Gen5 SSD
            </text>
            <rect x="102" y="20" width="28" height="170" fill={stoneAccent} fillOpacity="0.18" stroke={borderCol} />
            <text x="116" y="105" textAnchor="middle" fontSize="9" fill={textPrimary} transform="rotate(-90 116 105)">
              {isAr ? 'مراوح ضغط عالٍ + أنفاق هواء' : 'High-Static Fans + Baffles'}
            </text>
            <rect x="142" y="28" width="72" height="64" fill={subFill} stroke={borderCol} strokeWidth="1.5" />
            <text x="178" y="54" textAnchor="middle" fontSize="10" fill={textPrimary} fontWeight="700">
              Xeon 8480+
            </text>
            <text x="178" y="70" textAnchor="middle" fontSize="9" fill={textMuted}>
              56 Cores · Chiplets
            </text>
            <rect x="142" y="118" width="72" height="64" fill={subFill} stroke={borderCol} strokeWidth="1.5" />
            <text x="178" y="144" textAnchor="middle" fontSize="10" fill={textPrimary} fontWeight="700">
              Xeon 8480+
            </text>
            <text x="178" y="160" textAnchor="middle" fontSize="9" fill={textMuted}>
              56 Cores · Chiplets
            </text>
            <rect x="224" y="28" width="64" height="64" fill={stoneAccent} fillOpacity="0.14" stroke={stoneAccent} />
            <text x="256" y="56" textAnchor="middle" fontSize="10" fill={textPrimary} fontWeight="600">
              16× DDR5
            </text>
            <text x="256" y="72" textAnchor="middle" fontSize="9" fill={textMuted}>
              8-Channel
            </text>
            <rect x="224" y="118" width="64" height="64" fill={stoneAccent} fillOpacity="0.14" stroke={stoneAccent} />
            <text x="256" y="146" textAnchor="middle" fontSize="10" fill={textPrimary} fontWeight="600">
              256 GB ECC
            </text>
            <text x="256" y="162" textAnchor="middle" fontSize="9" fill={textMuted}>
              PMIC On-DIMM
            </text>
            <rect x="298" y="22" width="102" height="72" fill={subFill} stroke={stoneAccent} />
            <text x="349" y="54" textAnchor="middle" fontSize="10" fill={textPrimary} fontWeight="600">
              PCIe Gen5
            </text>
            <text x="349" y="70" textAnchor="middle" fontSize="9" fill={textMuted}>
              {isAr ? 'دعم مسرّعات GPU' : 'Accelerator Ready'}
            </text>
            <rect x="298" y="106" width="102" height="82" fill={subFill} stroke={borderCol} />
            <text x="349" y="142" textAnchor="middle" fontSize="10" fill={textPrimary} fontWeight="600">
              Titanium PSU
            </text>
            <text x="349" y="159" textAnchor="middle" fontSize="9" fill={textMuted}>
              {isAr ? 'كفاءة > 94%' : '>94% Efficiency'}
            </text>
          </svg>
        </div>
      </div>

      <figcaption className="mt-4 border-t border-[#E4E4E7] pt-3 text-xs leading-relaxed text-[#52525B] dark:border-[#2D2D32] dark:text-[#A1A1AA]">
        <span className="font-semibold text-[#141416] dark:text-[#FFFFFF]">
          {isAr ? 'قراءة معمارية: ' : 'Architectural Note: '}
        </span>
        {isAr
          ? 'يُظهر التخطيط كيف تضاعفت كثافة الأنوية من 12 نواة إلى 112 نواة داخل نفس الهيكل القياسي (2U)، وهو ما استلزم الانتقال إلى ذواكر DDR5 ومراوح ضغط عالٍ وأنفاق هواء لتبديد حمل حراري يقارب 689 واط بدل 232 واط.'
          : 'Core density multiplied from 12 to 112 cores inside the exact same 2U rack enclosure, necessitating DDR5 memory with on-DIMM PMICs, high-static-pressure fans, and engineered air baffles to cool 689 W instead of 232 W.'}
      </figcaption>
    </figure>
  );
}

export function CustomSectionsBlock({targetPage}: {targetPage: CustomSection['targetPage']}) {
  const {cms, t} = useAppContext();
  const matching = cms.customSections.filter((s) => s.targetPage === targetPage);
  if (matching.length === 0) return null;

  return (
    <div className="mt-10 space-y-6">
      {matching.map((sec) => (
        <section
          key={sec.id}
          className="border border-[#E4E4E7] bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#2D2D32] dark:bg-[#18181B]"
        >
          <h3 className="font-display text-xl font-bold text-[#141416] dark:text-[#FFFFFF]">
            {t(sec.title)}
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className={sec.imageUrl ? 'lg:col-span-7' : 'lg:col-span-12'}>
              <p className="whitespace-pre-line text-base leading-relaxed text-[#141416] dark:text-[#F4F4F5]">
                {t(sec.body)}
              </p>
            </div>
            {sec.imageUrl && (
              <div className="lg:col-span-5">
                <DocumentaryFigure
                  src={sec.imageUrl}
                  alt={t(sec.title)}
                  figureNumber="Fig."
                  caption={sec.imageCaption ? t(sec.imageCaption) : t(sec.title)}
                />
              </div>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
