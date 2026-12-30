export const SITE_CONFIG = {
  name: "شانگهای سیتی",
  nameEn: "Shanghai City",
  domain: "https://shanghaicity.ir",
  description:
    "مرجع تخصصی تجارت با چین و شانگهای: واردات، ثبت شرکت، حمل‌ونقل و مشاوره تجاری",
  whatsapp: "09143403431",
  whatsappHref: "https://wa.me/989143403431",
  phone: "04433465524",
  phoneHref: "tel:+984433465524",
  email: "info@shanghaicity.ir",
  address: "استان آذربایجان غربی، ارومیه، خیابان تیلا، پلاک ۹",
  workingHours: "شنبه تا پنجشنبه، ۹ صبح تا ۶ عصر",
};

export const EXTERNAL_LINKS = {
  istanbulService: {
    url: "https://www.istanbulservice.ir",
    anchor: "خدمات ترانزیت از ترکیه",
  },
  tourviza: {
    url: "https://www.tourviza.ir",
    anchor: "خدمات ویزای تجاری چین",
  },
  yerevantours: {
    url: "https://www.yerevantours.ir",
    anchor: "تورهای تجاری ارمنستان",
  },
  akaytravel: {
    url: "https://www.akaytravel.ir",
    anchor: "سفرهای تجاری و اقامت",
  },
  erbilcity: {
    url: "https://www.erbilcity.ir",
    anchor: "تجارت منطقه‌ای از اقلیم کردستان",
  },
};

export const NAV_LINKS = [
  { href: "/", label: "خانه" },
  { href: "/import-from-shanghai", label: "واردات از شانگهای" },
  { href: "/company-registration-shanghai", label: "ثبت شرکت در شانگهای" },
  { href: "/shipping-logistics", label: "حمل‌ونقل و لجستیک" },
  { href: "/news-events", label: "اخبار و رویدادهای تجاری چین" },
  { href: "/contact", label: "تماس با شانگهای سیتی" },
];

export const NAV_LINKS_FULL = [
  { href: "/", label: "خانه" },
  { href: "/import-from-shanghai", label: "واردات از شانگهای" },
  { href: "/company-registration-shanghai", label: "ثبت شرکت در شانگهای" },
  { href: "/shipping-logistics", label: "حمل‌ونقل و لجستیک از چین" },
  { href: "/news-events", label: "اخبار و رویدادهای تجاری چین" },
  { href: "/about", label: "درباره شانگهای سیتی" },
  { href: "/contact", label: "تماس با شانگهای سیتی" },
];

export const SERVICES = [
  {
    title: "واردات از شانگهای",
    href: "/import-from-shanghai",
    description:
      "راهنمای واردات از شانگهای: یافتن تأمین‌کننده، کنترل کیفیت، روش‌های پرداخت و ترخیص",
    icon: "import",
  },
  {
    title: "ثبت شرکت در شانگهای",
    href: "/company-registration-shanghai",
    description:
      "اطلاعات و مشاوره درباره ساختارهای ثبت شرکت و فعالیت تجاری در شانگهای",
    icon: "company",
  },
  {
    title: "حمل‌ونقل و لجستیک از چین",
    href: "/shipping-logistics",
    description:
      "راهنمای حمل دریایی، هوایی و ریلی، هزینه‌ها و ترخیص محموله‌های وارداتی",
    icon: "shipping",
  },
  {
    title: "اخبار و رویدادهای تجاری چین",
    href: "/news-events",
    description:
      "راهنماهای نمایشگاه‌های چین، اطلاعات بازار و نکات کاربردی تجارت با چین",
    icon: "news",
  },
];

export const CONTENT_LINK_GROUPS = [
  {
    title: "راهنماهای واردات از چین",
    links: [
      { href: "/import-from-shanghai/finding-suppliers", label: "یافتن و ارزیابی تأمین‌کننده در چین" },
      { href: "/import-from-shanghai/quality-control-guide", label: "کنترل کیفیت کالا پیش از حمل" },
      { href: "/import-from-shanghai/payment-methods", label: "روش‌های پرداخت به فروشندگان چینی" },
      { href: "/import-from-shanghai/import-costs", label: "محاسبه هزینه و قیمت تمام‌شده واردات از چین" },
      { href: "/import-from-shanghai/buy-from-alibaba", label: "راهنمای خرید و اعتبارسنجی فروشنده در علی‌بابا" },
      { href: "/import-from-shanghai/yiwu-market", label: "راهنمای خرید عمده از بازار ایوو و فوتین" },
      { href: "/import-from-shanghai/import-machinery", label: "واردات ماشین‌آلات صنعتی از چین" },
      { href: "/import-from-shanghai/import-electronics", label: "واردات قطعات الکترونیکی از چین" },
    ],
  },
  {
    title: "راهنماهای حمل و ترخیص",
    links: [
      { href: "/shipping-logistics/sea-freight-costs", label: "هزینه و روش حمل دریایی از چین" },
      { href: "/shipping-logistics/air-freight", label: "هزینه و شرایط حمل هوایی از چین به ایران" },
      { href: "/shipping-logistics/incoterms-fob-cif", label: "تفاوت FOB و CIF و انتخاب اینکوترمز" },
      { href: "/shipping-logistics/china-iran-transit", label: "مسیرهای حمل و ترانزیت چین به ایران" },
      { href: "/shipping-logistics/customs-clearance", label: "مراحل ترخیص گمرکی کالا" },
    ],
  },
  {
    title: "مقالات و رویدادهای تجاری",
    links: [
      { href: "/news-events/canton-fair-supplier-guide", label: "راهنمای تأمین‌کننده‌یابی در کانتون فیر" },
      { href: "/news-events/ciie-2026", label: "گزارش و راهنمای نمایشگاه CIIE 2026" },
      { href: "/news-events/tariff-changes-2026", label: "راهنمای استعلام تعرفه واردات در ۱۴۰۵" },
    ],
  },
];
