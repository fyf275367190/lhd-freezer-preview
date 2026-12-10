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

  // Homepage hero carousel. Replace the image paths and text when the client
  // supplies banner artwork (ideally 1920×800 or wider, photo only, no text
  // baked into the image). `link` is a route such as "products/upright".
  // Keep 2–4 slides; a single slide simply renders without controls.
  heroSlides: [
    {
      image: `${window.lhdFrontend.base}assets/hero-showroom.webp`,
      eyebrow: ['Commercial refrigeration', 'التبريد التجاري'],
      title: ['Cold chain equipment for', 'معدات سلسلة التبريد لكل'],
      accent: ['every aisle.', 'مساحة عرض.'],
      text: [
        'Island freezers, chilled display counters and upright cabinets for supermarkets, butcheries, bakeries and ice cream shops — documented model by model.',
        'مجمدات جزيرية وواجهات عرض مبردة وخزائن عمودية للأسواق والملاحم والمخابز ومحلات الآيس كريم — موثقة طرازاً بطراز.'
      ],
      cta: ['Explore products', 'تصفح المنتجات'],
      link: 'products'
    },
    {
      image: `${window.lhdFrontend.base}assets/hero-upright.webp`,
      eyebrow: ['Upright cabinets', 'الخزائن العمودية'],
      title: ['Full-height cabinets for', 'خزائن بكامل الارتفاع'],
      accent: ['chilled aisles.', 'للممرات المبردة.'],
      text: [
        'Glass-door and open air curtain cabinets from 1 m to 3 m, alongside beverage and stainless steel cabinets.',
        'خزائن ستائر هوائية بأبواب زجاجية أو مفتوحة من 1 م إلى 3 م، مع خزائن مشروبات وخزائن فولاذية.'
      ],
      cta: ['View upright cabinets', 'عرض الخزائن العمودية'],
      link: 'products/upright'
    },
    {
      image: `${window.lhdFrontend.base}assets/hero-counter.webp`,
      eyebrow: ['Display counters', 'واجهات العرض'],
      title: ['Counters built around', 'واجهات مصممة حول'],
      accent: ['the product.', 'المنتج نفسه.'],
      text: [
        'Curved and right-angle cake displays, meat cabinets and freshness coolers for bakery and fresh food counters.',
        'واجهات كعك منحنية وقائمة الزوايا وخزائن لحوم وثلاجات حفظ للمخابز وأقسام الأغذية الطازجة.'
      ],
      cta: ['View display counters', 'عرض واجهات العرض'],
      link: 'products/counter'
    }
  ],

  // Inquiry delivery. Empty = the form validates, then tells the visitor to
  // use email or WhatsApp. Set to e.g. "/api/inquiries" once a mail service
  // is connected; the form then POSTs JSON to this URL and expects
  // HTTP 200 with {"accepted": true}.
  inquiryEndpoint: '',

  // Text under the form while no endpoint is configured. Leave empty for the
  // built-in wording; set to false to hide the note entirely.
  inquiryNote: ''
};
