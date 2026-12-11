const company = window.lhdFrontend.company;
const config = {
  companies: [
    { en: company.company_1_en, ar: company.company_1_ar },
    { en: company.company_2_en, ar: company.company_2_ar }
  ],
  phone: company.phone,
  email: company.email,
  whatsappPhone: company.whatsapp,
  whatsapp: 'https://wa.me/' + company.whatsapp.replace(/^\+/, ''),
  socials: {
    Facebook: company.Facebook,
    Instagram: company.Instagram,
    LinkedIn: company.LinkedIn,
    YouTube: company.YouTube
  },

  // Public catalogue PDF download. Keep empty until the client approves
  // publishing the file; the button stays hidden while this is empty.
  catalogue: '',

  heroSlides: [
    {
      layout: 'banner',
      image: `${window.lhdFrontend.base}assets/client-banner.webp`,
      alt: ['Qingdao Lihongda refrigeration equipment range', 'مجموعة معدات التبريد من تشينغداو ليهونغدا'],
      title: ['Commercial refrigeration equipment', 'معدات التبريد التجاري'],
      cta: ['Explore products', 'تصفح المنتجات'],
      link: 'products'
    },
    {
      layout: 'product',
      illustration: true,
      image: `${window.lhdFrontend.base}assets/client-illustration-glass-door.webp`,
      alt: ['Illustration of a glass-door refrigerator stocked with produce', 'رسم توضيحي لثلاجة بأبواب زجاجية تعرض الخضروات والفواكه'],
      eyebrow: ['Upright cabinets', 'الخزائن العمودية'],
      title: ['Glass-door', 'خزائن عرض'],
      accent: ['display cabinets', 'بأبواب زجاجية'],
      text: [
        'See glass-door and upright display equipment for retail refrigeration.',
        'تصفح معدات العرض العمودية والزجاجية المخصصة للتبريد في متاجر التجزئة.'
      ],
      cta: ['View upright cabinets', 'عرض الخزائن العمودية'],
      link: 'products/upright'
    },
    {
      layout: 'product',
      illustration: true,
      image: `${window.lhdFrontend.base}assets/client-illustration-meat.webp`,
      alt: ['Illustration of a red, curved-glass meat display counter', 'رسم توضيحي لواجهة عرض لحوم حمراء بزجاج منحني'],
      eyebrow: ['Display counters', 'واجهات العرض'],
      title: ['Fresh meat', 'واجهات عرض'],
      accent: ['display counters', 'اللحوم الطازجة'],
      text: [
        'Explore display counters for fresh food, meat and deli departments.',
        'تصفح واجهات عرض الأغذية الطازجة واللحوم والأطعمة الجاهزة.'
      ],
      cta: ['View display counters', 'عرض واجهات العرض'],
      link: 'products/counter'
    }
  ],

  homeProductImages: {
    9: {file: 'client-illustration-meat-white-trim.webp', illustration: true},
    11: {file: 'client-upright-photo.webp'},
    16: {file: 'client-illustration-open-display.webp', illustration: true},
    20: {file: 'client-sheet-horizontal-ice.webp'}
  },

  // Inquiry delivery. Empty = the form validates, then tells the visitor to
  // use email or WhatsApp. Set to e.g. "/api/inquiries" once a mail service
  // is connected; the form then POSTs JSON to this URL and expects
  // HTTP 200 with {"accepted": true}.
  inquiryEndpoint: '',

  // Text under the form while no endpoint is configured. Leave empty for the
  // built-in wording; set to false to hide the note entirely.
  inquiryNote: ''
};
