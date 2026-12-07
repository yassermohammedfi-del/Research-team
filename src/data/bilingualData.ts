import type {
  AcceleratorComparisonRow,
  IeaEnergyPoint,
  ProcessorMilestone,
  SiteCmsConfig,
  ServerSpecRow,
  TimelineEra,
} from '../types/research.ts';

export const BUILTIN_IMAGE_CATALOG = [
  {
    label: 'Enterprise Server Rack Aisle (Hero)',
    url: '/images/hero-server-rack.jpg',
  },
  {
    label: '1940s ENIAC Vacuum Tubes Rack',
    url: '/images/era-vacuum-tubes.jpg',
  },
  {
    label: 'Discrete Transistors & Ceramic IC',
    url: '/images/era-transistor-ic.jpg',
  },
  {
    label: 'Silicon Wafer & Vintage IC Chip',
    url: '/images/silicon-wafer.jpg',
  },
  {
    label: 'Modern Multi-Die Chiplet Package',
    url: '/images/era-modern-chiplet.jpg',
  },
  {
    label: 'Copper Heat-Pipe & Bare Processor Die',
    url: '/images/physics-heatsink.jpg',
  },
  {
    label: 'Quantum Tunneling & Oxide Leakage Diagram',
    url: '/images/quantum-leakage-diagram.jpg',
  },
  {
    label: 'Data Center Cooling Corridor',
    url: '/images/datacenter-corridor.jpg',
  },
  {
    label: 'Cloud Fiber Rack & Smartphone Demand',
    url: '/images/chapter3-cloud-devices.jpg',
  },
  {
    label: 'AI Data Center Compute Clusters',
    url: '/images/datacenter-ai-clusters.jpg',
  },
  {
    label: 'Open 2U Enterprise Server Chassis',
    url: '/images/chapter4-server-chassis.jpg',
  },
  {
    label: 'Liquid-Cooled Tensor Accelerator Module',
    url: '/images/chapter5-tpu-accelerator.jpg',
  },
  {
    label: 'AI Compute Accelerator Card',
    url: '/images/gpu-tpu-accelerator.jpg',
  },
  {
    label: 'Academic Monograph Hardware Archive',
    url: '/images/academic-research-cover.jpg',
  },
] as const;

export const DEFAULT_CMS_CONFIG: SiteCmsConfig = {
  brandName: 'COMPUTING & BEYOND',
  officialTitle: {
    en: "Moore's Law & Server Energy: Between Processor Efficiency and Rising Compute Demand",
    ar: 'قانون مور وطاقة الخوادم: بين كفاءة المعالجات والطلب المتزايد على الحوسبة',
  },
  mainQuestion: {
    en: "What is the impact of continued processor miniaturization (following Moore's Law) on reducing electrical energy consumption in server hardware?",
    ar: 'ما أثر استمرار تصغير حجم معالجات الحواسيب (تطبيقًا لقانون مور) على خفض استهلاك الطاقة الكهربائية في أجهزة الخوادم (Servers)؟',
  },
  courseContext: {
    en: 'Research Project 1 · Programming & Artificial Intelligence · Grade 11 (2026–2027)',
    ar: 'المشروع الأول · مادة البرمجة والذكاء الاصطناعي · الصف الثاني بكالوريا 2026–2027',
  },
  ministryContext: {
    en: 'Aligned with the Egyptian Ministry of Education Curriculum',
    ar: 'وفق متطلبات وزارة التربية والتعليم المصرية',
  },
  heroIntro: {
    en: "This study investigates the tension between decades of transistor miniaturization—historically described by Moore's Law—and real-world electricity demand in enterprise servers and data centers, where quantum leakage and thermal limits now intersect with surging cloud and AI workloads.",
    ar: 'تستقصي هذه الدراسة العلاقة المعقدة بين التقدم الهندسي في تصغير الترانزستورات — وفق ما عُرف تاريخيًا بقانون مور — وبين الواقع الفعلي لاستهلاك الطاقة الكهربائية في الخوادم ومراكز البيانات الحديثة، حيث تتقاطع حدود الفيزياء الحرارية والكمية مع التسارع غير المسبوق في الطلب على الحوسبة السحابية والذكاء الاصطناعي.',
  },
  heroImageUrl: '/images/hero-server-rack.jpg',
  heroImageCaption: {
    en: 'Enterprise server rack aisle housing high-density dual-socket compute nodes and structured power distribution.',
    ar: 'ممرات خوادم مؤسسية حديثة تضم وحدات معالجة عالية الكثافة وأنظمة توزيع طاقة وتبريد منظمة.',
  },
  objectiveTitle: {
    en: 'Study Objective',
    ar: 'الهدف العلمي للدراسة',
  },
  objectiveBody: {
    en: 'Disentangle energy efficiency per individual computation from total facility electricity consumption, demonstrating why shrinking transistors alone no longer guarantees lower overall server power demand.',
    ar: 'تفكيك الفرضية الشائعة التي تفترض أن تصغير الترانزستور يؤدي تلقائيًا إلى خفض إجمالي كهرباء مراكز البيانات، عبر التمييز الدقيق بين الكفاءة لكل عملية حسابية والطلب الكلي على الكهرباء.',
  },
  methodologyTitle: {
    en: 'Research Methodology',
    ar: 'المنهجية والأدوات',
  },
  methodologyBody: {
    en: 'Combines historical hardware tracing (1940s–2026), Koomey & Dennard scaling physics, IEA energy datasets, standardized SPECpower_ssj2008 server benchmarks, and an empirical student/user survey.',
    ar: 'يعتمد البحث على التتبع التاريخي للمعالجات منذ الأربعينيات، ومراجعة الأدبيات الفيزيائية (قانون كومي وتحجيم دينارد)، وتحليل تقارير الوكالة الدولية للطاقة (IEA)، ومقارنة قياس SPECpower_ssj2008، إضافة إلى استطلاع ميداني حقيقي.',
  },
  hiddenBuiltInBlocks: [],
  students: [
    {
      id: 'stu-abdallah',
      name: {
        en: 'Abdallah Rasem El-Hadidy El-Morsy',
        ar: 'عبدالله راسم الحديدي المرسي',
      },
      role: {
        en: 'Evolution of Computers & Processors Lead (Chapter 1)',
        ar: 'تطور الحواسيب والمعالجات منذ الأربعينيات حتى اليوم (الفصل الأول)',
      },
      assignedChapterId: 1,
    },
    {
      id: 'stu-eyad',
      name: {
        en: 'Eyad Shady Ahmed Abdel-Dayem',
        ar: 'إياد شادي أحمد عبد الدايم',
      },
      role: {
        en: 'Physical Challenges Threatening Moore’s Law Lead (Chapter 2)',
        ar: 'التحديات الفيزيائية التي تهدد استمرار قانون مور (الفصل الثاني)',
      },
      assignedChapterId: 2,
    },
    {
      id: 'stu-ziad',
      name: {
        en: 'Ziad Amr Mounir Ahmed',
        ar: 'زياد عمرو منير أحمد',
      },
      role: {
        en: 'Digital Services Growth & Field Survey Lead (Chapter 3)',
        ar: 'نمو الخدمات الرقمية واستهلاك الطاقة والاستطلاع (الفصل الثالث)',
      },
      assignedChapterId: 3,
    },
    {
      id: 'stu-yasser',
      name: {
        en: 'Yasser Mohamed Gomaa Mahmoud',
        ar: 'ياسر محمد جمعه محمود',
      },
      role: {
        en: '2010 vs. Modern Server Benchmarking Lead (Chapter 4)',
        ar: 'مقارنة خوادم 2010 بالخوادم الحديثة (الفصل الرابع)',
      },
      assignedChapterId: 4,
    },
    {
      id: 'stu-mostafa',
      name: {
        en: 'Mostafa Osama Nabil Farid El-Dakroury',
        ar: 'مصطفى أسامة نبيل فريد الدكروري',
      },
      role: {
        en: 'Specialized Accelerators GPU & TPU Lead (Chapter 5)',
        ar: 'المعالجات المتخصصة GPU وTPU والتقرير الموجز (الفصل الخامس)',
      },
      assignedChapterId: 5,
    },
  ],
  chapters: [
    {
      id: 1,
      route: '/chapter/1',
      shortLabel: {
        en: 'Processor Evolution',
        ar: 'تطور الحواسيب',
      },
      title: {
        en: 'Chapter 1: Evolution of Computers & Processors (1940s to Present)',
        ar: 'الفصل الأول: تطور الحواسيب والمعالجات منذ الأربعينيات حتى اليوم',
      },
      officialQuestion: {
        en: 'How did computing hardware evolve from vacuum tubes to integrated circuits and modern processors, and how did energy efficiency per operation change?',
        ar: 'كيف تطورت مكونات المعالجة من الصمامات المفرغة إلى الدوائر المتكاملة والمعالجات الحديثة، وما أثر ذلك على كفاءة الطاقة لكل عملية؟',
      },
      summary: {
        en: 'Interactive chronological scrubber across five hardware eras, verified component scales, real processor milestones, and Koomey’s Law energy-per-computation analysis.',
        ar: 'تتبع المراحل الخمس لهندسة الحوسبة عبر مؤشر زمني تفاعلي، مقارنة أبعاد المكونات والقدرة الحسابية، وتحليل قانون كومي لكفاءة الطاقة لكل كيلوواط ساعة.',
      },
      readingFocus: {
        en: 'Interactive Chronology · Documented Milestones · Koomey’s Law',
        ar: 'مؤشر زمني تفاعلي · أمثلة موثقة · قانون كومي',
      },
      introHeading: {
        en: 'From Glass Vacuum Tubes to Billion-Transistor Chiplets',
        ar: 'مقدمة الفصل: من الصمام الزجاجي إلى المليارات النانومترية',
      },
      introBody: {
        en: 'Energy efficiency in computing did not begin with modern microprocessors; it emerged through successive physical shifts in how logical bits (0/1) are switched. In a landmark 2011 IEEE Annals study, Jonathan Koomey and colleagues documented that computations per kilowatt-hour doubled roughly every 1.5–1.6 years from the 1940s until ~2000 before slowing as voltage scaling hit physical floors.',
        ar: 'لم تبدأ رحلة كفاءة الطاقة في الحوسبة مع المعالجات الدقيقة الحديثة، بل انطلقت منذ منتصف القرن العشرين عبر تحولات فيزيائية وهندسية متتابعة في طريقة تمثيل البت المنطقي (0 / 1). وفي دراسة مرجعية نُشرت في دورية IEEE Annals عام 2011، وثّق الباحث جوناثان كومي أن الكفاءة الكهربائية للحوسبة تضاعفت تاريخيًا كل نحو 1.5 إلى 1.6 سنة منذ الأربعينيات حتى مطلع الألفية الجديدة قبل أن تتباطأ لاحقًا.',
      },
      imageUrl: '/images/silicon-wafer.jpg',
      imageCaption: {
        en: 'Etched modern silicon semiconductor wafer beside a classic ceramic dual-inline IC package.',
        ar: 'مقارنة بصرية بين شريحة سيليكون حديثة متعددة الدوائر ومعالج خزفي كلاسيكي يوضح الفارق في كثافة التكامل.',
      },
      assignedStudentId: 'stu-abdallah',
    },
    {
      id: 2,
      route: '/chapter/2',
      shortLabel: {
        en: "Physical Limits & Moore's Law",
        ar: 'قانون مور والتحديات',
      },
      title: {
        en: "Chapter 2: Physical Challenges Threatening Moore's Law",
        ar: 'الفصل الثاني: قانون مور والتحديات الفيزيائية',
      },
      officialQuestion: {
        en: 'Why is transistor miniaturization alone no longer enough to lower server energy consumption at historical rates, and what are the quantum and thermal limits?',
        ar: 'لماذا لم يعد تصغير الترانزستور كافيًا وحده لخفض استهلاك الطاقة بنفس الوتيرة، وما حدود الفيزياء الحرارية والكمية؟',
      },
      summary: {
        en: "Detailed examination of leakage currents, thermal dissipation, atomic scaling boundaries, the end of Dennard scaling, and theoretical vs. actual Moore's Law trends.",
        ar: 'شرح تيارات التسرب، تبديد الحرارة، ونهاية تحجيم دينارد، مع مقارنة التوقع النظري لقانون مور بالبيانات الفعلية لعدد الترانزستورات.',
      },
      readingFocus: {
        en: 'Leakage Currents · Thermal Density · Actual Moore Curve',
        ar: 'تسرب التيار · الكثافة الحرارية · منحنى مور الفعلي',
      },
      introHeading: {
        en: "What Moore's Law Actually Is: An Empirical Trend, Not a Law of Physics",
        ar: 'أولًا: ما هو قانون مور حقًا؟ (اتجاه تاريخي لا قانون فيزيائي)',
      },
      introBody: {
        en: "In 1965, Gordon Moore observed that the number of components integrated economically onto a silicon die doubled roughly annually (revised to every two years in 1975). Unlike thermodynamic laws, Moore's Law is a historical industrial cadence—not a physical guarantee that scaling can continue indefinitely without severe thermal and quantum penalties.",
        ar: 'في عام 1965، لاحظ المهندس غوردون مور أن عدد المكونات التي يمكن نقشها اقتصاديًا على شريحة سيليكون يتضاعف تقريبًا كل عام، ثم عدّل تقديره عام 1975 ليصبح كل نحو عامين. من الضروري علميًا التمييز بين هذا الاتجاه الصناعي وبين قوانين الفيزياء الثابتة؛ فقانون مور ليس قانونًا طبيعيًا يضمن التضاعف إلى الأبد.',
      },
      imageUrl: '/images/physics-heatsink.jpg',
      imageCaption: {
        en: 'Copper heat-pipe server heatsink next to an exposed processor die illustrating thermal density challenges.',
        ar: 'مشتت حراري نحاسي وألمنيومي عالي الكثافة بجوار رقاقة معالج؛ يجسد الحاجة المتصاعدة لتبديد الحرارة الناتجة عن ارتفاع كثافة الترانزستورات.',
      },
      assignedStudentId: 'stu-eyad',
    },
    {
      id: 3,
      route: '/chapter/3',
      shortLabel: {
        en: 'Digital Growth & Survey',
        ar: 'الخدمات الرقمية والاستطلاع',
      },
      title: {
        en: 'Chapter 3: Growth of Digital Services, Energy Demand & Field Survey',
        ar: 'الفصل الثالث: الخدمات الرقمية واستهلاك الطاقة والاستطلاع',
      },
      officialQuestion: {
        en: 'How has the expansion of cloud computing, AI, and smartphones (2010–2025) reshaped data center electricity consumption, and what do user survey metrics reveal?',
        ar: 'كيف يؤثر التوسع في الحوسبة السحابية والذكاء الاصطناعي والهواتف الذكية (2010–2025) على الطلب الكهربائي لمراكز البيانات، وماذا تكشف نتائج الاستطلاع الميداني؟',
      },
      summary: {
        en: 'Analysis of 2010–2025 digital compute drivers backed by International Energy Agency (IEA) data, paired with a live empirical user survey.',
        ar: 'دراسة محركات الطلب الرقمي العالمية مدعومة ببيانات الوكالة الدولية للطاقة (IEA)، مع استطلاع ميداني إلكتروني حقيقي ونتائج فورية.',
      },
      readingFocus: {
        en: '2010–2025 Demand · IEA Benchmarks · Live Survey',
        ar: 'تحليل 2010–2025 · بيانات IEA · استطلاع حقيقي',
      },
      introHeading: {
        en: 'Three Demand Drivers Reshaping Global Data Center Power (2010–2025)',
        ar: 'نمو الخدمات الرقمية بين عامي 2010 و2025: المحركات الثلاثة للطلب الكهربائي',
      },
      introBody: {
        en: 'Although server efficiency improvements and virtualization helped keep global data center electricity near ~1% of world demand from 2010 to 2020, explosive growth in cloud services, mobile streaming, and generative AI between 2022 and 2025 has sharply accelerated overall facility electricity draw.',
        ar: 'رغم تحسّن كفاءة الخادم الواحد بين 2010 و2020، فإن القفزة المتسارعة في الحوسبة السحابية والبث عبر الهواتف الذكية والذكاء الاصطناعي التوليدي بين 2022 و2025 بدأت تدفع الطلب الكلي على الكهرباء في مراكز البيانات إلى مستويات متصاعدة.',
      },
      imageUrl: '/images/datacenter-corridor.jpg',
      imageCaption: {
        en: 'Enterprise data center aisle with perforated cooling floor tiles and structured overhead cabling.',
        ar: 'البنية التحتية لمراكز البيانات حيث تجتمع مئات الخوادم المتصلة لتلبية طلبات الحوسبة السحابية والذكاء الاصطناعي.',
      },
      assignedStudentId: 'stu-ziad',
    },
    {
      id: 4,
      route: '/chapter/4',
      shortLabel: {
        en: '2010 vs. Modern Servers',
        ar: 'مقارنة الخوادم',
      },
      title: {
        en: 'Chapter 4: Comparing 2010 Servers vs. Modern Enterprise Servers',
        ar: 'الفصل الرابع: مقارنة خوادم 2010 بالخوادم الحديثة',
      },
      officialQuestion: {
        en: 'What are the quantitative and architectural differences in performance, power draw, and performance-per-watt between a 2010 server and a modern server?',
        ar: 'ما الفارق الكمي والنوعي في الأداء واستهلاك الطاقة والكفاءة لكل واط بين خادم مؤسسي من عام 2010 وخادم حديث؟',
      },
      summary: {
        en: 'Verified SPECpower_ssj2008 comparison between Dell PowerEdge R710 (2010) and HPE ProLiant DL380 Gen11 (2023) across nine engineering dimensions.',
        ar: 'مقارنة موثقة وفق معيار SPECpower_ssj2008 بين Dell PowerEdge R710 (2010) وHPE ProLiant DL380 Gen11 (2023) عبر 9 أبعاد هندسية.',
      },
      readingFocus: {
        en: 'SPECpower_ssj2008 · 4.38× Efficiency Gain · 2U Architecture',
        ar: 'SPECpower_ssj2008 · كفاءة 4.38× · معمارية الخادم',
      },
      introHeading: {
        en: 'Controlled Comparison Under SPECpower_ssj2008',
        ar: 'منهجية الاختيار والمقارنة وفق معيار SPECpower_ssj2008',
      },
      introBody: {
        en: 'This chapter evaluates two standard 2U dual-socket enterprise servers tested under the same SPECpower_ssj2008 benchmark: the Dell PowerEdge R710 (August 2010) and the HPE ProLiant DL380 Gen11 (February 2023).',
        ar: 'اعتمد البحث خادمين حقيقيين من فئة 2U ثنائيي المقبس خضعا لنفس الاختبار المعياري SPECpower_ssj2008: خادم Dell PowerEdge R710 (أغسطس 2010) وخادم HPE ProLiant DL380 Gen11 (فبراير 2023).',
      },
      imageUrl: '/images/chapter4-server-chassis.jpg',
      imageCaption: {
        en: 'Dual-socket 2U enterprise rack servers deployed inside high-density server cabinets.',
        ar: 'خوادم مؤسسية من فئة 2U ثنائية المقبس مثبتة داخل خزائن مراكز البيانات.',
      },
      assignedStudentId: 'stu-yasser',
    },
    {
      id: 5,
      route: '/chapter/5',
      shortLabel: {
        en: 'Specialized Accelerators & Summary',
        ar: 'المعالجات المتخصصة والتقرير',
      },
      title: {
        en: 'Chapter 5: Specialized Processors (GPU & TPU) & Research Summary',
        ar: 'الفصل الخامس: المعالجات المتخصصة GPU وTPU والتقرير الموجز',
      },
      officialQuestion: {
        en: 'How do specialized accelerators improve server efficiency after Moore’s Law slowdown, what are their limitations, and what is our final answer to the main research question?',
        ar: 'كيف تساهم المعالجات المتخصصة في رفع كفاءة الطاقة بعد تباطؤ قانون مور، وما حدودها، وما الإجابة الشاملة عن السؤال البحثي؟',
      },
      summary: {
        en: 'Architectural comparison of CPU vs. GPU vs. TPU, explicit analysis of cost/flexibility/cooling limits, and final research conclusion.',
        ar: 'تحليل معماري مقارن بين CPU وGPU وTPU، بيان قيود التكلفة والتبريد والمرونة، وصياغة الخلاصة النهائية للبحث.',
      },
      readingFocus: {
        en: 'CPU vs. GPU vs. TPU · Engineering Limits · Final Summary',
        ar: 'مقارنة معمارية · قيود الاستخدام · التقرير الموجز',
      },
      introHeading: {
        en: 'Why Domain-Specific Accelerators Emerged Beyond General Miniaturization',
        ar: 'لماذا ظهرت المعالجات المتخصصة (Domain-Specific Accelerators)؟',
      },
      introBody: {
        en: 'As automatic voltage-scaling gains plateaued, hardware architects noticed that general-purpose CPUs spend substantial energy on branch prediction, control logic, and cache coherence. GPUs and TPUs reorganize silicon around massive parallelism and systolic matrix arithmetic to dramatically improve operations per watt in AI and scientific workloads—though never as a universal replacement for CPUs.',
        ar: 'مع تباطؤ المكاسب التلقائية من تصغير الترانزستور بعد نهاية تحجيم دينارد، اكتشف مهندسو الحوسبة أن جزءًا كبيرًا من طاقة المعالج المركزي (CPU) يُصرف على منطق التحكم وتوقع التفرعات البرمجية. وهنا برزت المعالجات المتخصصة مثل GPU وTPU لإعادة تنظيم السيليكون حول التوازي ومصفوفات الضرب والجمع، مع بقاء الـ CPU أساسيًا للمهام العامة.',
      },
      imageUrl: '/images/chapter5-tpu-accelerator.jpg',
      imageCaption: {
        en: 'Enterprise compute accelerator card featuring dense anodized heatsink fins and PCIe interconnect.',
        ar: 'وحدة تسريع حاسوبية مصممة للمعالجة المتوازية الكثيفة داخل الخوادم مع مشتت حراري معدني.',
      },
      assignedStudentId: 'stu-mostafa',
    },
  ],
  customSections: [],
  references: [
    {
      id: 'ref-intel-history',
      title: 'Intel History & Microprocessor Timeline (4004, 8086, Pentium)',
      publisher: 'Intel Corporation',
      year: '2024',
      url: 'https://www.intel.com/content/www/us/en/history/historic-timeline.html',
      category: 'Intel',
      supportsAxis: {en: 'Chapters 1 & 2', ar: 'المحور الأول والثاني'},
      annotation: {
        en: 'Official documentation of early microprocessor launch dates, transistor counts, and process nodes.',
        ar: 'توثيق تواريخ إطلاق المعالجات الدقيقة الأولى وأعداد الترانزستورات ودقة التصنيع.',
      },
    },
    {
      id: 'ref-ibm-history',
      title: 'IBM History & Mainframe Evolution (IBM 7090 & System/360)',
      publisher: 'IBM Archives',
      year: '2024',
      url: 'https://www.ibm.com/history',
      category: 'IBM',
      supportsAxis: {en: 'Chapter 1', ar: 'المحور الأول'},
      annotation: {
        en: 'Archival records detailing the transition from vacuum tubes to discrete transistors and integrated circuits.',
        ar: 'توثيق الانتقال التاريخي من الصمامات المفرغة إلى الترانزستورات والدوائر المتكاملة في الحواسيب المركزية.',
      },
    },
    {
      id: 'ref-nasa-agc',
      title: 'Apollo Guidance Computer & Integrated Circuit Adoption',
      publisher: 'NASA History Office',
      year: '2023',
      url: 'https://www.nasa.gov/history/',
      category: 'NASA',
      supportsAxis: {en: 'Chapter 1', ar: 'المحور الأول'},
      annotation: {
        en: 'Historical reference on how the Apollo program accelerated compact, low-power integrated circuits.',
        ar: 'مرجع حول دور حاسوب رحلات أبولو في دفع اعتماد الدوائر المتكاملة منخفضة الطاقة والحجم.',
      },
    },
    {
      id: 'ref-ieee-koomey',
      title: 'Implications of Historical Trends in the Electrical Efficiency of Computing',
      publisher: 'IEEE Annals of the History of Computing (J. Koomey et al.)',
      year: '2011',
      url: 'https://ieeexplore.ieee.org/document/5440129',
      category: 'IEEE',
      supportsAxis: {en: 'Chapters 1 & 2', ar: 'المحور الأول والثاني'},
      annotation: {
        en: 'Foundational paper defining Koomey’s Law: computations per kWh doubled every ~1.5–1.6 years before slowing post-2000.',
        ar: 'الدراسة الأساسية التي صاغت قانون كومي لتضاعف العمليات الحسابية لكل كيلوواط ساعة وتباطؤه بعد 2000.',
      },
    },
    {
      id: 'ref-iea-electricity-2024',
      title: 'Electricity 2024 — Analysis and Forecast to 2026 (Data Centres)',
      publisher: 'International Energy Agency (IEA)',
      year: '2024',
      url: 'https://www.iea.org/reports/electricity-2024',
      category: 'IEA',
      supportsAxis: {en: 'Chapter 3', ar: 'المحور الثالث'},
      annotation: {
        en: 'Global data center electricity estimates and multi-year demand projections driven by AI workloads.',
        ar: 'تقديرات استهلاك مراكز البيانات للكهرباء عالميًا ومسار النمو المتوقع مدفوعًا بالذكاء الاصطناعي.',
      },
    },
    {
      id: 'ref-iea-dc',
      title: 'Data Centres and Data Transmission Networks — Energy Tracking',
      publisher: 'International Energy Agency (IEA)',
      year: '2024',
      url: 'https://www.iea.org/energy-system/buildings/data-centres-and-data-transmission-networks',
      category: 'IEA',
      supportsAxis: {en: 'Chapter 3', ar: 'المحور الثالث'},
      annotation: {
        en: 'Tracking data center electricity share relative to global demand alongside PUE efficiency trends.',
        ar: 'تتبع استهلاك مراكز البيانات مقارنة بالطلب الكهربائي العالمي وتأثير تحسينات PUE وكفاءة الخوادم.',
      },
    },
    {
      id: 'ref-spec-overview',
      title: 'SPECpower_ssj2008 Industry-Standard Server Energy Benchmark',
      publisher: 'Standard Performance Evaluation Corporation (SPEC)',
      year: '2008–2024',
      url: 'https://www.spec.org/power_ssj2008/',
      category: 'SPEC',
      supportsAxis: {en: 'Chapter 4', ar: 'المحور الرابع'},
      annotation: {
        en: 'Official methodology evaluating server throughput per watt across graduated workload levels (0%–100%).',
        ar: 'المنهجية الرسمية لقياس أداء الخوادم مقابل استهلاك الواط عبر مستويات حمل من 0% إلى 100%.',
      },
    },
    {
      id: 'ref-spec-results',
      title: 'Published SPECpower_ssj2008 Results (Dell R710 & HPE DL380 Gen11)',
      publisher: 'Standard Performance Evaluation Corporation (SPEC)',
      year: '2010 / 2023',
      url: 'https://www.spec.org/power_ssj2008/results/res2010q3/',
      category: 'SPEC',
      supportsAxis: {en: 'Chapter 4', ar: 'المحور الرابع'},
      annotation: {
        en: 'Official published test filings documenting 3,034 ssj_ops/W (2010) and 13,296 ssj_ops/W (2023).',
        ar: 'السجلات الرسمية المنشورة لنتائج خادم عام 2010 (3,034 ssj_ops/W) وخادم 2023 (13,296 ssj_ops/W).',
      },
    },
    {
      id: 'ref-nvidia-h100',
      title: 'NVIDIA H100 Tensor Core GPU Architecture & Technical Specs',
      publisher: 'NVIDIA Corporation',
      year: '2023',
      url: 'https://www.nvidia.com/en-us/data-center/h100/',
      category: 'Hardware Docs',
      supportsAxis: {en: 'Chapter 5', ar: 'المحور الخامس'},
      annotation: {
        en: 'Official architecture and thermal design power specifications (350W PCIe / up to 700W SXM).',
        ar: 'الوثائق الرسمية لمواصفات معالجات GPU في مراكز البيانات وقدرة التصميم الحراري (350W–700W).',
      },
    },
    {
      id: 'ref-google-tpu',
      title: 'Cloud TPU System Architecture (TPU v4 & TPU v5p)',
      publisher: 'Google Cloud Documentation',
      year: '2024',
      url: 'https://cloud.google.com/tpu/docs/system-architecture-tpu-vm',
      category: 'Hardware Docs',
      supportsAxis: {en: 'Chapter 5', ar: 'المحور الخامس'},
      annotation: {
        en: 'Official architectural documentation for Google TPU systolic arrays, power envelopes, and liquid cooling.',
        ar: 'الوثائق المعمارية الرسمية لوحدات معالجة التنسورات (Systolic Arrays) ومتطلبات الطاقة والتبريد.',
      },
    },
  ],
  updatedAt: '2026-12-07T00:00:00.000Z',
};

export const TIMELINE_ERAS: TimelineEra[] = [
  {
    id: 'vacuum-tubes',
    yearMarker: 1946,
    period: {en: '1940s – Mid-1950s', ar: 'الأربعينيات – منتصف الخمسينيات'},
    title: {en: 'Era 1: Vacuum Tubes', ar: 'المرحلة الأولى: الصمامات المفرغة (Vacuum Tubes)'},
    imageUrl: '/images/era-vacuum-tubes.jpg',
    componentScale: {
      en: 'Centimeters per individual glass tube (~2–4 cm diameter)',
      ar: 'سنتيمترات لكل صمام زجاجي منفرد (قطر 2–4 سم تقريبًا)',
    },
    representativeExample: {
      en: 'ENIAC Computer (1945–1946)',
      ar: 'حاسوب ENIAC (عام 1945–1946)',
    },
    exampleSpecs: {
      en: '17,468 vacuum tubes · ~150 kW power draw · ~5,000 additions/second',
      ar: '17,468 صمامًا مفرغًا · قدرة تشغيل تقارب 150 كيلوواط · نحو 5,000 عملية جمع في الثانية',
    },
    performanceShift: {
      en: 'First transition from slow mechanical relays to electronic computation at thousands of ops/sec.',
      ar: 'نقطة التحول من الآلات الميكانيكية البطيئة إلى الحساب الإلكتروني بسرعة آلاف العمليات في الثانية.',
    },
    energyEfficiencyNote: {
      en: 'Extremely low efficiency; each logic gate required continuous filament heating.',
      ar: 'كفاءة منخفضة للغاية؛ استهلاك عشرات الواطات لكل بوابة منطقية بسبب تسخين الفتيل المعدني داخل كل صمام.',
    },
    scientificExplanation: {
      en: 'First-generation computers used glass vacuum tubes to control electron flow across a vacuum. Continuous filament heating consumed massive electricity, generated intense heat requiring dedicated room cooling, and led to frequent tube failures.',
      ar: 'اعتمدت حواسيب الجيل الأول على الصمامات المفرغة للتحكم في تدفق الإلكترونات عبر الفراغ. أدى تسخين الفتيل المستمر إلى استهلاك طاقة هائلة وتوليد حرارة تتطلب قاعات كاملة وتبريدًا قسريًا، مع تكرار تلف الصمامات.',
    },
    sourceLabel: 'IBM History Archive & IEEE Annals (Koomey et al., 2011)',
  },
  {
    id: 'transistors',
    yearMarker: 1959,
    period: {en: 'Mid-1950s – Mid-1960s', ar: 'منتصف الخمسينيات – منتصف الستينيات'},
    title: {en: 'Era 2: Discrete Transistors', ar: 'المرحلة الثانية: الترانزستور المنفصل (Discrete Transistors)'},
    imageUrl: '/images/era-transistor-ic.jpg',
    componentScale: {
      en: 'Millimeters per solid-state discrete transistor',
      ar: 'ملليمترات لكل ترانزستور صلب (انخفاض هائل عن حجم الصمام)',
    },
    representativeExample: {
      en: 'IBM 7090 Mainframe (1959)',
      ar: 'حاسوب IBM 7090 (عام 1959)',
    },
    exampleSpecs: {
      en: '~50,000 discrete transistors · ~6× faster than tube-based IBM 704',
      ar: 'قرابة 50,000 ترانزستور منفصل من السيليكون/الجرمانيوم · سرعة أعلى بنحو 6 أضعاف من IBM 704 الصمامي',
    },
    performanceShift: {
      en: 'Eliminated thermal filaments, boosting reliability and arithmetic clock speeds.',
      ar: 'إلغاء الحاجة لتسخين الفتيل الحراري مما ضاعف الموثوقية وخفض زمن الاستجابة في الوحدات الحسابية.',
    },
    energyEfficiencyNote: {
      en: 'Order-of-magnitude leap in operations per watt compared to vacuum tube machines.',
      ar: 'قفزة نوعية في كفاءة الطاقة لكل عملية؛ فقد عملت الأنظمة الترانزستورية بجزء بسيط من الطاقة اللازمة للصمامات.',
    },
    scientificExplanation: {
      en: 'Invented at Bell Labs, the solid-state semiconductor transistor replaced fragile glass tubes. Without a heated filament, power draw and waste heat dropped dramatically while system density and uptime rose.',
      ar: 'استبدل اختراع الترانزستور في مختبرات بيل الصمامَ الزجاجي الهش بوصلة أشباه موصلات صلبة. لم تعد هناك حاجة لفتيل ساخن، مما قلص استهلاك الكهرباء والحرارة المبددة وسمح ببناء خزانات حاسوبية أكثر كثافة واعتمادية.',
    },
    sourceLabel: 'IBM Archives (IBM 7090 Data Processing System)',
  },
  {
    id: 'integrated-circuits',
    yearMarker: 1966,
    period: {en: '1960s – Early 1970s', ar: 'الستينيات – أوائل السبعينيات'},
    title: {en: 'Era 3: Integrated Circuits (ICs)', ar: 'المرحلة الثالثة: الدوائر المتكاملة (Integrated Circuits)'},
    imageUrl: '/images/silicon-wafer.jpg',
    componentScale: {
      en: 'Micrometers on monolithic silicon dies (dozens to thousands of transistors)',
      ar: 'ميكرومترات على رقاقة سيليكون أحادية (من عشرات إلى آلاف الترانزستورات)',
    },
    representativeExample: {
      en: 'Apollo Guidance Computer (AGC) & IBM System/360 (1964)',
      ar: 'حواسيب توجيه أبولو (AGC) وعائلة IBM System/360 (1964)',
    },
    exampleSpecs: {
      en: 'Monolithic SSI/MSI logic gates on single silicon wafers at hundreds of kHz–MHz',
      ar: 'دمج بوابات منطقية متكاملة على شريحة واحدة (SSI ثم MSI) بترددات مئات الكيلوهرتز إلى الميغاهرتز',
    },
    performanceShift: {
      en: 'Shortened signal paths onto one silicon die, slashing propagation delays.',
      ar: 'تقليص أطوال الأسلاك بين الترانزستورات بدمجها على رقاقة واحدة، مما قلل التأخير الزمني ورفع التردد.',
    },
    energyEfficiencyNote: {
      en: 'Lower parasitic wire capacitance cut energy lost moving signals between gates.',
      ar: 'تقليص السعة الكهربائية للوصلات البينية خفّض الطاقة المهدرة في نقل الإشارة بين المكونات.',
    },
    scientificExplanation: {
      en: 'Jack Kilby and Robert Noyce enabled printing transistors, resistors, and interconnects onto one silicon chip via photolithography. This planar integration became the physical foundation for Gordon Moore’s 1965 scaling observation.',
      ar: 'بتطوير الدائرة المتكاملة على يد جاك كيلبي وروبرت نويس، أمكن نقش عدة ترانزستورات وموصلات على شريحة سيليكون واحدة عبر الطباعة الضوئية. هذا التكامل هو الأساس الفيزيائي الذي صاغ عليه غوردون مور ملاحظته الشهيرة عام 1965.',
    },
    sourceLabel: 'NASA History (Apollo Guidance Computer) & Intel History',
  },
  {
    id: 'microprocessors',
    yearMarker: 1985,
    period: {en: '1971 – Early 2000s', ar: '1971 – مطلع الألفية'},
    title: {en: 'Era 4: Microprocessors', ar: 'المرحلة الرابعة: المعالجات الدقيقة (Microprocessors)'},
    imageUrl: '/images/academic-research-cover.jpg',
    componentScale: {
      en: '10 µm (10,000 nm) down to ~90–130 nm',
      ar: 'من 10 ميكرومتر (10,000 نانومتر) إلى نحو 90–130 نانومتر',
    },
    representativeExample: {
      en: 'Intel 4004 (1971) · Intel 8086 (1978) · Intel Pentium (1993)',
      ar: 'Intel 4004 (1971) · Intel 8086 (1978) · Intel Pentium (1993)',
    },
    exampleSpecs: {
      en: '2,300 transistors (4004) → 29,000 (8086) → 3.1M (Pentium)',
      ar: 'من 2,300 ترانزستور (4004) إلى 29,000 (8086) إلى 3.1 مليون (Pentium)',
    },
    performanceShift: {
      en: 'Entire CPU on one chip: scaled from 4-bit to 16/32/64-bit past 1 GHz.',
      ar: 'وضع وحدة المعالجة المركزية كاملة على رقاقة واحدة، والانتقال من 4-بت إلى 16 و32 و64-بت بترددات تجاوزت الغيغاهرتز.',
    },
    energyEfficiencyNote: {
      en: 'Golden era of Dennard Scaling: smaller transistors ran at lower voltages, driving Koomey’s ~1.5-year efficiency doubling.',
      ar: 'حقبة تحجيم دينارد الذهبية: كلما صغر الترانزستور انخفض الجهد الكهربائي، فزادت الكفاءة وفق قانون كومي بمعدل تضاعف كل ~1.5–1.6 سنة.',
    },
    scientificExplanation: {
      en: 'The Intel 4004 launched the single-chip microprocessor era in 1971. Shrinking feature sizes from 10 µm into sub-micron territory lowered gate capacitance and switching voltage simultaneously, enabling personal computers and compact enterprise servers.',
      ar: 'مثّل معالج Intel 4004 عام 1971 بداية حقبة المعالج الدقيق. ومع تقلص الأبعاد من 10 ميكرومتر إلى ما دون الميكرون، ارتفعت سرعة التبديل وانخفضت الطاقة اللازمة لشحن كل بوابة منطقية.',
    },
    sourceLabel: 'Intel Hall of Fame / Koomey et al. (IEEE Annals 2011)',
  },
  {
    id: 'modern-processors',
    yearMarker: 2023,
    period: {en: '2005 – Present (2026)', ar: '2005 – اليوم (2026)'},
    title: {en: 'Era 5: Multi-Core, SoCs & Chiplet Architectures', ar: 'المرحلة الخامسة: المعالجات الحديثة ومتعددة الأنوية والشرائح (Chiplets & SoCs)'},
    imageUrl: '/images/era-modern-chiplet.jpg',
    componentScale: {
      en: 'Advanced nanometer nodes (7 nm, 5 nm, 4 nm, 3 nm) with FinFET & GAAFET',
      ar: 'عقد تصنيع نانومترية متقدمة (7nm, 5nm, 4nm, 3nm) بهياكل FinFET وGAAFET',
    },
    representativeExample: {
      en: 'Apple M1/M2 (2020–2022) · AMD EPYC Genoa (2022) · Intel Xeon 4th/5th Gen',
      ar: 'Apple M1/M2 (2020–2022) · AMD EPYC Genoa (2022) · Intel Xeon Scalable',
    },
    exampleSpecs: {
      en: 'Apple M1: 16B transistors (5 nm) · Apple M2: 20B · AMD EPYC Genoa: 90B+ via Chiplets',
      ar: 'Apple M1: 16 مليار ترانزستور (5nm) · Apple M2: 20 مليار · AMD EPYC حتى 90+ مليار ترانزستور عبر Chiplets',
    },
    performanceShift: {
      en: 'Shifted from single-core clock scaling to 64–128+ core parallelism and chiplet packaging.',
      ar: 'التحول من تسريع النواة الواحدة إلى تعدد الأنوية (عشرات إلى أكثر من 100 نواة في الخوادم)، والتكامل مع مسرّعات متخصصة.',
    },
    energyEfficiencyNote: {
      en: 'Efficiency doubling slowed to ~2.5–2.6 years post-Dennard, yet modern server architectures still achieved >4× ops/watt gains since 2010.',
      ar: 'بعد تباطؤ تحجيم دينارد، تباطأت وتيرة تضاعف الكفاءة إلى ~2.5–2.6 سنة، لكن التحسينات المعمارية وإدارة الطاقة رفعت كفاءة الخوادم بأكثر من 4 أضعاف منذ 2010.',
    },
    scientificExplanation: {
      en: 'Once single-core frequencies hit the thermal wall around 2005, architects pivoted to multi-core CPUs, heterogeneous performance/efficiency cores, chiplet packaging, and fine-grained power gating to contain static leakage.',
      ar: 'عندما اصطدم رفع التردد بالجدار الحراري منتصف العقد الأول من الألفية، أعادت الشركات تصميم المعالجات بالاعتماد على التوازي متعدد الأنوية، وتقسيم الشرائح (Chiplets)، وإيقاف تشغيل الأجزاء غير المستخدمة لتقليل الفاقد الساكن.',
    },
    sourceLabel: 'Intel, AMD, Apple Technical Disclosures & Koomey Efficiency Studies',
  },
];

export const PROCESSOR_MILESTONES: ProcessorMilestone[] = [
  {year: 1971, name: 'Intel 4004', transistors: 2300, theoreticalMoore: 2300, nodeLabel: '10,000 nm', category: '4-bit'},
  {year: 1974, name: 'Intel 8080', transistors: 6000, theoreticalMoore: 6505, nodeLabel: '6,000 nm', category: '8-bit'},
  {year: 1978, name: 'Intel 8086', transistors: 29000, theoreticalMoore: 26022, nodeLabel: '3,000 nm', category: '16-bit'},
  {year: 1982, name: 'Intel 80286', transistors: 134000, theoreticalMoore: 104088, nodeLabel: '1,500 nm', category: '16-bit'},
  {year: 1985, name: 'Intel 80386', transistors: 275000, theoreticalMoore: 294405, nodeLabel: '1,500 nm', category: '32-bit'},
  {year: 1989, name: 'Intel 80486', transistors: 1180000, theoreticalMoore: 1177620, nodeLabel: '1,000 nm', category: '32-bit'},
  {year: 1993, name: 'Intel Pentium', transistors: 3100000, theoreticalMoore: 4710480, nodeLabel: '800 nm', category: '32-bit'},
  {year: 2000, name: 'Pentium 4', transistors: 42000000, theoreticalMoore: 53283000, nodeLabel: '180 nm', category: 'x86'},
  {year: 2008, name: 'Core i7 (Bloomfield)', transistors: 731000000, theoreticalMoore: 852528000, nodeLabel: '45 nm', category: 'Multi-core'},
  {year: 2017, name: 'AMD EPYC (Naples)', transistors: 19200000000, theoreticalMoore: 19289000000, nodeLabel: '14 nm', category: 'Server MCM'},
  {year: 2020, name: 'Apple M1 (Base)', transistors: 16000000000, theoreticalMoore: 54558000000, nodeLabel: '5 nm', category: 'SoC'},
  {year: 2022, name: 'AMD EPYC (Genoa)', transistors: 90000000000, theoreticalMoore: 109116000000, nodeLabel: '5 nm', category: 'Server Chiplet'},
];

export const IEA_DATA_CENTER_DEMAND: IeaEnergyPoint[] = [
  {
    year: '2022',
    yearAr: '2022',
    twh: 200,
    type: 'observed',
    shareNote: {
      en: 'IEA baseline estimate prior to generative AI surge',
      ar: 'التقدير الأساسي للوكالة الدولية للطاقة (قبل طفرة AI التوليدي)',
    },
  },
  {
    year: '2024',
    yearAr: '2024',
    twh: 415,
    type: 'observed',
    shareNote: {
      en: '~1.5% of total global electricity demand (IEA)',
      ar: 'قرابة 1.5% من إجمالي الطلب العالمي على الكهرباء (IEA)',
    },
  },
  {
    year: '2025',
    yearAr: '2025',
    twh: 490,
    type: 'observed',
    shareNote: {
      en: '~15–17% annual growth driven by AI server clusters',
      ar: 'تقديرات لنمو سنوي يقارب 15–17% مدفوعًا بالذكاء الاصطناعي',
    },
  },
  {
    year: '2030 (Proj.)',
    yearAr: '2030 (توقع)',
    twh: 945,
    type: 'projected',
    shareNote: {
      en: 'IEA central projection: more than doubling vs. 2024',
      ar: 'توقع مركزي للوكالة الدولية للطاقة يتجاوز الضعف مقارنة بعام 2024',
    },
  },
];

export const SERVER_SPEC_COMPARISON: ServerSpecRow[] = [
  {
    dimension: {en: 'Server Model & Publication Date', ar: 'موديل الخادم وسنة النشر'},
    server2010: 'Dell PowerEdge R710 (Aug 2010)',
    serverModern: 'HPE ProLiant DL380 Gen11 (Feb 2023)',
    analyticalNote: {
      en: 'Both are standard 2U dual-socket rack servers measured under identical SPECpower_ssj2008 rules.',
      ar: 'كلا النظامين خادمان من فئة 2U ثنائيا المقبس ومقاسان بنفس معيار SPECpower_ssj2008.',
    },
  },
  {
    dimension: {en: 'Processor & Base Clock', ar: 'نوع المعالج وتردده'},
    server2010: '2 × Intel Xeon X5670 @ 2.93 GHz',
    serverModern: '2 × Intel Xeon Platinum 8480+ @ 2.00 GHz',
    analyticalNote: {
      en: 'Shift from 32 nm Westmere to Intel 7 Sapphire Rapids: lower base clock, vastly higher core density.',
      ar: 'انتقال من معمارية Westmere (32nm) إلى Sapphire Rapids (Intel 7) مع تردد أساس أقل وكثافة أنوية أعلى.',
    },
  },
  {
    dimension: {en: 'Cores / Hardware Threads', ar: 'عدد الأنوية والخيوط'},
    server2010: '12 cores / 24 threads',
    serverModern: '112 cores / 224 threads',
    analyticalNote: {
      en: '9.3× increase in physical core count inside the exact same 2U chassis footprint.',
      ar: 'زيادة 9.3× في عدد الأنوية الفيزيائية داخل نفس الحيز القياسي (2U Rack).',
    },
  },
  {
    dimension: {en: 'Memory Capacity & Standard', ar: 'سعة الذاكرة ونوعها'},
    server2010: '12 GB DDR3 ECC',
    serverModern: '256 GB DDR5 ECC',
    analyticalNote: {
      en: '21.3× memory capacity expansion with on-DIMM power management (PMIC) and higher bandwidth per watt.',
      ar: 'زيادة 21.3× في السعة مع عرض نطاق ترددي أعلى وإدارة جهد مدمجة لكل وحدة ذاكرة.',
    },
  },
  {
    dimension: {en: 'Throughput @ 100% Target Load', ar: 'الأداء عند حمل 100%'},
    server2010: '910,978 ssj_ops',
    serverModern: '>10× higher throughput (>9M ssj_ops class)',
    analyticalNote: {
      en: 'Dramatic scaling in parallel server-side transaction capacity under the standardized Java workload.',
      ar: 'تحسن هائل في القدرة على معالجة معاملات الخوادم المتوازية (مقاس عبر بيئة الاختبار المعتمدة).',
    },
  },
  {
    dimension: {en: 'Active Power (100% Load / Idle)', ar: 'استهلاك الطاقة (الحمل الكامل / الخمول)'},
    server2010: '232 W @ 100% · 64 W Active Idle',
    serverModern: '689 W @ 100% · 201 W Active Idle',
    analyticalNote: {
      en: 'Peak server wattage rose ~2.97× even as total work completed increased over 12×.',
      ar: 'ارتفع استهلاك الخادم الواحد بنحو 2.97× عند الذروة رغم تضاعف العمل المنجز أكثر من 12 مرة.',
    },
  },
  {
    dimension: {en: 'Energy Efficiency (Overall Score)', ar: 'الأداء لكل واط (المعيار الإجمالي)'},
    server2010: '3,034 ssj_ops/watt',
    serverModern: '13,296 ssj_ops/watt',
    analyticalNote: {
      en: '4.38× verified improvement in computational throughput delivered per watt consumed.',
      ar: 'قفزة كفاءة قدرها 4.38× في الإنتاجية الحسابية لكل واط مستهلك وفق نفس معيار القياس.',
    },
  },
  {
    dimension: {en: 'Cooling & Internal Chassis Layout', ar: 'نظام التبريد والتصميم الداخلي'},
    server2010: 'Standard axial fans, aluminum heatsinks, spinning SAS/SATA HDDs',
    serverModern: 'High-static-pressure fans, air baffles, copper heat-pipes, NVMe PCIe Gen5 bays',
    analyticalNote: {
      en: 'Dissipating ~689 W inside 2U requires precision airflow ducting and multi-zone thermal sensors.',
      ar: 'تبديد قرابة 700 واط حراري داخل 2U يتطلب تصميمًا ديناميكيًا هوائيًا ومستشعرات حرارة دقيقة.',
    },
  },
  {
    dimension: {en: 'Power Management & Software Stack', ar: 'البرمجيات وتقنيات إدارة الطاقة'},
    server2010: 'Early hypervisors & basic C-state sleep steps',
    serverModern: 'Per-core DVFS, telemetry power capping, dense containers & virtualization',
    analyticalNote: {
      en: 'Dynamic voltage/frequency tuning trims wasted electricity across idle and mid-load periods.',
      ar: 'تقلل هذه التقنيات الهدر أثناء الأحمال المتوسطة والمنخفضة التي تمثل معظم وقت تشغيل الخوادم.',
    },
  },
];

export const ACCELERATOR_COMPARISON: AcceleratorComparisonRow[] = [
  {
    criterion: {en: 'Primary Architectural Goal', ar: 'الهدف المعماري الأساسي'},
    cpu: {
      en: 'General-purpose computing, complex branching, and low-latency control logic.',
      ar: 'معالجة متعددة الأغراض، منطق تحكم معقد، وتفرعات برمجية سريعة الاستجابة.',
    },
    gpu: {
      en: 'Massively parallel data throughput for graphics, simulation, and AI training/inference.',
      ar: 'معالجة متوازية كثيفة للبيانات (الرسوميات، المحاكاة، وتدريب/استدلال الذكاء الاصطناعي).',
    },
    tpu: {
      en: 'Custom Google ASIC built specifically for matrix/tensor operations in machine learning.',
      ar: 'دائرة مخصصة من Google لتسريع عمليات المصفوفات والتنسورات في تعلم الآلة (ASIC).',
    },
  },
  {
    criterion: {en: 'Core & Compute Organization', ar: 'تنظيم الأنوية والعمليات'},
    cpu: {
      en: 'Dozens of large cores with deep caches and branch predictors.',
      ar: 'عشرات الأنوية الكبيرة المعقدة مع ذاكرة تخزين مؤقت (Cache) ضخمة ووحدات توقع تفرع.',
    },
    gpu: {
      en: 'Thousands of lightweight SIMT cores paired with Tensor matrix units.',
      ar: 'آلاف الأنوية الصغيرة المتوازية (SIMT) بالإضافة إلى أنوية Tensor للمصفوفات.',
    },
    tpu: {
      en: 'Systolic arrays passing matrix operands directly between ALU cells without memory round-trips.',
      ar: 'مصفوفات انقباضية (Systolic Arrays) تضرب وتجمع المصفوفات بتمرير مباشر للبيانات.',
    },
  },
  {
    criterion: {en: 'Typical Thermal Design Power (TDP)', ar: 'استهلاك الطاقة النموذجي (TDP)'},
    cpu: {
      en: '125 W – 450 W per server socket.',
      ar: '125 W – 450 W للرقاقة في خوادم Xeon الحديثة.',
    },
    gpu: {
      en: '350 W (PCIe) up to 700 W (NVIDIA H100 SXM).',
      ar: '350 W (PCIe) حتى 700 W (NVIDIA H100 SXM).',
    },
    tpu: {
      en: '~200 W average (TPU v4) up to 450 W (TPU v5p).',
      ar: 'نحو 200 W وسطيًا في TPU v4، وحتى 450 W في TPU v5p.',
    },
  },
  {
    criterion: {en: 'Energy Efficiency in AI Workloads', ar: 'كفاءة الطاقة في الذكاء الاصطناعي'},
    cpu: {
      en: 'Relatively low FLOP/watt for large neural network training.',
      ar: 'منخفضة نسبيًا عند تدريب الشبكات العصبية الضخمة مقارنة بالمسرّعات.',
    },
    gpu: {
      en: 'Very high parallel throughput per watt for deep learning and HPC.',
      ar: 'مرتفعة جدًا في التدريب والاستدلال المتوازي مقارنة بالـ CPU.',
    },
    tpu: {
      en: 'Exceptional FLOP/watt on large compatible tensor/matrix graphs.',
      ar: 'عالية جدًا لكل عملية ضرب مصفوفات (FLOP/Watt) في أحمال التعلم العميق المتوافقة.',
    },
  },
  {
    criterion: {en: 'Software Flexibility & Ecosystem', ar: 'المرونة والتوافق البرمجي'},
    cpu: {
      en: 'Universal: runs OS kernels, databases, web servers, and all languages.',
      ar: 'مرونة شاملة: يشغل أنظمة التشغيل وقواعد البيانات وكل لغات البرمجة.',
    },
    gpu: {
      en: 'Broad AI/HPC ecosystem via CUDA, ROCm, and OpenCL.',
      ar: 'مرونة جيدة في الحساب العلمي والذكاء الاصطناعي عبر بيئات مثل CUDA وOpenCL.',
    },
    tpu: {
      en: 'Scoped to XLA-compiled frameworks (JAX, PyTorch/XLA, TensorFlow) in Google Cloud.',
      ar: 'مقيدة بأطر تعلم الآلة المتوافقة (JAX, PyTorch/XLA, TensorFlow) داخل Google Cloud.',
    },
  },
  {
    criterion: {en: 'Key Limitations', ar: 'المتطلبات والقيود'},
    cpu: {
      en: 'Bottlenecks on massive dense matrix multiplication.',
      ar: 'يصبح عنق زجاجة في عمليات المصفوفات الضخمة للذكاء الاصطناعي.',
    },
    gpu: {
      en: 'High hardware cost, steep rack power draw, and advanced cooling demands.',
      ar: 'تكلفة شراء مرتفعة، استهلاك كهربائي عالٍ، وحاجة لتبريد متقدم في الخوادم الكثيفة.',
    },
    tpu: {
      en: 'Unsuitable for general OS/database workloads; newer pods require liquid cooling.',
      ar: 'غير مناسب للمهام العامة أو قواعد البيانات، ويتطلب بنية تبريد سائل/متقدمة في الإصدارات الحديثة.',
    },
  },
];

export const SURVEY_OPTIONS_BILINGUAL = {
  roles: [
    {value: 'طالب ثانوي', en: 'High School Student', ar: 'طالب ثانوي'},
    {value: 'طالب جامعي', en: 'University Student', ar: 'طالب جامعي'},
    {value: 'معلم / باحث', en: 'Teacher / Researcher', ar: 'معلم / باحث'},
    {value: 'موظف / مهني', en: 'Employee / Professional', ar: 'موظف / مهني'},
  ],
  dailyHours: [
    {value: 'أقل من ساعتين', en: 'Less than 2 hours', ar: 'أقل من ساعتين'},
    {value: 'من 2 إلى 4 ساعات', en: '2 to 4 hours', ar: 'من 2 إلى 4 ساعات'},
    {value: 'من 4 إلى 7 ساعات', en: '4 to 7 hours', ar: 'من 4 إلى 7 ساعات'},
    {value: 'أكثر من 7 ساعات', en: 'More than 7 hours', ar: 'أكثر من 7 ساعات'},
  ],
  services: [
    {value: 'بث الفيديو والترفيه', en: 'Video Streaming & Media', ar: 'بث الفيديو والترفيه'},
    {value: 'التخزين السحابي والملفات', en: 'Cloud Storage & Backups', ar: 'التخزين السحابي والملفات'},
    {value: 'أدوات الذكاء الاصطناعي', en: 'AI Assistants & Tools', ar: 'أدوات الذكاء الاصطناعي'},
    {value: 'منصات التواصل الاجتماعي', en: 'Social Media Platforms', ar: 'منصات التواصل الاجتماعي'},
    {value: 'التعليم والاجتماعات عن بُعد', en: 'Online Education & Meetings', ar: 'التعليم والاجتماعات عن بُعد'},
    {value: 'الألعاب السحابية والمتصلة', en: 'Cloud & Online Gaming', ar: 'الألعاب السحابية والمتصلة'},
  ],
  aiFrequencies: [
    {value: 'لا أستخدمها حاليًا', en: 'Not currently using', ar: 'لا أستخدمها حاليًا'},
    {value: '1–3 مرات أسبوعيًا', en: '1–3 times per week', ar: '1–3 مرات أسبوعيًا'},
    {value: 'يوميًا بشكل خفيف', en: 'Daily (light usage)', ar: 'يوميًا بشكل خفيف'},
    {value: 'يوميًا بشكل مكثف', en: 'Daily (heavy usage)', ar: 'يوميًا بشكل مكثف'},
  ],
  awarenessLevels: [
    {
      value: 'نعم، أدرك حجم استهلاك مراكز البيانات للطاقة',
      en: 'Yes, I understand data center energy impact',
      ar: 'نعم، أدرك حجم استهلاك مراكز البيانات للطاقة',
    },
    {
      value: 'لدي معرفة عامة دون تفاصيل دقيقة',
      en: 'General awareness without technical details',
      ar: 'لدي معرفة عامة دون تفاصيل دقيقة',
    },
    {
      value: 'لم أكن أربط استخدامي الشخصي بطاقة الخوادم',
      en: 'I did not connect daily usage to server electricity',
      ar: 'لم أكن أربط استخدامي الشخصي بطاقة الخوادم',
    },
  ],
} as const;
