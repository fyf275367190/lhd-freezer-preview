/* ==========================================================================
   LHD Freezer — bilingual product catalogue (static, hash-routed)
   Data: catalog.js · Settings: config.js · Style: style.css
   ========================================================================== */

/* ---------------------------------------------------------------- text ---
   Every interface string lives here as [English, Arabic].
   ------------------------------------------------------------------------ */
const TXT = {
  'nav.home': ['Home', 'الرئيسية'],
  'nav.products': ['Products', 'المنتجات'],
  'nav.applications': ['Applications', 'الاستخدامات'],
  'nav.about': ['About us', 'من نحن'],
  'nav.cases': ['Project cases', 'المشاريع'],
  'nav.news': ['News', 'الأخبار'],
  'nav.contact': ['Contact us', 'اتصل بنا'],
  'nav.menu': ['Menu', 'القائمة'],
  'nav.close': ['Close', 'إغلاق'],
  'nav.allProducts': ['All products', 'كل المنتجات'],
  'nav.lang': ['Switch language', 'تغيير اللغة'],

  'brand.tag': ['Commercial refrigeration', 'التبريد التجاري'],
  'topbar.note': ['Commercial refrigeration equipment · export catalogue', 'معدات التبريد التجاري · كتالوج التصدير'],  'header.quote': ['Get a quote', 'اطلب عرض سعر'],
  'header.whatsapp': ['WhatsApp', 'واتساب'],

  'hero.eyebrow': ['Commercial refrigeration', 'التبريد التجاري'],
  'hero.title1': ['Cold chain equipment for', 'معدات سلسلة التبريد لكل'],
  'hero.title2': ['every aisle.', 'مساحة عرض.'],
  'hero.sub': [
    'Island freezers, chilled display counters and upright cabinets for supermarkets, butcheries, bakeries and ice cream shops — documented model by model.',
    'مجمدات جزيرية وواجهات عرض مبردة وخزائن عمودية للأسواق والملاحم والمخابز ومحلات الآيس كريم — موثقة طرازاً بطراز.'
  ],
  'hero.cta1': ['Explore products', 'تصفح المنتجات'],
  'hero.cta2': ['Request a quotation', 'اطلب عرض سعر'],
  'hero.catalog': ['Download catalogue', 'تحميل الكتالوج'],
  'hero.prev': ['Previous slide', 'الشريحة السابقة'],
  'hero.next': ['Next slide', 'الشريحة التالية'],
  'hero.slide': ['Slide', 'الشريحة'],
  'hero.slides': ['Featured equipment', 'معدات مختارة'],
  'stat.series': ['Product series', 'سلسلة منتجات'],
  'stat.models': ['Model entries', 'طراز مسجل'],
  'stat.categories': ['Equipment categories', 'فئة معدات'],
  'stat.languages': ['Languages', 'لغات'],

  'cats.eyebrow': ['Product range', 'نطاق المنتجات'],
  'cats.title': ['Equipment by category', 'المعدات حسب الفئة'],
  'cats.lead': [
    'Four families cover frozen aisles, fresh food counters and cold drinks.',
    'أربع عائلات تغطي ممرات المجمدات وواجهات الأغذية الطازجة والمشروبات الباردة.'
  ],
  'cats.link': ['View all products', 'عرض كل المنتجات'],
  'cats.count': ['series', 'سلسلة'],

  'selected.eyebrow': ['Catalogue', 'الكتالوج'],
  'selected.title': ['Selected equipment', 'معدات مختارة'],
  'selected.lead': [
    'A working sample of the range. Every card opens the full model list and the original specification table.',
    'عينة من المجموعة. كل بطاقة تفتح قائمة الطرازات الكاملة وجدول المواصفات الأصلي.'
  ],
  'selected.all': ['All', 'الكل'],
  'selected.link': ['Browse the catalogue', 'تصفح الكتالوج'],

  'apps.eyebrow': ['Applications', 'الاستخدامات'],
  'apps.title': ['Built around how you sell', 'مصممة حسب طريقة عرضك'],
  'apps.lead': [
    'Match the cabinet to the counter, the aisle or the back room.',
    'اختر الخزانة المناسبة للواجهة أو الممر أو غرفة التخزين.'
  ],
  'apps.cta': ['See the equipment', 'شاهد المعدات'],
  'apps.more': ['All applications', 'كل الاستخدامات'],

  'why.eyebrow': ['Why this catalogue', 'لماذا هذا الكتالوج'],
  'why.title': ['A range you can quote from', 'مجموعة يمكن الاعتماد عليها'],
  'why.lead': [
    'Practical detail for buyers, distributors and shop fitters.',
    'تفاصيل عملية للمشترين والموزعين ومجهزي المتاجر.'
  ],
  'why.1.title': ['18 series in one catalogue', '18 سلسلة في كتالوج واحد'],
  'why.1.text': [
    'From combination island freezers to glass-door air curtain cabinets.',
    'من المجمدات الجزيرية المركبة إلى خزائن الستائر الهوائية ذات الأبواب الزجاجية.'
  ],
  'why.2.title': ['Model-level data', 'بيانات لكل طراز'],
  'why.2.text': [
    'Every series lists its models, wattage and the original catalogue table.',
    'كل سلسلة تعرض طرازاتها وقدرتها الكهربائية وجدول الكتالوج الأصلي.'
  ],
  'why.3.title': ['English and Arabic', 'الإنجليزية والعربية'],
  'why.3.text': [
    'Product names, specifications and enquiries in both languages.',
    'أسماء المنتجات والمواصفات والاستفسارات بكلتا اللغتين.'
  ],
  'why.4.title': ['Direct supplier contact', 'تواصل مباشر مع المورد'],
  'why.4.text': [
    'One email or WhatsApp thread for quotations and technical questions.',
    'بريد إلكتروني أو واتساب واحد لعروض الأسعار والأسئلة الفنية.'
  ],

  'about.eyebrow': ['Company', 'الشركة'],
  'about.title': ['Two companies, one catalogue', 'شركتان وكتالوج واحد'],
  'about.body1': [
    'This catalogue brings together the commercial refrigeration we supply: island and chest freezers, upright cabinets, display counters and ice cream freezers.',
    'يجمع هذا الكتالوج معدات التبريد التجاري التي نوفرها: المجمدات الجزيرية والأفقية والخزائن العمودية وواجهات العرض ومجمدات الآيس كريم.'
  ],
  'about.body2': [
    'Each series is documented with its model list and original specification table, so buyers and distributors can quote from real data instead of a brochure summary.',
    'كل سلسلة موثقة بقائمة طرازاتها وجدول المواصفات الأصلي، ليتمكن المشترون والموزعون من الاعتماد على بيانات فعلية بدلاً من ملخص دعائي.'
  ],
  'about.link': ['More about us', 'المزيد عنا'],
  'about.badge': ['series documented', 'سلسلة موثقة'],

  'cta.title': ['Tell us what you need to keep cold.', 'أخبرنا بما تحتاج إلى تبريده.'],
  'cta.text': [
    'Send the models you are considering, the space available and your market. We will reply with a quotation.',
    'أرسل الطرازات التي تفكر فيها والمساحة المتاحة والسوق المستهدف، وسنعاود التواصل بعرض سعر.'
  ],
  'cta.quote': ['Request a quotation', 'اطلب عرض سعر'],
  'cta.contact': ['Contact details', 'بيانات التواصل'],

  'page.products.title': ['Products', 'المنتجات'],
  'page.products.lead': [
    'Eighteen series across four equipment categories. Filter by category or search a model number.',
    'ثماني عشرة سلسلة ضمن أربع فئات. صفِّ حسب الفئة أو ابحث برقم الطراز.'
  ],
  'page.applications.title': ['Applications', 'الاستخدامات'],
  'page.applications.lead': [
    'Pick the setting first, then the cabinet. Each application links to the series that fit it.',
    'ابدأ بمساحة الاستخدام ثم اختر الخزانة. كل استخدام يرتبط بالسلاسل المناسبة له.'
  ],
  'page.about.title': ['About us', 'من نحن'],
  'page.about.lead': [
    'Commercial refrigeration supplied by two companies, documented for export buyers.',
    'معدات تبريد تجاري توفرها شركتان، موثقة للمشترين من الخارج.'
  ],
  'page.news.title': ['News', 'الأخبار'],
  'page.news.lead': [
    'Company updates, new models and trade events.',
    'أخبار الشركة والطرازات الجديدة والمعارض.'
  ],
  'page.contact.title': ['Contact us', 'اتصل بنا'],
  'page.contact.lead': [
    'Send the models you are interested in, the space you have and the market you sell to.',
    'أرسل الطرازات التي تهمك والمساحة المتاحة والسوق الذي تبيع فيه.'
  ],
  'page.detail.overview': ['Overview', 'نظرة عامة'],

  'filter.all': ['All products', 'كل المنتجات'],
  'filter.search': ['Search product or model', 'ابحث بالمنتج أو الطراز'],
  'filter.results': ['series shown', 'سلسلة معروضة'],
  'filter.empty': ['No equipment matches that search.', 'لا توجد معدات مطابقة لهذا البحث.'],
  'filter.emptyHint': ['Try a model number such as SD-1850A, or clear the search.', 'جرّب رقم طراز مثل SD-1850A أو امسح البحث.'],

  'card.view': ['View models', 'عرض الطرازات'],
  'card.models': ['models', 'طراز'],

  'detail.models': ['Models and power', 'الطرازات والقدرة'],
  'detail.model': ['Model', 'الطراز'],
  'detail.power': ['Power (W)', 'القدرة (واط)'],
  'detail.spec': ['Original catalogue table', 'جدول الكتالوج الأصلي'],
  'detail.specNote': [
    'Reproduced from the printed catalogue, page',
    'منقول من الكتالوج المطبوع، صفحة'
  ],
  'detail.category': ['Category', 'الفئة'],
  'detail.count': ['Models', 'الطرازات'],
  'detail.range': ['Power range', 'نطاق القدرة'],
  'detail.quote': ['Request this model', 'اطلب هذا الطراز'],
  'detail.related': ['Related series', 'سلاسل ذات صلة'],
  'detail.back': ['All products', 'كل المنتجات'],

  'form.title': ['Request a quotation', 'اطلب عرض سعر'],
  'form.lead': [
    'Tell us the models, quantities and destination. We reply with price and lead time.',
    'أخبرنا بالطرازات والكميات ومكان التسليم، وسنرد بالسعر ومدة التوريد.'
  ],
  'form.company': ['Company', 'الشركة'],
  'form.name': ['Full name', 'الاسم الكامل'],
  'form.email': ['Email', 'البريد الإلكتروني'],
  'form.phone': ['Phone / WhatsApp', 'الهاتف / واتساب'],
  'form.country': ['Country', 'الدولة'],
  'form.product': ['Product series', 'سلسلة المنتج'],
  'form.model': ['Model', 'الطراز'],
  'form.message': ['Message', 'الرسالة'],
  'form.messagePlaceholder': [
    'Quantity, destination port, voltage and any custom requirements.',
    'الكمية وميناء الوصول والجهد وأي متطلبات خاصة.'
  ],
  'form.submit': ['Send inquiry', 'إرسال الاستفسار'],
  'form.required': ['Required', 'مطلوب'],
  'form.pending': [
    'This form is not connected to a mail service yet. Please send the same details to lisa@lhdfreezer.com or WhatsApp.',
    'هذا النموذج غير مرتبط بخدمة بريد بعد. يرجى إرسال البيانات نفسها إلى lisa@lhdfreezer.com أو واتساب.'
  ],
  'form.sending': ['Sending…', 'جارٍ الإرسال…'],
  'form.ok': ['Inquiry received. We will reply shortly.', 'تم استلام الاستفسار. سنرد قريباً.'],
  'form.fail': [
    'Delivery could not be confirmed. Please email lisa@lhdfreezer.com instead.',
    'تعذر تأكيد الإرسال. يرجى مراسلتنا على lisa@lhdfreezer.com.'
  ],
  'form.privacy': ['Your details are used only to answer this inquiry.', 'تُستخدم بياناتك للرد على هذا الاستفسار فقط.'],

  'contact.phone': ['Phone', 'الهاتف'],
  'contact.email': ['Email', 'البريد الإلكتروني'],
  'contact.whatsapp': ['WhatsApp', 'واتساب'],
  'contact.phoneHint': ['Call or message, English or Arabic.', 'اتصال أو رسالة، بالإنجليزية أو العربية.'],
  'contact.emailHint': ['Send drawings, quantities or a model list.', 'أرسل الرسومات أو الكميات أو قائمة الطرازات.'],
  'contact.whatsappHint': ['Fastest for quick questions.', 'الأسرع للأسئلة السريعة.'],
  'contact.companies': ['Companies behind this catalogue', 'الشركات وراء هذا الكتالوج'],

  'about.facts.series': ['Product series', 'سلسلة منتجات'],
  'about.facts.models': ['Model entries', 'طراز مسجل'],
  'about.facts.cats': ['Equipment categories', 'فئة معدات'],
  'about.facts.langs': ['Catalogue languages', 'لغة الكتالوج'],
  'about.companiesTitle': ['Companies behind this catalogue', 'الشركات وراء هذا الكتالوج'],
  'about.stepsTitle': ['How a quotation works', 'كيف يتم عرض السعر'],
  'step.1.title': ['Share your requirement', 'أرسل متطلباتك'],
  'step.1.text': [
    'The setting, the space, the products you want to display and the destination market.',
    'مكان الاستخدام والمساحة والمنتجات المراد عرضها والسوق المستهدف.'
  ],
  'step.2.title': ['Shortlist the models', 'اختيار الطرازات'],
  'step.2.text': [
    'We compare dimensions, power and door or lid options for each series.',
    'نقارن الأبعاد والقدرة وخيارات الأبواب أو الأغطية لكل سلسلة.'
  ],
  'step.3.title': ['Receive a quotation', 'استلم عرض السعر'],
  'step.3.text': [
    'Price, packing and lead time by email, with the specification table attached.',
    'السعر والتغليف ومدة التوريد بالبريد الإلكتروني مع جدول المواصفات.'
  ],

  'news.1.tag': ['Company news', 'أخبار الشركة'],
  'news.1.title': ['Company updates', 'مستجدات الشركة'],
  'news.1.text': ['Company announcements and catalogue updates.', 'إعلانات الشركة وتحديثات الكتالوج.'],
  'news.2.tag': ['Product updates', 'تحديثات المنتجات'],
  'news.2.title': ['New models', 'طرازات جديدة'],
  'news.2.text': ['New series, new sizes and revised specification tables.', 'سلاسل جديدة وأحجام جديدة وجداول مواصفات محدثة.'],
  'news.3.tag': ['Trade events', 'المعارض'],
  'news.3.title': ['Exhibitions and visits', 'المعارض والزيارات'],
  'news.3.text': ['Where to meet the team and see the equipment.', 'أين يمكن مقابلة الفريق ومشاهدة المعدات.'],
  'news.soon': ['Coming soon', 'قريباً'],
  'news.empty': [
    'Nothing has been published yet.',
    'لم يُنشر محتوى بعد.'
  ],

  'notfound.title': ['Page not found', 'الصفحة غير موجودة'],
  'notfound.text': ['The page you asked for does not exist.', 'الصفحة المطلوبة غير موجودة.'],
  'notfound.home': ['Back to home', 'العودة للرئيسية'],

  'footer.range': ['Product range', 'نطاق المنتجات'],
  'footer.company': ['Company', 'الشركة'],
  'footer.contact': ['Contact', 'التواصل'],
  'footer.blurb': [
    'Commercial refrigeration catalogue for retail, food service and convenience formats.',
    'كتالوج تبريد تجاري لمتاجر التجزئة والخدمات الغذائية ومتاجر التجزئة الصغيرة.'
  ],
  'footer.rights': ['All rights reserved.', 'جميع الحقوق محفوظة.'],
  'footer.note': ['Static catalogue site · English / Arabic', 'موقع كتالوج ثابت · الإنجليزية / العربية'],
  'social.pending': ['Social links to be added', 'روابط التواصل ستضاف لاحقاً']
};

/* ------------------------------------------------------------- catalogue --- */
const CATS = {
  island: {
    name: ['Island & chest freezers', 'المجمدات الجزيرية والأفقية'],
    desc: [
      'Combination islands, horizontal freezers and deep island units.',
      'مجمدات جزيرية مركبة وأفقية ووحدات جزيرية عميقة.'
    ]
  },
  upright: {
    name: ['Upright cabinets', 'الخزائن العمودية'],
    desc: [
      'Upright freezers, beverage cabinets and air curtain units.',
      'مجمدات عمودية وخزائن مشروبات وستائر هوائية.'
    ]
  },
  counter: {
    name: ['Display counters', 'واجهات العرض'],
    desc: [
      'Fresh meat, cake and delicatessen counters.',
      'واجهات عرض للحوم الطازجة والكعك والأطعمة الجاهزة.'
    ]
  },
  stainless: {
    name: ['Stainless steel refrigeration', 'معدات التبريد من الفولاذ المقاوم للصدأ'],
    desc: [
      'Stainless steel cabinets and refrigerated workbenches.',
      'خزائن وطاولات عمل مبردة من الفولاذ المقاوم للصدأ.'
    ]
  },
  ice: {
    name: ['Ice cream freezers', 'مجمدات الآيس كريم'],
    desc: [
      'Scooping and display freezers for ice cream and frozen dessert.',
      'مجمدات عرض وسحب للآيس كريم والحلويات المجمدة.'
    ]
  }
};

const APPS = [
  {
    group: 'island',
    page: 4,
    title: ['Supermarkets & convenience stores', 'الأسواق والمتاجر الصغيرة'],
    text: [
      'Island freezers and air curtain cabinets for frozen aisles and chilled shelves.',
      'مجمدات جزيرية وخزائن ستائر هوائية لممرات المجمدات والأرفف المبردة.'
    ]
  },
  {
    group: 'counter',
    page: 6,
    title: ['Butcheries & fresh food counters', 'الملاحم وأقسام الأغذية الطازجة'],
    text: [
      'Meat cabinets and freshness coolers with glass lids and front access.',
      'خزائن لحوم وثلاجات حفظ بأغطية زجاجية وفتح أمامي.'
    ]
  },
  {
    group: 'counter',
    page: 15,
    title: ['Bakeries & cake shops', 'المخابز ومتاجر الكعك'],
    text: [
      'Curved and right-angle cake displays for patisseries and coffee shops.',
      'واجهات كعك منحنية وقائمة الزوايا للمخابز ومحلات القهوة.'
    ]
  },
  {
    group: 'ice',
    page: 20,
    title: ['Ice cream & frozen dessert', 'الآيس كريم والحلويات المجمدة'],
    text: [
      'Scooping cabinets and horizontal display freezers for parlours and kiosks.',
      'خزائن سحب ومجمدات عرض أفقية لمحلات الآيس كريم والأكشاك.'
    ]
  }
];

/* ------------------------------------------------------------------ icons --- */
const ICON = {
  arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  phone: '<path d="M21 16.8v2.7a2 2 0 0 1-2.2 2 19.7 19.7 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.7 19.7 0 0 1 1.1 3.8 2 2 0 0 1 3.1 1.6h2.7a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L6.8 9.4a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  mail: '<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>',
  whatsapp: '<path d="M21 11.6a8.6 8.6 0 0 1-12.8 7.5L3 20.9l1.9-5A8.6 8.6 0 1 1 21 11.6Z"/><path d="M8.8 8.7a4.6 4.6 0 0 0 5.7 5.6l.9-1.5-2-1-.9.8a3 3 0 0 1-2-2l.8-1-1-1.9-1.5.9Z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3.5 12.5 8.5 4.7 8.5-4.7"/><path d="m3.5 16.8 8.5 4.7 8.5-4.7"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  chat: '<path d="M21 11.6a8.4 8.4 0 0 1-9 8.4 8.7 8.7 0 0 1-3.6-.9L3 20.9l1.4-4.1A8.4 8.4 0 1 1 21 11.6Z"/>',
  pin: '<path d="M20 10c0 5.5-8 12-8 12s-8-6.5-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  factory: '<path d="M3 20.5h18M4 20.5V9.5l6 4v-4l6 4v-4l4 2.6v8.4"/><path d="M8 20.5v-3M12 20.5v-3M16 20.5v-3"/>',
  box: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
  facebook: '<path d="M14.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5H18V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H9v3h2.6V21"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7.5 10v7M7.5 7.2v.1M11.5 17v-4a2.5 2.5 0 0 1 5 0v4"/>',
  youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10.5 9.5 5 2.5-5 2.5z"/>'
};

const svg = (name) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name] || ''}</svg>`;

/* ------------------------------------------------------------- utilities --- */
const state = { lang: 0, route: 'home', item: '', group: '' };

const t = (key) => (TXT[key] ? TXT[key][state.lang] : key);
const isRTL = () => state.lang === 1;
const onGroup = (g) => products.filter((p) => p.group === g);
const groupCount = (g) => onGroup(g).length;
const modelCount = (p) => p.models.length;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const productId = (p) => String(p.id ?? p.page);
const byProductId = (id) => products.find((p) => productId(p) === String(id));
const specsPending = () => isRTL() ? 'المواصفات متاحة عند الاستفسار' : 'Specifications on request';

const frontend = window.lhdFrontend;
const url = (page = 'home', item = '') => {
  const base = frontend.article && page !== 'article' ? frontend.catalogueUrl : '';
  return esc(base) + '#' + [state.lang ? 'ar' : 'en', page, item].filter(Boolean).join('/');
};
const postHref = (post) => esc(post.url) + (isRTL() ? '#ar/article' : '');

const langHref = (page, item) => '#' + [isRTL() ? 'en' : 'ar', page, item].filter(Boolean).join('/');

const totals = () => ({
  series: products.length,
  models: products.reduce((n, p) => n + p.models.length, 0),
  cats: Object.keys(CATS).length
});

/* --------------------------------------------------------------- partials --- */
function brandBlock(tag = true) {
  return `<a class="brand" href="${url('home')}" aria-label="LHD Freezer">
    <img class="brand__mark" src="${window.lhdFrontend.base}assets/client-logo.webp" alt="" width="52" height="52">
    <span>
      <span class="brand__name">LHD<b>FREEZER</b></span>
      ${tag ? `<span class="brand__tag">${t('brand.tag')}</span>` : ''}
    </span>
  </a>`;
}

function breadcrumb(items) {
  const parts = items.map(([label, href], i) => {
    const last = i === items.length - 1;
    return last
      ? `<span aria-current="page">${label}</span>`
      : `<a href="${href}">${label}</a>`;
  });
  return `<nav class="crumbs" aria-label="Breadcrumb">${parts.join(svg('chevron'))}</nav>`;
}

function productCard(p, index = 0, homeFeatured) {
  const models = p.models.map((m) => m.model);
  const shown = models.slice(0, 3).join(' · ') + (models.length > 3 ? ' …' : '');
  return `<div class="product" data-group="${p.group}"${homeFeatured === true ? ' data-featured' : homeFeatured === false ? ' hidden' : ''} data-reveal style="transition-delay:${Math.min(index, 6) * 45}ms">
    <a class="product__media" href="${url('product', productId(p))}" tabindex="-1" aria-hidden="true">
      <img src="${p.image}" alt="" loading="lazy" width="879" height="463">
    </a>
    <div class="product__body">
      <span class="product__cat">${CATS[p.group].name[state.lang]}</span>
      <h3><a href="${url('product', productId(p))}">${p.name[state.lang]}</a></h3>
      ${shown ? `<span class="product__models" dir="ltr">${shown}</span>` : ''}
      <span class="product__foot">
        <span>${t('card.view')}</span>
        <span class="product__count">${models.length ? modelCount(p) + ' ' + t('card.models') : specsPending()} ${svg('arrow')}</span>
      </span>
    </div>
  </div>`;
}

function catCard(key, index = 0) {
  const list = onGroup(key);
  const img = list[0] ? list[0].image : `${window.lhdFrontend.base}assets/hero.webp`;
  return `<a class="cat" href="${url('products', key)}" data-reveal style="transition-delay:${index * 60}ms">
    <img src="${img}" alt="" loading="lazy" width="879" height="463">
    <span class="cat__go">${svg('arrow')}</span>
    <span class="cat__body">
      <h3>${CATS[key].name[state.lang]}</h3>
      <span>${list.length} ${t('cats.count')}</span>
    </span>
  </a>`;
}

function appCard(app, index) {
  const p = byProductId(app.page);
  return `<a class="app" href="${url('product', app.page)}" data-reveal style="transition-delay:${index * 70}ms">
    <img src="${p.image}" alt="" loading="lazy" width="879" height="463">
    <span class="app__body">
      <span class="app__num">0${index + 1}</span>
      <h3>${app.title[state.lang]}</h3>
      <p>${app.text[state.lang]}</p>
      <span class="app__cta">${t('apps.cta')} ${svg('arrow')}</span>
    </span>
  </a>`;
}

function sectionHead(eyebrowKey, titleKey, leadKey, link) {
  return `<div class="section__head">
    <div>
      <p class="eyebrow">${t(eyebrowKey)}</p>
      <h2>${t(titleKey)}</h2>
      ${leadKey ? `<p class="lead">${t(leadKey)}</p>` : ''}
    </div>
    ${link || ''}
  </div>`;
}

function inquiryForm(selectedProduct) {
  const list = products
    .map((p) => `<option value="${productId(p)}" ${selectedProduct === p ? 'selected' : ''}>${p.name[state.lang]}</option>`)
    .join('');
  const models = selectedProduct
    ? `<input type="hidden" name="product" value="${productId(selectedProduct)}">
      ${selectedProduct.models.length ? `<div class="field"><label for="f-model">${t('form.model')}</label>
        <select id="f-model" name="model">${selectedProduct.models.map((m) => `<option>${m.model}</option>`).join('')}</select>
      </div>` : ''}`
    : '';
  return `<form class="inquiry-form" novalidate>
    <div class="field">
      <label for="f-company">${t('form.company')}</label>
      <input id="f-company" name="company" type="text" maxlength="160" autocomplete="organization">
    </div>
    <div class="field">
      <label for="f-name">${t('form.name')} <span class="req">*</span></label>
      <input id="f-name" name="name" type="text" maxlength="120" autocomplete="name" required>
    </div>
    <div class="field">
      <label for="f-email">${t('form.email')} <span class="req">*</span></label>
      <input id="f-email" name="email" type="email" maxlength="160" autocomplete="email" required>
    </div>
    <div class="field">
      <label for="f-phone">${t('form.phone')}</label>
      <input id="f-phone" name="phone" type="tel" maxlength="40" autocomplete="tel" dir="ltr">
    </div>
    <div class="field">
      <label for="f-country">${t('form.country')}</label>
      <input id="f-country" name="country" type="text" maxlength="80" autocomplete="country-name">
    </div>
    ${models || `<div class="field">
      <label for="f-product">${t('form.product')}</label>
      <select id="f-product" name="product">${list}</select>
    </div>`}
    <div class="field field--full">
      <label for="f-message">${t('form.message')} <span class="req">*</span></label>
      <textarea id="f-message" name="message" rows="4" maxlength="4000" required placeholder="${t('form.messagePlaceholder')}"></textarea>
    </div>
    <p class="form__status" role="status" aria-live="polite"></p>
    <div class="form__foot">
      <button class="btn btn--primary" type="submit">${t('form.submit')} ${svg('arrow')}</button>
      <span class="form__note">${noteText()}</span>
    </div>
  </form>`;
}

function noteText() {
  if (config.inquiryEndpoint) return t('form.privacy');
  if (config.inquiryNote === false) return t('form.privacy');
  return config.inquiryNote || t('form.pending');
}

/* ------------------------------------------------------------------ views --- */
function slideHref(path) {
  const [page, item = ''] = String(path || 'products').split('/');
  return url(page, item);
}

function heroHtml(tot) {
  const fallback = {
    image: `${window.lhdFrontend.base}assets/hero.webp`,
    eyebrow: TXT['hero.eyebrow'],
    title: TXT['hero.title1'],
    accent: TXT['hero.title2'],
    text: TXT['hero.sub'],
    cta: TXT['hero.cta1'],
    link: 'products'
  };
  const slides = Array.isArray(config.heroSlides) && config.heroSlides.length ? config.heroSlides : [fallback];
  const many = slides.length > 1;

  const slideMarkup = slides.map((s, i) => {
    const tag = i === 0 ? 'h1' : 'h2';
    const cls = i === 0 ? '' : ' class="hero__title"';
    return `<article class="hero-slide ${i === 0 ? 'is-active' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} / ${slides.length}" aria-hidden="${i !== 0}" ${i !== 0 ? 'inert' : ''}>
      <div class="hero__media">
        <img src="${s.image}" alt="" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} width="1440" height="800">
      </div>
      <div class="hero__body">
        <div class="wrap">
          <div class="hero__content">
            <p class="eyebrow">${s.eyebrow[state.lang]}</p>
            <${tag}${cls}>${s.title[state.lang]} <em>${s.accent[state.lang]}</em></${tag}>
            <p class="hero__sub">${s.text[state.lang]}</p>
            <div class="hero__actions">
              <a class="btn btn--ice" href="${slideHref(s.link)}">${s.cta[state.lang]} ${svg('arrow')}</a>
              <a class="btn btn--ghost-light" href="${url('contact')}">${t('hero.cta2')}</a>
              ${config.catalogue ? `<a class="btn btn--ghost-light" href="${config.catalogue}" download>${svg('file')} ${t('hero.catalog')}</a>` : ''}
            </div>
          </div>
        </div>
      </div>
    </article>`;
  }).join('');

  const nav = many ? `<div class="hero__nav">
      <div class="hero__dots" role="tablist" aria-label="${t('hero.slides')}">
        ${slides.map((_, i) => `<button class="hero__dot ${i === 0 ? 'is-active' : ''}" type="button" role="tab" aria-selected="${i === 0}" aria-label="${t('hero.slide')} ${i + 1}" data-dot="${i}"></button>`).join('')}
      </div>
    </div>` : '';

  return `<section class="hero" aria-roledescription="carousel" aria-label="${t('hero.slides')}">
    <div class="hero__stage">
      ${slideMarkup}
      ${nav}
    </div>
    <div class="hero__bar">
      <div class="wrap hero__stats">
        <div class="stat"><strong>${tot.series}</strong><span>${t('stat.series')}</span></div>
        <div class="stat"><strong>${tot.models}</strong><span>${t('stat.models')}</span></div>
        <div class="stat"><strong>${tot.cats}</strong><span>${t('stat.categories')}</span></div>
        <div class="stat"><strong>2</strong><span>${t('stat.languages')}</span></div>
      </div>
    </div>
  </section>`;
}

function viewHome() {
  const tot = totals();
  const featured = [4, 11, 15, 18, 6, 20, 21, 14].map(byProductId).filter(Boolean);
  const homeProducts = [...featured, ...products.filter((p) => !featured.includes(p))];

  return `
  ${heroHtml(tot)}

  <section class="section">
    <div class="wrap">
      ${sectionHead('cats.eyebrow', 'cats.title', 'cats.lead',
        `<a class="btn btn--ghost btn--sm" href="${url('products')}">${t('cats.link')} ${svg('arrow')}</a>`)}
      <div class="cats">
        ${Object.keys(CATS).map((key, i) => catCard(key, i)).join('')}
      </div>
    </div>
  </section>

  <section class="section section--mist">
    <div class="wrap">
      ${sectionHead('selected.eyebrow', 'selected.title', 'selected.lead',
        `<a class="link-arrow" href="${url('products')}">${t('selected.link')} ${svg('arrow')}</a>`)}
      <div class="tabs" role="tablist" aria-label="${t('selected.title')}">
        <button class="tab" role="tab" aria-selected="true" data-tab="all">${t('selected.all')}</button>
        ${Object.keys(CATS).map((key) => `<button class="tab" role="tab" aria-selected="false" data-tab="${key}">${CATS[key].name[state.lang]}</button>`).join('')}
      </div>
      <div class="products" id="selected-grid" style="margin-top:26px">
        ${homeProducts.map((p, i) => productCard(p, i, featured.includes(p))).join('')}
      </div>
    </div>
  </section>

  <section class="section section--ink">
    <div class="wrap">
      ${sectionHead('apps.eyebrow', 'apps.title', 'apps.lead',
        `<a class="link-arrow" href="${url('applications')}" style="color:#fff;border-color:transparent">${t('apps.more')} ${svg('arrow')}</a>`)}
      <div class="apps">
        ${APPS.map((app, i) => appCard(app, i)).join('')}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      ${sectionHead('why.eyebrow', 'why.title', 'why.lead', '')}
      <div class="features">
        ${[1, 2, 3, 4].map((n) => `
          <div class="feature" data-reveal style="transition-delay:${(n - 1) * 60}ms">
            <span class="feature__num">0${n}</span>
            <h3>${t('why.' + n + '.title')}</h3>
            <p>${t('why.' + n + '.text')}</p>
          </div>`).join('')}
      </div>
    </div>
  </section>

  <section class="section section--mist">
    <div class="wrap split">
      <figure class="split__media" data-reveal style="margin:0">
        <img src="${window.lhdFrontend.base}assets/factory-interior.webp" alt="${isRTL() ? 'داخل المصنع' : 'Factory interior'}" loading="lazy" width="1190" height="676">
        <span class="split__badge">
          <span><strong>${tot.series}</strong><span>${t('about.badge')}</span></span>
        </span>
      </figure>
      <div>
        <p class="eyebrow">${t('about.eyebrow')}</p>
        <h2>${t('about.title')}</h2>
        <p class="lead">${t('about.body1')}</p>
        <p class="lead" style="margin-top:12px">${t('about.body2')}</p>
        <ul class="company-list">
          ${config.companies.map((c) => `<li>${svg('check')}<bdi>${esc(c[isRTL() ? 'ar' : 'en'])}</bdi></li>`).join('')}
        </ul>
        <div class="split__actions">
          <a class="btn btn--primary" href="${url('about')}">${t('about.link')} ${svg('arrow')}</a>
        </div>
      </div>
    </div>
  </section>

  ${latestStories()}

  <section class="section section--tight">
    <div class="wrap">
      <div class="cta">
        <div>
          <h2>${t('cta.title')}</h2>
          <p>${t('cta.text')}</p>
        </div>
        <div class="cta__actions">
          <a class="btn btn--ice" href="${url('contact')}">${t('cta.quote')} ${svg('arrow')}</a>
          <a class="btn btn--ghost-light" href="${esc(config.whatsapp)}" target="_blank" rel="noopener">${svg('whatsapp')} ${t('header.whatsapp')}</a>
        </div>
      </div>
    </div>
  </section>`;
}

function viewProducts(groupKey) {
  const filtered = groupKey && CATS[groupKey] ? onGroup(groupKey) : products;
  const title = groupKey && CATS[groupKey] ? CATS[groupKey].name[state.lang] : t('page.products.title');
  const lead = groupKey && CATS[groupKey] ? CATS[groupKey].desc[state.lang] : t('page.products.lead');

  return `
  <section class="page-hero">
    <div class="wrap">
      ${breadcrumb([[t('nav.home'), url('home')], [t('nav.products'), url('products')], ...(groupKey && CATS[groupKey] ? [[CATS[groupKey].name[state.lang], url('products', groupKey)]] : [])])}
      <h1>${title}</h1>
      <p>${lead}</p>
      <span class="count">${filtered.length} ${t('filter.results')} · ${filtered.reduce((n, p) => n + p.models.length, 0)} ${t('card.models')}</span>
    </div>
  </section>

  <div class="toolbar">
    <div class="wrap toolbar__inner">
      <div class="tabs" role="tablist" aria-label="${t('page.products.title')}">
        <a class="tab" role="tab" aria-selected="${!groupKey}" href="${url('products')}">${t('filter.all')}</a>
        ${Object.keys(CATS).map((key) => `<a class="tab" role="tab" aria-selected="${groupKey === key}" href="${url('products', key)}">${CATS[key].name[state.lang]}</a>`).join('')}
      </div>
      <label class="search">
        <span class="sr-only">${t('filter.search')}</span>
        ${svg('search')}
        <input type="search" id="catalog-search" placeholder="${t('filter.search')}" autocomplete="off">
      </label>
    </div>
  </div>

  <section class="section">
    <div class="wrap">
      <div class="products" id="catalog-grid">${filtered.map((p, i) => productCard(p, i)).join('')}</div>
      <p class="results-meta" id="catalog-meta" hidden></p>
      <div id="catalog-empty" hidden style="padding:56px 0;text-align:center">
        <h3 style="font-size:20px">${t('filter.empty')}</h3>
        <p class="lead" style="margin:10px auto 0">${t('filter.emptyHint')}</p>
      </div>
    </div>
  </section>`;
}

const productVideos = {
  7: 'product-video-7.mp4',
  8: 'product-video-8.mp4',
  10: 'product-video-10.mp4',
  11: 'product-video-11.mp4',
  14: 'product-video-14.mp4',
  17: 'product-video-17.mp4'
};

function mediaVideo(file, poster, label) {
  return `<video controls playsinline preload="none" poster="${poster}" aria-label="${esc(label)}">
    <source src="${window.lhdFrontend.base}assets/${file}" type="video/mp4">
    <a href="${window.lhdFrontend.base}assets/${file}">${esc(label)}</a>
  </video>`;
}

function viewProduct(p) {
  const powers = p.models.map((m) => m.watts);
  const min = powers.length ? Math.min(...powers) : null;
  const max = powers.length ? Math.max(...powers) : null;
  const related = onGroup(p.group).filter((x) => x !== p).slice(0, 3);

  return `
  <section class="page-hero">
    <div class="wrap">
      ${breadcrumb([[t('nav.home'), url('home')], [t('nav.products'), url('products')], [CATS[p.group].name[state.lang], url('products', p.group)], [p.name[state.lang], '']])}
      <h1>${p.name[state.lang]}</h1>
      <p>${CATS[p.group].desc[state.lang]}</p>
    </div>
  </section>

  <section class="section section--detail">
    <div class="wrap detail">
      <figure class="detail__media" data-reveal>
        <img src="${p.image}" alt="${p.name[state.lang]}" width="879" height="463">
        ${p.gallery?.length ? `<div class="product-gallery" aria-label="${isRTL() ? 'صور إضافية' : 'Additional product photos'}">
          ${p.gallery.map((image, index) => `<a href="${image}" target="_blank" rel="noopener">
            <img src="${image}" alt="${p.name[state.lang]} · ${isRTL() ? 'صورة' : 'Photo'} ${index + 2}" loading="lazy">
          </a>`).join('')}
        </div>` : ''}
        ${p.spec ? `<figcaption>${t('detail.specNote')} ${p.page}</figcaption>` : ''}
      </figure>
      <div>
        <p class="eyebrow">${CATS[p.group].name[state.lang]}</p>
        <p class="lead" style="margin-top:14px">${CATS[p.group].desc[state.lang]}</p>
${powers.length ? `        <dl class="meta-grid">
          <div><dt>${t('detail.category')}</dt><dd>${CATS[p.group].name[state.lang]}</dd></div>
          <div><dt>${t('detail.count')}</dt><dd>${p.models.length}</dd></div>
          <div><dt>${t('detail.range')}</dt><dd dir="ltr">${min === max ? min : min + '–' + max} W</dd></div>
        </dl>` : `<p class="empty-note">${specsPending()}</p>`}
        <div class="detail__actions">
          <button class="btn btn--primary" type="button" data-scroll="inquiry">${t('detail.quote')} ${svg('arrow')}</button>
          <a class="btn btn--ghost" href="${esc(config.whatsapp)}" target="_blank" rel="noopener">${svg('whatsapp')} ${t('header.whatsapp')}</a>
        </div>
      </div>
    </div>
  </section>

  ${p.spec ? `
  <section class="section section--mist section--tight">
    <div class="wrap">
      <div class="detail" style="grid-template-columns:1.06fr .94fr">
        <div>
          <div class="block-title">
            <h2>${t('detail.models')}</h2>
            <span>${p.models.length} ${t('card.models')}</span>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>${t('detail.model')}</th><th>${t('detail.power')}</th></tr></thead>
              <tbody>
                ${p.models.map((m) => `<tr><td class="model" dir="ltr">${m.model}</td><td class="num">${m.watts}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <div class="block-title">
            <h2>${t('detail.spec')}</h2>
            <span>${t('detail.specNote')} ${p.page}</span>
          </div>
          <figure class="spec-figure">
            <img src="${p.spec}" alt="${p.name[state.lang]} — ${t('detail.spec')}" loading="lazy">
          </figure>
        </div>
      </div>
    </div>
  </section>` : ''}

  ${productVideos[p.page] ? `
  <section class="section section--tight">
    <div class="wrap media-video-single">
      <h2>${isRTL() ? 'فيديو المنتج' : 'Product video'}</h2>
      ${mediaVideo(productVideos[p.page], p.image, p.name[state.lang])}
    </div>
  </section>` : ''}

  <section class="section" id="inquiry">
    <div class="wrap inquiry">
      <div class="inquiry__aside">
        <p class="eyebrow">${t('nav.contact')}</p>
        <h2>${t('form.title')}</h2>
        <p class="lead">${t('form.lead')}</p>
        <div class="contact-mini">
          <a href="mailto:${esc(config.email)}">${svg('mail')}<bdi>${esc(config.email)}</bdi></a>
          <a href="tel:${esc(config.phone)}">${svg('phone')}<bdi dir="ltr">${esc(config.phone)}</bdi></a>
          <a href="${esc(config.whatsapp)}" target="_blank" rel="noopener">${svg('whatsapp')}WhatsApp</a>
        </div>
      </div>
      ${inquiryForm(p)}
    </div>
  </section>

  ${related.length ? `
  <section class="section section--mist">
    <div class="wrap">
      <div class="section__head">
        <div><p class="eyebrow">${t('detail.related')}</p><h2>${CATS[p.group].name[state.lang]}</h2></div>
        <a class="link-arrow" href="${url('products', p.group)}">${t('nav.allProducts')} ${svg('arrow')}</a>
      </div>
      <div class="products">${related.map((r, i) => productCard(r, i)).join('')}</div>
    </div>
  </section>` : ''}`;
}

function viewApplications() {
  return `
  <section class="page-hero">
    <div class="wrap">
      ${breadcrumb([[t('nav.home'), url('home')], [t('nav.applications'), url('applications')]])}
      <h1>${t('page.applications.title')}</h1>
      <p>${t('page.applications.lead')}</p>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="apps">
        ${APPS.map((app, i) => appCard(app, i)).join('')}
      </div>
    </div>
  </section>

  <section class="section section--mist section--tight">
    <div class="wrap">
      <div class="cta" style="background:linear-gradient(120deg,#0a2836,#0d4059)">
        <div><h2>${t('cta.title')}</h2><p>${t('cta.text')}</p></div>
        <div class="cta__actions">
          <a class="btn btn--ice" href="${url('contact')}">${t('cta.quote')} ${svg('arrow')}</a>
        </div>
      </div>
    </div>
  </section>`;
}

const factoryPhotos = [
  ['factory-line.webp', 'Production floor', 'صالة الإنتاج'],
  ['factory-assembly.webp', 'Cabinet assembly', 'تجميع الخزائن'],
  ['factory-showroom.webp', 'Equipment showroom', 'صالة عرض المعدات'],
  ['factory-crate.webp', 'Crated equipment', 'معدات معبأة في صندوق خشبي'],
  ['factory-dispatch.webp', 'Container dispatch', 'شحن الحاويات']
];

function aboutMedia() {
  const assets = window.lhdFrontend.base + 'assets/';
  const company = isRTL() ? 'فيديو تعريفي بالشركة' : 'Company introduction';
  const loading = isRTL() ? 'تحميل الحاوية' : 'Container loading';
  return `
    <section class="section section--mist" id="factory">
      <div class="wrap">
        <div class="section__head"><h2>${isRTL() ? 'جولة في المصنع' : 'Inside the factory'}</h2></div>
        <div class="company-videos">
          <figure><figcaption>${company}</figcaption>${mediaVideo('company-intro.mp4', assets + 'factory-entrance.webp', company)}</figure>
          <figure><figcaption>${loading}</figcaption>${mediaVideo('factory-loading.mp4', assets + 'factory-dispatch.webp', loading)}</figure>
        </div>
        <div class="factory-gallery">
          ${factoryPhotos.map(([file, en, ar]) => `<figure>
            <a href="${assets + file}" target="_blank" rel="noopener"><img src="${assets + file}" alt="${isRTL() ? ar : en}" loading="lazy"></a>
            <figcaption>${isRTL() ? ar : en}</figcaption>
          </figure>`).join('')}
        </div>
      </div>
    </section>
    <section class="section section--tight" id="certificates">
      <div class="wrap certificate">
        <div><h2>${isRTL() ? 'وثائق المطابقة والاختبار' : 'Compliance and test documents'}</h2>
        <p>${isRTL() ? 'شهادة مطابقة وتقرير اختبار IEC لطرازات المجمدات المدرجة في الوثيقتين.' : 'Certificate of Compliance and IEC test report for the freezer models listed in the documents.'}</p></div>
        <a href="${assets}certificates.webp" target="_blank" rel="noopener">
          <img src="${assets}certificates.webp" alt="${isRTL() ? 'شهادة المطابقة وتقرير اختبار IEC' : 'Certificate of Compliance and IEC test report'}" width="800" height="540" loading="lazy">
        </a>
      </div>
    </section>`;
}

function viewAbout() {
  const tot = totals();
  return `
  <section class="page-hero">
    <div class="wrap">
      ${breadcrumb([[t('nav.home'), url('home')], [t('nav.about'), url('about')]])}
      <h1>${t('page.about.title')}</h1>
      <p>${t('page.about.lead')}</p>
    </div>
  </section>

  <section class="section">
    <div class="wrap split">
      <div>
        <p class="eyebrow">${t('about.eyebrow')}</p>
        <h2>${t('about.title')}</h2>
        <p class="lead">${t('about.body1')}</p>
        <p class="lead" style="margin-top:12px">${t('about.body2')}</p>
        <div class="split__actions">
          <a class="btn btn--primary" href="${url('products')}">${t('hero.cta1')} ${svg('arrow')}</a>
          <a class="btn btn--ghost" href="${url('contact')}">${t('cta.contact')}</a>
        </div>
      </div>
      <figure class="split__media" style="margin:0" data-reveal>
        <img src="${window.lhdFrontend.base}assets/factory-entrance.webp" alt="${isRTL() ? 'واجهة المصنع' : 'Factory exterior'}" loading="lazy" width="879" height="463">
      </figure>
    </div>
  </section>

  ${aboutMedia()}

  <section class="section section--mist section--tight">
    <div class="wrap">
      <div class="facts">
        <div class="fact"><strong>${tot.series}</strong><span>${t('about.facts.series')}</span></div>
        <div class="fact"><strong>${tot.models}</strong><span>${t('about.facts.models')}</span></div>
        <div class="fact"><strong>${tot.cats}</strong><span>${t('about.facts.cats')}</span></div>
        <div class="fact"><strong>2</strong><span>${t('about.facts.langs')}</span></div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="section__head">
        <div><p class="eyebrow">${t('nav.about')}</p><h2>${t('about.companiesTitle')}</h2></div>
      </div>
      <div class="company-cards">
        ${config.companies.map((c, i) => `
          <div class="company-card">
            <span>0${i + 1}</span>
            <strong><bdi>${esc(c[isRTL() ? 'ar' : 'en'])}</bdi></strong>
          </div>`).join('')}
      </div>
    </div>
  </section>

  <section class="section section--mist">
    <div class="wrap">
      <div class="section__head">
        <div><p class="eyebrow">${t('nav.contact')}</p><h2>${t('about.stepsTitle')}</h2></div>
      </div>
      <div class="steps">
        ${[1, 2, 3].map((n) => `
          <div class="step">
            <span class="step__num">${n}</span>
            <h3>${t('step.' + n + '.title')}</h3>
            <p>${t('step.' + n + '.text')}</p>
          </div>`).join('')}
      </div>
    </div>
  </section>`;
}

function caseCards(posts, zoom = true) {
  const openPhoto = isRTL() ? 'تكبير الصورة' : 'View photo';
  const readCase = isRTL() ? 'تفاصيل المشروع' : 'View project';
  return posts.map((post) => `
    <article class="case-tile">
      ${post.image ? `<a class="case-tile__photo" href="${zoom ? esc(post.image) : postHref(post)}" ${zoom ? `data-case-photo="${esc(post.title)}"` : ''}>
        <img src="${esc(post.image)}" alt="${esc(post.title)}" loading="lazy">
        ${zoom ? `<span>${openPhoto}</span>` : ''}
      </a>` : ''}
      <div class="case-tile__caption">
        <h2><a href="${postHref(post)}">${esc(post.title)}</a></h2>
        <a class="link-arrow" href="${postHref(post)}">${readCase} ${svg('arrow')}</a>
      </div>
    </article>`).join('');
}

function dividePosts(posts) {
  const size = 12;
  const pages = Math.max(1, Math.ceil(posts.length / size));
  const requested = Number(state.item);
  const page = Number.isSafeInteger(requested) ? Math.min(pages, Math.max(1, requested)) : 1;
  return { entries: posts.slice((page - 1) * size, page * size), page, pages };
}

function articlePager(route, page, pages) {
  if (pages === 1) return '';
  return `<nav class="article-pager" aria-label="${isRTL() ? 'صفحات المقالات' : 'Article pages'}">
    ${page > 1 ? `<a class="btn btn--ghost" href="${url(route, page - 1)}">${isRTL() ? 'السابق' : 'Previous'}</a>` : ''}
    <span><bdi>${page} / ${pages}</bdi></span>
    ${page < pages ? `<a class="btn btn--ghost" href="${url(route, page + 1)}">${isRTL() ? 'التالي' : 'Next'}</a>` : ''}
  </nav>`;
}

function viewCases() {
  const heading = t('nav.cases');
  const openPhoto = isRTL() ? 'تكبير الصورة' : 'View photo';
  const { entries, page, pages } = dividePosts(frontend.cases);
  const cards = caseCards(entries);
  return `
    <section class="case-heading"><div class="wrap">
      ${breadcrumb([[t('nav.home'), url('home')], [heading, url('cases')]])}
      <h1>${heading}</h1>
    </div></section>
    <section class="section case-section"><div class="wrap">
      ${cards ? `<div class="case-gallery">${cards}</div>` : `<p class="empty-note">${t('news.empty')}</p>`}
      ${articlePager('cases', page, pages)}
    </div></section>
    <section class="section section--mist"><div class="wrap">
      <div class="section__head">
        <h2>${isRTL() ? 'حلول التبريد حسب الاستخدام' : 'Refrigeration by application'}</h2>
        <a class="link-arrow" href="${url('applications')}">${t('nav.applications')} ${svg('arrow')}</a>
      </div>
      <div class="apps">${APPS.map(appCard).join('')}</div>
    </div></section>
    <dialog class="case-photo-dialog" aria-label="${openPhoto}">
      <form method="dialog"><button type="submit" aria-label="${t('nav.close')}">${svg('close')}</button></form>
      <img alt="">
    </dialog>`;
}

function bindCasePhotos() {
  const dialog = document.querySelector('.case-photo-dialog');
  if (!dialog) return;
  const image = dialog.querySelector('img');
  document.querySelectorAll('[data-case-photo]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.dataset.casePhoto;
      dialog.showModal();
    });
  });
}

function newsCards(posts) {
  const action = isRTL() ? 'عرض التفاصيل' : 'Read more';
  return posts.map((post) => `
    <article class="news-card">
      <a class="news-card__link" href="${postHref(post)}">
        ${post.image ? `<div class="news-card__media"><img src="${esc(post.image)}" alt="" loading="lazy"></div>` : ''}
        <div class="news-card__body">
          <time datetime="${esc(post.date)}"><bdi>${esc(post.date)}</bdi></time>
          <h3>${esc(post.title)}</h3>
          ${post.summary ? `<p>${esc(post.summary)}</p>` : ''}
          <span class="news-card__action">${action} ${svg('arrow')}</span>
        </div>
      </a>
    </article>`).join('');
}

function latestStories() {
  const sections = [
    ['cases', 'case-gallery', (posts) => caseCards(posts, false)],
    ['news', 'news-grid', newsCards]
  ];
  return sections.map(([route, grid, cards]) => {
    const posts = frontend[route].slice(0, 3);
    if (!posts.length) return '';
    const heading = route === 'news'
      ? (isRTL() ? 'آخر الأخبار' : 'Latest news') : t('nav.cases');
    return `<section class="section section--tight"><div class="wrap">
      <div class="section__head">
        <h2>${heading}</h2>
        <a class="link-arrow" href="${url(route)}">${isRTL() ? 'عرض الكل' : 'View all'} ${svg('arrow')}</a>
      </div>
      <div class="${grid}">${cards(posts)}</div>
    </div></section>`;
  }).join('');
}

function viewArticles(route) {
  const heading = t('nav.' + route);
  const { entries, page, pages } = dividePosts(frontend[route]);
  const cards = newsCards(entries);
  return `
    <section class="page-hero"><div class="wrap">
      ${breadcrumb([[t('nav.home'), url('home')], [heading, url(route)]])}
      <h1>${heading}</h1>
    </div></section>
    <section class="section section--tight"><div class="wrap">
      ${cards ? `<div class="news-grid">${cards}</div>` : `<p class="empty-note">${t('news.empty')}</p>`}
      ${articlePager(route, page, pages)}
    </div></section>`;
}

function viewArticle(article) {
  const section = t('nav.' + article.section);
  const backLabel = isRTL() ? 'العودة إلى القائمة' : 'Back to ' + section.toLowerCase();
  return `
    <section class="article-heading"><div class="wrap">
      ${breadcrumb([[t('nav.home'), url('home')], [section, url(article.section)]])}
      <h1>${esc(article.title)}</h1>
      <time datetime="${esc(article.date)}"><bdi>${esc(article.date)}</bdi></time>
    </div></section>
    <article class="wrap article-detail">
      ${article.image ? `<img class="article-detail__cover" src="${esc(article.image)}" alt="">` : ''}
      <div class="article-detail__body" dir="auto">${article.body}</div>
      <div class="article-detail__actions">
        <a class="btn btn--ghost" href="${url(article.section)}">${backLabel}</a>
        <a class="btn btn--primary" href="${url('contact')}">${t('header.quote')}</a>
      </div>
    </article>`;
}

function viewContact() {
  return `
  <section class="page-hero">
    <div class="wrap">
      ${breadcrumb([[t('nav.home'), url('home')], [t('nav.contact'), url('contact')]])}
      <h1>${t('page.contact.title')}</h1>
      <p>${t('page.contact.lead')}</p>
    </div>
  </section>

  <section class="section section--tight">
    <div class="wrap">
      <div class="contact-cards">
        <a class="contact-card" href="tel:${esc(config.phone)}">
          ${svg('phone')}
          <h3>${t('contact.phone')}</h3>
          <p dir="ltr"><bdi>${esc(config.phone)}</bdi></p>
          <span>${t('contact.phoneHint')}</span>
        </a>
        <a class="contact-card" href="mailto:${esc(config.email)}">
          ${svg('mail')}
          <h3>${t('contact.email')}</h3>
          <p><bdi>${esc(config.email)}</bdi></p>
          <span>${t('contact.emailHint')}</span>
        </a>
        <a class="contact-card" href="${esc(config.whatsapp)}" target="_blank" rel="noopener">
          ${svg('whatsapp')}
          <h3>${t('contact.whatsapp')}</h3>
          <p dir="ltr"><bdi>${esc(config.whatsappPhone)}</bdi></p>
          <span>${t('contact.whatsappHint')}</span>
        </a>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap inquiry">
      <div class="inquiry__aside">
        <p class="eyebrow">${t('nav.contact')}</p>
        <h2>${t('form.title')}</h2>
        <p class="lead">${t('form.lead')}</p>
        <div class="company-list" style="margin-top:26px">
          ${config.companies.map((c) => `<li>${svg('factory')}<bdi>${esc(c[isRTL() ? 'ar' : 'en'])}</bdi></li>`).join('')}
        </div>
      </div>
      ${inquiryForm(null)}
    </div>
  </section>`;
}

function viewNotFound() {
  return `<section class="page-hero">
    <div class="wrap">
      <h1>${t('notfound.title')}</h1>
      <p>${t('notfound.text')}</p>
      <p style="margin-top:24px"><a class="btn btn--ice" href="${url('home')}">${t('notfound.home')}</a></p>
    </div>
  </section>`;
}

/* ----------------------------------------------------------- chrome html --- */
function megaHTML() {
  const promoFor = (key) => {
    const list = key ? onGroup(key) : products;
    const p = key ? list[0] : (products.find((x) => x.page === 11) || products[0]);
    const models = p.models.map((m) => m.model);
    const meta = models.length ? models[0] + (models.length > 1 ? ` +${models.length - 1}` : '') : specsPending();
    return { p, meta };
  };
  const base = promoFor('');
  const link = (key, label, count) => {
    const { p, meta } = promoFor(key);
    return `<a class="mega__link" href="${url('products', key)}" role="menuitem"
      data-promo-img="${p.image}" data-promo-name="${esc(p.name[state.lang])}"
      data-promo-meta="${esc(meta)}" data-promo-href="${url('product', productId(p))}">
      <strong>${label}</strong>
      <span>${count} ${t('cats.count')}</span>
    </a>`;
  };

  return `<div class="mega" role="menu">
    <div class="mega__links">
      ${Object.keys(CATS).map((key) => link(key, CATS[key].name[state.lang], groupCount(key))).join('')}
      ${link('', t('nav.allProducts'), products.length)}
    </div>
    <a class="mega__promo" href="${url('product', productId(base.p))}">
      <img src="${base.p.image}" alt="" loading="lazy" width="879" height="463">
      <strong>${base.p.name[state.lang]}</strong>
      <span dir="ltr">${base.meta}</span>
    </a>
  </div>`;
}

function navHTML() {
  const link = (route, labelKey, extra = '') => `
    <a class="nav__link" href="${url(route)}" ${(frontend.article?.section || state.route) === route ? 'aria-current="page"' : ''}>${t(labelKey)}${extra}</a>`;

  return `<nav class="nav" aria-label="Main">
    ${link('home', 'nav.home')}
    <div class="nav__item">
      <a class="nav__link" href="${url('products')}" ${['products', 'product'].includes(state.route) ? 'aria-current="page"' : ''}>
        ${t('nav.products')} <span class="chev">${svg('chevron')}</span>
      </a>
      ${megaHTML()}
    </div>
    ${link('applications', 'nav.applications')}
    ${link('about', 'nav.about')}
    ${link('news', 'nav.news')}
    ${link('cases', 'nav.cases')}
    ${link('contact', 'nav.contact')}
  </nav>`;
}

function drawerInnerHTML() {
  return `<div class="drawer__scrim" data-close></div>
    <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="${t('nav.menu')}">
      <div class="drawer__head">
        ${brandBlock(false)}
        <button class="drawer__close" type="button" data-close aria-label="${t('nav.close')}">${svg('close')}</button>
      </div>
      <a class="drawer__link" href="${langHref(state.route, state.item)}" hreflang="${isRTL() ? 'en' : 'ar'}" lang="${isRTL() ? 'en' : 'ar'}">
        <span class="drawer__lang">${svg('globe')}${isRTL() ? 'English' : 'العربية'}</span>
      </a>
      <a class="drawer__link" href="${url('home')}">${t('nav.home')}</a>
      <a class="drawer__link" href="${url('products')}">${t('nav.products')} ${svg('arrow')}</a>
      <div class="drawer__sub">
        ${Object.keys(CATS).map((key) => `<a href="${url('products', key)}">${CATS[key].name[state.lang]}</a>`).join('')}
      </div>
      <a class="drawer__link" href="${url('applications')}">${t('nav.applications')}</a>
      <a class="drawer__link" href="${url('about')}">${t('nav.about')}</a>
      <a class="drawer__link" href="${url('news')}">${t('nav.news')}</a>
      <a class="drawer__link" href="${url('cases')}">${t('nav.cases')}</a>
      <a class="drawer__link" href="${url('contact')}">${t('nav.contact')}</a>
      <div class="drawer__cta">
        <a class="btn btn--primary btn--block" href="${url('contact')}">${t('header.quote')}</a>
        <a class="btn btn--ghost btn--block" href="${esc(config.whatsapp)}" target="_blank" rel="noopener">${svg('whatsapp')} WhatsApp</a>
      </div>
      <div class="drawer__contact">
        <a href="mailto:${esc(config.email)}"><bdi>${esc(config.email)}</bdi></a>
        <a href="tel:${esc(config.phone)}"><bdi dir="ltr">${esc(config.phone)}</bdi></a>
      </div>
    </div>`;
}

function headerHTML() {
  return `<div class="header__inner wrap">
    ${brandBlock()}
    ${navHTML()}
    <div class="header__actions">
      <a class="lang-pill" href="${langHref(state.route, state.item)}" hreflang="${isRTL() ? 'en' : 'ar'}" lang="${isRTL() ? 'en' : 'ar'}" aria-label="${t('nav.lang')}">
        ${svg('globe')}<span>${isRTL() ? 'English' : 'العربية'}</span>
      </a>
      <a class="header__wa" href="${esc(config.whatsapp)}" target="_blank" rel="noopener">${svg('whatsapp')}<span>${t('header.whatsapp')}</span></a>
      <a class="btn btn--primary btn--sm header__quote" href="${url('contact')}">${t('header.quote')}</a>
      <button class="menu-btn" type="button" aria-label="${t('nav.menu')}" aria-expanded="false" aria-controls="drawer">${svg('menu')}</button>
    </div>
  </div>`;
}

function socialIcon(name) {
  return svg(name.toLowerCase());
}

function footerHTML() {
  const socials = Object.entries(config.socials).filter(([, v]) => v);
  const socialsHTML = socials.length
    ? `<div class="socials">${socials.map(([k, v]) => `<a href="${esc(v)}" target="_blank" rel="noopener" aria-label="${k}">${socialIcon(k)}</a>`).join('')}</div>`
    : '';

  return `<div class="wrap">
    <div class="footer__top">
      <div class="footer__brand">
        ${brandBlock()}
        <p>${t('footer.blurb')}</p>
        <div class="footer__companies">
          ${config.companies.map((c) => `<bdi>${esc(c[isRTL() ? 'ar' : 'en'])}</bdi>`).join('')}
        </div>
      </div>
      <div>
        <h4>${t('footer.range')}</h4>
        <nav class="footer__list">
          ${Object.keys(CATS).map((key) => `<a href="${url('products', key)}">${CATS[key].name[state.lang]}</a>`).join('')}
          <a href="${url('products')}">${t('nav.allProducts')}</a>
        </nav>
      </div>
      <div>
        <h4>${t('footer.company')}</h4>
        <nav class="footer__list">
          <a href="${url('about')}">${t('nav.about')}</a>
          <a href="${url('applications')}">${t('nav.applications')}</a>
          <a href="${url('news')}">${t('nav.news')}</a>
          <a href="${url('cases')}">${t('nav.cases')}</a>
          <a href="${url('contact')}">${t('nav.contact')}</a>
        </nav>
      </div>
      <div>
        <h4>${t('footer.contact')}</h4>
        <div class="footer__contact">
          <a href="tel:${esc(config.phone)}">${svg('phone')}<bdi dir="ltr">${esc(config.phone)}</bdi></a>
          <a href="mailto:${esc(config.email)}">${svg('mail')}<bdi>${esc(config.email)}</bdi></a>
          <a href="${esc(config.whatsapp)}" target="_blank" rel="noopener">${svg('whatsapp')}WhatsApp</a>
        </div>
        ${socialsHTML}
      </div>
    </div>
    <div class="footer__bottom">
      <span>© <span id="year"></span> LHD Freezer. ${t('footer.rights')}</span>
      <span>${t('footer.note')}</span>
    </div>
  </div>`;
}

/* -------------------------------------------------------------- behaviour --- */
function bindTabs() {
  const tabs = document.querySelectorAll('.tabs[role="tablist"] .tab[data-tab]');
  if (!tabs.length) return;
  const grid = document.getElementById('selected-grid');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((x) => x.setAttribute('aria-selected', String(x === tab)));
      const g = tab.dataset.tab;
      grid.querySelectorAll('.product').forEach((card) => {
        card.hidden = g === 'all' ? !card.hasAttribute('data-featured') : card.dataset.group !== g;
      });
    });
  });
}

function bindSearch() {
  const input = document.getElementById('catalog-search');
  const grid = document.getElementById('catalog-grid');
  if (!input || !grid) return;
  const cards = [...grid.querySelectorAll('.product')];
  const meta = document.getElementById('catalog-meta');
  const empty = document.getElementById('catalog-empty');

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    cards.forEach((card) => {
      const match = !q || card.textContent.toLowerCase().includes(q);
      card.hidden = !match;
      if (match) shown += 1;
    });
    if (q) {
      meta.hidden = false;
      meta.textContent = `${shown} / ${cards.length} ${t('filter.results')}`;
    } else {
      meta.hidden = true;
    }
    empty.hidden = shown !== 0;
  });
}

function bindForm() {
  const form = document.querySelector('.inquiry-form');
  if (!form) return;
  const status = form.querySelector('.form__status');
  const button = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.removeAttribute('data-tone');
    status.textContent = '';

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (!config.inquiryEndpoint) {
      status.dataset.tone = 'err';
      status.textContent = t('form.pending');
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    button.disabled = true;
    status.textContent = t('form.sending');

    try {
      const res = await fetch(config.inquiryEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, language: isRTL() ? 'ar' : 'en', page: location.hash }),
        signal: AbortSignal.timeout(15000)
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || body.accepted !== true) throw new Error('rejected');
      status.dataset.tone = 'ok';
      status.textContent = t('form.ok');
      form.reset();
    } catch {
      status.dataset.tone = 'err';
      status.textContent = t('form.fail');
    } finally {
      button.disabled = false;
    }
  });
}

function bindDrawer() {
  const drawer = document.getElementById('drawer');
  const openBtn = document.querySelector('.menu-btn');
  if (!drawer || !openBtn) return;

  const open = () => {
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  openBtn.addEventListener('click', open);
  drawer.querySelectorAll('[data-close], a').forEach((el) => el.addEventListener('click', close));
}

function bindMega() {
  const promo = document.querySelector('.mega__promo');
  if (!promo) return;
  const img = promo.querySelector('img');
  const name = promo.querySelector('strong');
  const meta = promo.querySelector('span');

  document.querySelectorAll('.mega__link[data-promo-img]').forEach((link) => {
    const apply = () => {
      img.src = link.dataset.promoImg;
      name.textContent = link.dataset.promoName;
      meta.textContent = link.dataset.promoMeta;
      promo.href = link.dataset.promoHref;
    };
    link.addEventListener('mouseenter', apply);
    link.addEventListener('focus', apply);
  });
}

let heroTimer = null;
let heroStart = null;
let heroStop = null;

function bindHero() {
  if (heroTimer) { clearInterval(heroTimer); heroTimer = null; }
  heroStart = null;
  heroStop = null;

  const hero = document.querySelector('.hero');
  if (!hero) return;
  const slides = [...hero.querySelectorAll('.hero-slide')];
  if (slides.length < 2) return;

  const dots = [...hero.querySelectorAll('.hero__dot')];
  let index = 0;

  const show = (n) => {
    index = (n + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
      if (active) slide.removeAttribute('inert');
      else slide.setAttribute('inert', '');
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
      dot.setAttribute('aria-selected', String(i === index));
    });
  };

  const next = () => show(index + 1);
  const prev = () => show(index - 1);

  const stop = () => {
    if (heroTimer) { clearInterval(heroTimer); heroTimer = null; }
  };
  const start = () => {
    stop();
    if (document.hidden) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    heroTimer = setInterval(next, 7000);
  };
  heroStart = start;
  heroStop = stop;

  const go = (n) => { show(n); start(); };

  hero.querySelectorAll('[data-next]').forEach((btn) => btn.addEventListener('click', () => go(index + 1)));
  hero.querySelectorAll('[data-prev]').forEach((btn) => btn.addEventListener('click', () => go(index - 1)));
  dots.forEach((dot) => dot.addEventListener('click', () => go(Number(dot.dataset.dot))));

  hero.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') stop(); });
  hero.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') start(); });
  hero.addEventListener('focusin', stop);
  hero.addEventListener('focusout', start);

  let startX = null;
  hero.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return;
    startX = e.clientX;
  });
  hero.addEventListener('pointerup', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) < 40) return;
    const forward = isRTL() ? dx > 0 : dx < 0;
    go(forward ? index + 1 : index - 1);
  });

  hero.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(isRTL() ? index - 1 : index + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(isRTL() ? index + 1 : index - 1); }
  });

  show(0);
  start();
}

function bindReveal() {
  const items = document.querySelectorAll('[data-reveal]:not(.is-in)');
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
  );
  items.forEach((el) => io.observe(el));
}

function bindHeaderShadow() {
  updateHeaderShadow();
}

function updateHeaderShadow() {
  const header = document.querySelector('.site-header');
  if (header) header.classList.toggle('is-stuck', window.scrollY > 8);
}

/* One-time document listeners (attached once, survive re-renders). */
function bindGlobal() {
  window.addEventListener('scroll', updateHeaderShadow, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (!heroStart) return;
    if (document.hidden) heroStop();
    else heroStart();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const drawer = document.getElementById('drawer');
    if (drawer && drawer.classList.contains('is-open')) {
      const close = drawer.querySelector('[data-close]');
      if (close) close.click();
    }
  });

  document.addEventListener('click', (e) => {
    const scrollTo = e.target.closest('[data-scroll]');
    if (scrollTo) {
      e.preventDefault();
      const target = document.getElementById(scrollTo.dataset.scroll);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const field = target.querySelector('input, select, textarea');
        if (field) setTimeout(() => field.focus({ preventScroll: true }), 420);
      }
      return;
    }
    const skip = e.target.closest('[data-skip]');
    if (skip) {
      e.preventDefault();
      const main = document.getElementById('main');
      if (main) {
        main.setAttribute('tabindex', '-1');
        main.focus({ preventScroll: true });
      }
    }
  });
}

/* ----------------------------------------------------------------- router --- */
function parseRoute() {
  const [locale, route = 'home', item = ''] = location.hash.slice(1).split('/');
  state.lang = locale === 'ar' ? 1 : 0;
  state.route = frontend.article ? 'article' : (route || 'home');
  state.item = item;
  state.group = CATS[state.route] ? state.route : '';
  if (state.route === 'products' && CATS[item]) state.group = item;
}

function render() {
  parseRoute();
  document.documentElement.lang = isRTL() ? 'ar' : 'en';
  document.documentElement.dir = isRTL() ? 'rtl' : 'ltr';
  document.body.classList.toggle('is-rtl', isRTL());

  const app = document.getElementById('app');
  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = headerHTML();

  const drawer = document.createElement('div');
  drawer.className = 'drawer';
  drawer.id = 'drawer';
  drawer.setAttribute('aria-hidden', 'true');
  drawer.innerHTML = drawerInnerHTML();

  let content = '';
  const p = state.route === 'product' ? byProductId(state.item) : null;

  if (state.route === 'article') content = viewArticle(frontend.article);
  else if (state.route === 'home') content = viewHome();
  else if (state.route === 'products') content = viewProducts(state.group);
  else if (state.route === 'product' && p) content = viewProduct(p);
  else if (state.route === 'applications') content = viewApplications();
  else if (state.route === 'about') content = viewAbout();
  else if (state.route === 'cases') content = viewCases();
  else if (state.route === 'news') content = viewArticles('news');
  else if (state.route === 'contact') content = viewContact();
  else content = viewNotFound();

  const main = document.createElement('main');
  main.id = 'main';
  main.innerHTML = content;

  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = footerHTML();

  app.replaceChildren(header, main, footer, drawer);
  document.getElementById('year').textContent = new Date().getFullYear();

  const titles = {
    home: `${t('hero.title1')} ${t('hero.title2')}`,
    article: frontend.article?.title,
    products: t('page.products.title'),
    applications: t('page.applications.title'),
    about: t('page.about.title'),
    news: t('nav.news'),
    cases: t('nav.cases'),
    contact: t('page.contact.title')
  };
  const sectionTitle = p ? p.name[state.lang] : titles[state.route] || t('notfound.title');
  document.title = `${sectionTitle} | LHD Freezer`;

  let description = t('hero.sub');
  if (frontend.article?.summary) description = frontend.article.summary;
  else if (p) description = `${p.name[state.lang]} — ${CATS[p.group].desc[state.lang]}`;
  else if (TXT['page.' + state.route + '.lead']) description = t('page.' + state.route + '.lead');
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', description);

  bindTabs();
  bindSearch();
  bindForm();
  bindDrawer();
  bindMega();
  bindHero();
  bindReveal();
  bindCasePhotos();
  bindHeaderShadow();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

window.addEventListener('hashchange', render);
bindGlobal();
render();
