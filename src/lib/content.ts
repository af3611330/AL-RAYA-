// All site copy lives here as typed bilingual data. Sanity can override fields at build time (see sanity.ts).
// Only facts supplied by the owner are used. Missing facts are left empty and hidden in production.
export type Loc = 'en' | 'ar';
export type T = Record<Loc, string>;
export type Area = 'pest' | 'cleaning' | 'housemaid';
export type Sector = 'pest-control' | 'cleaning' | 'home-care';

export interface Service {
  slug: string; area: Area; sector: Sector;
  name: T; short: T; problem: T; solution: T;
  scope: Record<Loc, string[]>;
  children?: string[]; parent?: string;
}
const L = (en: string, ar: string): T => ({ en, ar });
const sc = (en: string[], ar: string[]) => ({ en, ar });
const none = sc([], []);

export const services: Service[] = [
  { slug: 'pest-control/flying-insects', area: 'pest', sector: 'pest-control',
    name: L('Flying Insects Control', 'مكافحة الحشرات الطائرة'),
    short: L('Treatment for mosquitoes, flies and other flying insects.', 'معالجة البعوض والذباب وغيرها من الحشرات الطائرة.'),
    problem: L('Mosquitoes and flies turn a comfortable space into an irritating one, especially around kitchens, food areas and entrances.', 'يحوّل البعوض والذباب المكان المريح إلى مكان مزعج، خصوصًا حول المطابخ ومناطق الطعام والمداخل.'),
    solution: L('Tell us where and when you notice them. We arrange a treatment for the affected areas of your home or business.', 'أخبرنا أين ومتى تلاحظها، وسنرتّب معالجة للمناطق المتأثرة في منزلك أو منشأتك.'),
    scope: sc(['Mosquitoes', 'Flies', 'Other flying insects within our service scope'], ['البعوض', 'الذباب', 'حشرات طائرة أخرى ضمن نطاق خدماتنا']) },
  { slug: 'pest-control/crawling-insects', area: 'pest', sector: 'pest-control',
    name: L('Crawling Insects Control', 'مكافحة الحشرات الزاحفة'),
    short: L('Treatment for cockroaches, ants, bed bugs, spiders and geckos.', 'معالجة الصراصير والنمل وبق الفراش والعناكب والوزغ.'),
    problem: L('Cockroaches, ants and other crawling insects are hard to get rid of on your own, and they keep coming back to the same corners.', 'يصعب التخلص من الصراصير والنمل وغيرها من الحشرات الزاحفة بمفردك، وتعود غالبًا إلى الأماكن نفسها.'),
    solution: L('Tell us what you are seeing and where. We arrange a treatment for the affected areas of your home or business.', 'أخبرنا بما تراه وأين، وسنرتّب معالجة للمناطق المتأثرة في منزلك أو منشأتك.'),
    scope: sc(['Cockroaches', 'Ants', 'Bed bugs', 'Spiders', 'Geckos'], ['الصراصير', 'النمل', 'بق الفراش', 'العناكب', 'الوزغ']) },
  { slug: 'pest-control/rodent-control', area: 'pest', sector: 'pest-control',
    name: L('Rodent Control', 'مكافحة القوارض'),
    short: L('Treatment for rats and mice.', 'معالجة الفئران والجرذان.'),
    problem: L('Rats and mice damage property, contaminate food and make people uneasy at home or at work.', 'تُتلف الفئران والجرذان الممتلكات وتلوّث الطعام وتُقلق من يعيش أو يعمل في المكان.'),
    solution: L('Tell us where you have noticed them. We arrange a treatment for your home or business.', 'أخبرنا أين لاحظتها، وسنرتّب معالجة لمنزلك أو منشأتك.'),
    scope: sc(['Rats', 'Mice'], ['الجرذان', 'الفئران']) },

  { slug: 'cleaning/drain-cleaning', area: 'cleaning', sector: 'cleaning',
    name: L('Drain & Sewer Cleaning', 'تسليك وتنظيف المناهيل والصرف'),
    short: L('Blocked drains and manholes cleared, and sewers cleaned.', 'تسليك المناهيل والمصارف المسدودة وتنظيف شبكات الصرف.'),
    problem: L('A blocked drain or manhole brings overflow, bad smells and disruption to daily life or business.', 'يسبّب انسداد المصرف أو المنهول فيضانًا وروائح كريهة وتعطيلًا للحياة اليومية والعمل.'),
    solution: L('Call us with the location and what you see. We arrange the cleaning to clear the blockage.', 'اتصل بنا مع الموقع وما تلاحظه، وسنرتّب التنظيف لإزالة الانسداد.'),
    scope: sc(['Drain cleaning', 'Blocked drain solutions', 'Sewer cleaning', 'Drainage maintenance cleaning, where offered'], ['تنظيف المصارف', 'حلول انسداد المصارف', 'تنظيف شبكات الصرف', 'تنظيف الصيانة الدورية للصرف، حيثما تتوفر']) },
  { slug: 'cleaning/water-tank-cleaning', area: 'cleaning', sector: 'cleaning',
    name: L('Water Tank Cleaning', 'تنظيف خزانات المياه'),
    short: L('Cleaning for the water tanks of homes and businesses.', 'تنظيف خزانات المياه للمنازل والمنشآت.'),
    problem: L('Stored water depends on the tank it sits in, and tanks need regular cleaning.', 'جودة المياه المخزّنة ترتبط بنظافة الخزان، والخزانات تحتاج إلى تنظيف منتظم.'),
    solution: L('Contact us and we arrange a tank cleaning that fits your property.', 'تواصل معنا وسنرتّب تنظيف الخزان بما يناسب عقارك.'), scope: none },
  { slug: 'cleaning/residential-cleaning', area: 'cleaning', sector: 'cleaning',
    name: L('Residential Cleaning', 'التنظيف السكني'),
    short: L('Cleaning for homes, arranged around your needs.', 'تنظيف للمنازل يُرتَّب حسب احتياجك.'),
    problem: L('Keeping a home clean takes time you would rather spend elsewhere.', 'تنظيف المنزل يستهلك وقتًا تفضّل قضاءه في مكان آخر.'),
    solution: L('Tell us what your home needs and we arrange the cleaning with you.', 'أخبرنا بما يحتاجه منزلك وسنرتّب التنظيف معك.'), scope: none },
  { slug: 'cleaning/commercial-cleaning', area: 'cleaning', sector: 'cleaning',
    name: L('Commercial Cleaning', 'التنظيف التجاري'),
    short: L('Cleaning for offices, shops and other business premises.', 'تنظيف للمكاتب والمحلات وغيرها من المنشآت.'),
    problem: L('Clean premises shape how customers and staff feel about your business.', 'نظافة المكان تؤثر في انطباع عملائك وموظفيك عن عملك.'),
    solution: L('Tell us about your premises and request a quote. We arrange cleaning that fits.', 'أخبرنا عن منشأتك واطلب عرض سعر، وسنرتّب تنظيفًا يناسبها.'), scope: none },
  { slug: 'cleaning/deep-cleaning', area: 'cleaning', sector: 'cleaning',
    name: L('Deep Cleaning', 'التنظيف العميق'),
    short: L('A thorough clean for homes and businesses.', 'تنظيف شامل للمنازل والمنشآت.'),
    problem: L('Some dirt builds up in places that regular cleaning does not reach.', 'تتراكم أوساخ في أماكن لا يصل إليها التنظيف المعتاد.'),
    solution: L('Contact us and we arrange a deep clean for your space.', 'تواصل معنا وسنرتّب تنظيفًا عميقًا لمكانك.'), scope: none },
  { slug: 'cleaning/steam-cleaning', area: 'cleaning', sector: 'cleaning',
    name: L('Steam Cleaning', 'التنظيف بالبخار'),
    short: L('Steam cleaning for sofas, carpets, mattresses and curtains.', 'تنظيف بالبخار للكنب والسجاد والمراتب والستائر.'),
    problem: L('Sofas, carpets, mattresses and curtains collect dust and stains through daily use.', 'تجمع الكنب والسجاد والمراتب والستائر الغبار والبقع مع الاستخدام اليومي.'),
    solution: L('Choose the item you want cleaned and we arrange the service.', 'اختر ما تريد تنظيفه وسنرتّب الخدمة.'),
    scope: sc(['Sofa', 'Carpet', 'Mattress', 'Curtain'], ['الكنب', 'السجاد', 'المراتب', 'الستائر']),
    children: ['steam-cleaning/sofa-cleaning', 'steam-cleaning/carpet-cleaning', 'steam-cleaning/mattress-cleaning', 'steam-cleaning/curtain-cleaning'] },
  { slug: 'steam-cleaning/sofa-cleaning', area: 'cleaning', sector: 'cleaning', parent: 'cleaning/steam-cleaning',
    name: L('Sofa Steam Cleaning', 'تنظيف الكنب بالبخار'),
    short: L('Steam cleaning for your sofa.', 'تنظيف كنبتك بالبخار.'),
    problem: L('Sofas see daily use and show it in stains, dust and marks.', 'تُستخدم الكنب يوميًا فتظهر عليها البقع والغبار والعلامات.'),
    solution: L('Tell us about your sofa and we arrange the cleaning.', 'أخبرنا عن كنبتك وسنرتّب تنظيفها.'), scope: none },
  { slug: 'steam-cleaning/carpet-cleaning', area: 'cleaning', sector: 'cleaning', parent: 'cleaning/steam-cleaning',
    name: L('Carpet Steam Cleaning', 'تنظيف السجاد بالبخار'),
    short: L('Steam cleaning for carpets.', 'تنظيف السجاد بالبخار.'),
    problem: L('Carpets hold dust and stains from everyday foot traffic.', 'يحتفظ السجاد بالغبار والبقع الناتجة عن الحركة اليومية.'),
    solution: L('Tell us about your carpets and we arrange the cleaning.', 'أخبرنا عن سجادك وسنرتّب تنظيفه.'), scope: none },
  { slug: 'steam-cleaning/mattress-cleaning', area: 'cleaning', sector: 'cleaning', parent: 'cleaning/steam-cleaning',
    name: L('Mattress Steam Cleaning', 'تنظيف المراتب بالبخار'),
    short: L('Steam cleaning for mattresses.', 'تنظيف المراتب بالبخار.'),
    problem: L('You spend a third of your life on your mattress, and it collects dust over time.', 'تقضي ثلث حياتك على مرتبتك، وهي تجمع الغبار مع الوقت.'),
    solution: L('Tell us about your mattress and we arrange the cleaning.', 'أخبرنا عن مرتبتك وسنرتّب تنظيفها.'), scope: none },
  { slug: 'steam-cleaning/curtain-cleaning', area: 'cleaning', sector: 'cleaning', parent: 'cleaning/steam-cleaning',
    name: L('Curtain Steam Cleaning', 'تنظيف الستائر بالبخار'),
    short: L('Steam cleaning for curtains.', 'تنظيف الستائر بالبخار.'),
    problem: L('Curtains quietly collect dust, and taking them down is a chore.', 'تجمع الستائر الغبار بصمت، وإنزالها عناء بحد ذاته.'),
    solution: L('Tell us about your curtains and we arrange the cleaning.', 'أخبرنا عن ستائرك وسنرتّب تنظيفها.'), scope: none },

  { slug: 'home-care/hourly-housemaids', area: 'housemaid', sector: 'home-care',
    name: L('Hourly Housemaids', 'عمالة منزلية بالساعة'),
    short: L('Help at home for the hours you need.', 'مساعدة منزلية للساعات التي تحتاجها.'),
    problem: L('You need help at home for a few hours, not a full-time arrangement.', 'تحتاج إلى مساعدة في المنزل لساعات محدودة، لا إلى ترتيب بدوام كامل.'),
    solution: L('Call or message our housemaid line and tell us what you need.', 'اتصل بخط العمالة المنزلية أو راسلنا وأخبرنا بما تحتاجه.'), scope: none },
  { slug: 'home-care/live-in-housemaids', area: 'housemaid', sector: 'home-care',
    name: L('Live-in Housemaids', 'عمالة منزلية مقيمة'),
    short: L('Regular help at home every day.', 'مساعدة منتظمة في المنزل كل يوم.'),
    problem: L('Some households need regular help every day, not just a few hours.', 'بعض الأسر تحتاج إلى مساعدة منتظمة كل يوم، لا لساعات قليلة فقط.'),
    solution: L('Call or message our housemaid line and tell us about your household.', 'اتصل بخط العمالة المنزلية أو راسلنا وأخبرنا عن أسرتك.'), scope: none },
];

export const sectors = {
  'pest-control': { area: 'pest' as Area, verb: L('Protect', 'نحمي'), name: L('Pest Control', 'قطاع الحماية'),
    headline: L('Protect Your Space. Keep Pests Away.', 'احمِ مكانك.. وتخلص من إزعاج الحشرات.'),
    intro: L('Professional pest control for homes and businesses across Qatar.', 'مكافحة احترافية للحشرات للمنازل والمنشآت في قطر.'),
    children: ['pest-control/flying-insects', 'pest-control/crawling-insects', 'pest-control/rodent-control'] },
  cleaning: { area: 'cleaning' as Area, verb: L('Clean', 'ننظّف'), name: L('Cleaning', 'قطاع التنظيف'),
    headline: L('A Cleaner Space. A Better Everyday Experience.', 'نظافة تمنحك راحة أكبر في كل يوم.'),
    intro: L('Drain, water tank, home, business, deep and steam cleaning.', 'تنظيف المصارف وخزانات المياه والمنازل والمنشآت، والتنظيف العميق والتنظيف بالبخار.'),
    children: ['cleaning/drain-cleaning', 'cleaning/water-tank-cleaning', 'cleaning/residential-cleaning', 'cleaning/commercial-cleaning', 'cleaning/deep-cleaning', 'cleaning/steam-cleaning'] },
  'home-care': { area: 'housemaid' as Area, verb: L('Care', 'نعتني'), name: L('Home Care', 'العمالة المنزلية'),
    headline: L('More Help at Home. More Time for You.', 'مساعدة أكبر في المنزل.. ووقت أكثر لك.'),
    intro: L('Hourly and live-in housemaid services.', 'خدمات العمالة المنزلية بالساعة والمقيمة.'),
    children: ['home-care/hourly-housemaids', 'home-care/live-in-housemaids'] },
} as const;

export const svc = (slug: string) => services.find((s) => s.slug === slug)!;

export const benefits: { title: T; text: T }[] = [
  { title: L('Easy booking', 'حجز سهل'), text: L('Reach us by WhatsApp or phone and tell us what you need.', 'تواصل معنا عبر واتساب أو الهاتف وأخبرنا بما تحتاجه.') },
  { title: L('Homes and businesses', 'للأفراد والشركات'), text: L('Services for residential and commercial spaces.', 'خدمات للمساحات السكنية والتجارية.') },
  { title: L('One trusted brand', 'علامة واحدة موثوقة'), text: L('Pest control, cleaning and home care under one name.', 'مكافحة الحشرات والتنظيف والعمالة المنزلية تحت اسم واحد.') },
];

export const steps: { title: T; text: T }[] = [
  { title: L('Get in touch', 'تواصل معنا'), text: L('Message us on WhatsApp or call.', 'راسلنا عبر واتساب أو اتصل بنا.') },
  { title: L('Tell us what you need', 'أخبرنا بما تحتاجه'), text: L('Share the service and the location.', 'حدّد الخدمة والموقع.') },
  { title: L('Arrange your service', 'رتّب خدمتك'), text: L('We agree the details with you.', 'نتفق معك على التفاصيل.') },
  { title: L('Receive your service', 'استلم خدمتك'), text: L('Our team carries out the work.', 'ينفّذ فريقنا العمل.') },
];

export const faqs: { q: T; a: T }[] = [
  { q: L('How do I book a service?', 'كيف أحجز خدمة؟'), a: L('Message us on WhatsApp or call. Tell us the service and the location and we will arrange it with you.', 'راسلنا عبر واتساب أو اتصل بنا. أخبرنا بالخدمة والموقع وسنرتّبها معك.') },
  { q: L('Do you serve homes and businesses?', 'هل تخدمون المنازل والشركات؟'), a: L('Yes. AL RAYA offers services for residential and commercial spaces. Businesses can request a quote.', 'نعم، تقدّم الراية خدماتها للمساحات السكنية والتجارية، ويمكن للشركات طلب عرض سعر.') },
  { q: L('How much does a service cost?', 'كم تكلفة الخدمة؟'), a: L('Cost depends on the service and the space. Contact us with the details and we will come back to you.', 'تختلف التكلفة حسب الخدمة والمكان. تواصل معنا بالتفاصيل وسنرد عليك.') },
  { q: L('Which number should I use?', 'أي رقم أستخدم؟'), a: L('Use the WhatsApp number for pest control and cleaning, and the housemaid line for home care services.', 'استخدم رقم واتساب لخدمات مكافحة الحشرات والتنظيف، وخط العمالة المنزلية لخدمات الرعاية المنزلية.') },
  { q: L('What can I book online?', 'ماذا يمكنني أن أحجز؟'), a: L('Pest control, drain, water tank, home, business, deep and steam cleaning, and hourly or live-in housemaids.', 'مكافحة الحشرات، وتنظيف المصارف وخزانات المياه والمنازل والمنشآت، والتنظيف العميق والبخاري، والعمالة المنزلية بالساعة أو المقيمة.') },
];

export const ui = {
  en: { home: 'Home', about: 'About Us', blog: 'Blog', contact: 'Contact Us', services: 'Services', book: 'Book a Service', quote: 'Request a Quote', whatsapp: 'WhatsApp us', call: 'Call', explore: 'Explore Our Services', learn: 'Learn more', bookNow: 'Book Your Service', menu: 'Menu', close: 'Close', lang: 'العربية', langLabel: 'Switch to Arabic',
    problem: 'The problem', solution: 'Our solution', scope: 'Service scope', benefits: 'Why AL RAYA', process: 'How it works', faq: 'Questions', related: 'Related services', reviews: 'Customer reviews',
    sendTitle: 'Send us a message', name: 'Your name', phone: 'Phone number', email: 'Email (optional)', service: 'Service', message: 'Message', send: 'Send message', sending: 'Sending…', sent: 'Thank you. Your message was sent and we will get back to you.', failed: 'We could not send your message. Please use WhatsApp or call us instead.', required: 'Please fill in this field.', invalidPhone: 'Enter a valid phone number.', business: 'Business inquiry', quoteLead: 'For businesses', other: 'Other',
    findUs: 'Find us', hours: 'Working hours', pestLine: 'Pest control & cleaning (WhatsApp)', generalLine: 'General', maidLine: 'Housemaid services', follow: 'Follow us', rights: 'All rights reserved.', breadcrumb: 'Breadcrumb', search: 'Search articles', noPosts: 'No articles yet. New guides will appear here soon.', readMore: 'Read article', latest: 'Latest articles', skip: 'Skip to content', wa: 'Chat on WhatsApp', related_articles: 'Related articles', share: 'Share', notFound: 'Page not found' },
  ar: { home: 'الرئيسية', about: 'من نحن', blog: 'المدونة', contact: 'تواصل معنا', services: 'خدماتنا', book: 'احجز خدمة', quote: 'اطلب عرض سعر', whatsapp: 'راسلنا على واتساب', call: 'اتصل', explore: 'اكتشف خدماتنا', learn: 'اعرف المزيد', bookNow: 'احجز خدمتك', menu: 'القائمة', close: 'إغلاق', lang: 'English', langLabel: 'التبديل إلى الإنجليزية',
    problem: 'المشكلة', solution: 'حلّنا', scope: 'نطاق الخدمة', benefits: 'لماذا الراية', process: 'كيف تتم الخدمة', faq: 'أسئلة شائعة', related: 'خدمات ذات صلة', reviews: 'آراء العملاء',
    sendTitle: 'أرسل لنا رسالة', name: 'الاسم', phone: 'رقم الهاتف', email: 'البريد الإلكتروني (اختياري)', service: 'الخدمة', message: 'الرسالة', send: 'إرسال الرسالة', sending: 'جارٍ الإرسال…', sent: 'شكرًا لك. تم إرسال رسالتك وسنتواصل معك.', failed: 'تعذّر إرسال رسالتك. يرجى التواصل عبر واتساب أو الاتصال بنا.', required: 'يرجى تعبئة هذا الحقل.', invalidPhone: 'أدخل رقم هاتف صحيحًا.', business: 'استفسار للشركات', quoteLead: 'للشركات', other: 'أخرى',
    findUs: 'موقعنا', hours: 'ساعات العمل', pestLine: 'مكافحة الحشرات والتنظيف (واتساب)', generalLine: 'عام', maidLine: 'خدمات العمالة المنزلية', follow: 'تابعنا', rights: 'جميع الحقوق محفوظة.', breadcrumb: 'مسار التنقل', search: 'ابحث في المقالات', noPosts: 'لا توجد مقالات بعد. ستظهر الأدلة الجديدة هنا قريبًا.', readMore: 'اقرأ المقال', latest: 'أحدث المقالات', skip: 'تخطَّ إلى المحتوى', wa: 'تحدث عبر واتساب', related_articles: 'مقالات ذات صلة', share: 'مشاركة', notFound: 'الصفحة غير موجودة' },
};
export type UiKey = keyof typeof ui.en;

export const brand = {
  tagline: L('Cleaner Spaces. Safer Living.', 'بيئات أنظف. حياة أكثر أمانًا.'),
  heroText: L('Professional pest control, cleaning and home care solutions designed to keep your spaces clean, protected and comfortable.', 'خدمات احترافية لمكافحة الحشرات والتنظيف والعمالة المنزلية، لنمنحك بيئة أكثر نظافة وأمانًا وراحة.'),
  motto: L('One brand. Three solutions.', 'علامة واحدة. ثلاثة حلول.'),
  pillars: L('We protect. We clean. We care.', 'نحمي. ننظّف. نعتني.'),
  trust: [L('Licensed services', 'خدمات مرخصة'), L('Professional team', 'فريق متخصص'), L('Residential & commercial', 'خدمات للأفراد والشركات'), L('Convenient booking', 'حجز سهل')],
  intro: L('More Than a Service. Complete Care for Your Space.', 'أكثر من مجرد خدمة.. عناية متكاملة لمكانك.'),
  introText: L('AL RAYA brings pest control, cleaning and home care together under one brand, so one call takes care of the whole space.', 'تجمع الراية مكافحة الحشرات والتنظيف والعمالة المنزلية تحت علامة واحدة، فمكالمة واحدة تكفي للعناية بمكانك كله.'),
  drainHead: L("Blocked Drains? We're Ready to Help.", 'انسداد المناهيل؟ الحل يبدأ مع الراية.'),
  drainItems: L('Drain cleaning|Blocked drain solutions|Sewer cleaning|Drainage maintenance cleaning, where offered', 'تنظيف المصارف|حلول انسداد المصارف|تنظيف شبكات الصرف|تنظيف الصيانة الدورية للصرف، حيثما تتوفر'),
  whyHead: L('Why Choose AL RAYA?', 'لماذا تختار الراية؟'),
  why: [
    { t: L('Integrated services', 'خدمات متكاملة'), d: L('Pest control, cleaning and home care from one brand.', 'مكافحة الحشرات والتنظيف والعمالة المنزلية من علامة واحدة.') },
    { t: L('Convenient service', 'خدمة مريحة'), d: L('Book by WhatsApp or phone, whichever suits you.', 'احجز عبر واتساب أو الهاتف، أيهما يناسبك.') },
    { t: L('Professional approach', 'أسلوب احترافي'), d: L('Clear communication about what you need and what we will do.', 'تواصل واضح حول ما تحتاجه وما سنقوم به.') },
    { t: L('Solutions for every space', 'حلول لكل مكان'), d: L('Homes, offices and commercial premises.', 'المنازل والمكاتب والمنشآت التجارية.') },
    { t: L('Customer-focused', 'اهتمام بالعميل'), d: L('Your space and your time come first.', 'مكانك ووقتك أولًا.') },
  ],
  journeyHead: L('Getting the Service You Need Is Simple.', 'الحصول على الخدمة المناسبة أصبح أسهل.'),
  reviewsHead: L('Trusted by Our Customers.', 'ثقة عملائنا هي أساس نجاحنا.'),
  finalHead: L('Ready for a Cleaner & Safer Space?', 'جاهز لمكان أكثر نظافة وأمانًا؟'),
  mission: L('To provide professional pest control, cleaning and home care solutions that help individuals and businesses maintain cleaner, safer and more comfortable environments through reliable service, quality execution and customer-focused care.', 'تقديم خدمات احترافية لمكافحة الحشرات والتنظيف والعمالة المنزلية، تساعد الأفراد والمنشآت على الحفاظ على بيئات أكثر نظافة وأمانًا وراحة، من خلال جودة الخدمة والاهتمام بالعميل وتوفير حلول عملية تلبي احتياجاته.'),
  vision: L("To become one of Qatar's trusted service brands in pest control, cleaning and home care, recognized for professional service, quality, reliability and customer care.", 'أن تصبح الراية واحدة من العلامات التجارية الموثوقة في قطر في مجال مكافحة الحشرات والتنظيف والعمالة المنزلية، وأن تتميز بجودة الخدمات والاحترافية والموثوقية والاهتمام بالعملاء.'),
  promise: L('We Care for Your Space, So You Can Enjoy Your Life.', 'نعتني بمكانك، لتستمتع بحياتك.'),
  values: [L('Protection', 'الحماية'), L('Cleanliness', 'النظافة'), L('Reliability', 'الموثوقية'), L('Professionalism', 'الاحترافية'), L('Care', 'العناية'), L('Quality', 'الجودة')],
};

export const meta = {
  home: L('AL RAYA | Pest Control, Cleaning & Home Care in Qatar', 'الراية | مكافحة الحشرات والتنظيف والعمالة المنزلية في قطر'),
  homeDesc: L('Pest control, cleaning and housemaid services in Qatar for homes and businesses. Book on WhatsApp.', 'مكافحة الحشرات والتنظيف والعمالة المنزلية في قطر للمنازل والمنشآت. احجز عبر واتساب.'),
};
