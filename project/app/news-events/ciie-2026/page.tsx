import Link from "next/link";
import Image from "next/image";
import { generatePageMetadata } from "@/lib/metadata";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTASection from "@/components/CTASection";
import SchemaMarkup from "@/components/SchemaMarkup";
import { Calendar, Clock } from "lucide-react";

export const metadata = generatePageMetadata({
  title: "نمایشگاه CIIE 2026 شانگهای؛ گزارش و راهنمای تجاری",
  description: "مرور اطلاعات رسمی نهمین نمایشگاه بین‌المللی واردات چین CIIE که ۵ تا ۱۰ نوامبر ۲۰۲۶ در مرکز ملی نمایشگاه‌های شانگهای برگزار شد؛ نکات ارزیابی تأمین‌کننده و پیگیری تجاری.",
  path: "/news-events/ciie-2026",
  type: "article",
  keywords: ["CIIE 2026", "نمایشگاه شانگهای", "نمایشگاه واردات چین", "China International Import Expo", "NECC Shanghai"],
  publishedTime: "2026-11-05",
  modifiedTime: "2026-12-30",
});

export default function CIIE2026() {
  return (
    <>
      <SchemaMarkup
        breadcrumbs={[
          { name: "خانه", href: "/" },
          { name: "اخبار و رویدادها", href: "/news-events" },
          { name: "CIIE 2026", href: "/news-events/ciie-2026" },
        ]}
        article={{
          headline: "نمایشگاه بین‌المللی واردات چین (CIIE) 2026؛ گزارش و راهنمای تجاری",
          datePublished: "2026-11-05",
          dateModified: "2026-12-30",
          author: "شانگهای سیتی",
          url: "https://shanghaicity.ir/news-events/ciie-2026",
        }}
      />
      <section className="bg-navy-800 py-12 md:py-16">
        <div className="container-pro">
          <Breadcrumbs items={[
            { name: "خانه", href: "/" },
            { name: "اخبار و رویدادها", href: "/news-events" },
            { name: "CIIE 2026", href: "/news-events/ciie-2026" },
          ]} />
          <div className="flex items-center gap-4 text-white/50 text-sm mt-6 mb-3">
            <span className="flex items-center gap-1"><Calendar size={16} /> ۵ تا ۱۰ نوامبر ۲۰۲۶</span>
            <span className="flex items-center gap-1"><Clock size={16} /> ۶ دقیقه مطالعه</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            نهمین نمایشگاه بین‌المللی واردات چین (CIIE 2026)؛ اطلاعات و نکات تجاری
          </h1>
          <p className="text-white/70 text-lg max-w-3xl leading-relaxed">
            نهمین دوره CIIE از ۵ تا ۱۰ نوامبر ۲۰۲۶ در مرکز ملی نمایشگاه‌ها و همایش‌های شانگهای برگزار شد.
            این صفحه اکنون به‌عنوان راهنمای آرشیوی و مرجع آماده‌سازی برای دوره‌های بعدی نگهداری می‌شود.
          </p>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="container-pro max-w-4xl">
          <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden mb-8">
            <Image
              src="https://images.pexels.com/photos/35138560/pexels-photo-35138560.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="نمایشگاه تجاری در شانگهای"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <article className="prose-fa">
            <h2>CIIE چیست و دوره ۲۰۲۶ کجا برگزار شد؟</h2>
            <p>
              نمایشگاه بین‌المللی واردات چین (China International Import Expo) رویدادی ملی با تمرکز بر واردات است
              که از سال ۲۰۱۸ در شانگهای برگزار می‌شود. طبق اطلاعات رسمی برگزارکننده، دوره نهم از
              ۵ تا ۱۰ نوامبر ۲۰۲۶ در National Exhibition and Convention Center (Shanghai) برگزار شد.
            </p>
            <p>
              برگزارکنندگان اصلی این رویداد وزارت بازرگانی جمهوری خلق چین و دولت شهرداری شانگهای هستند.
              برای اطلاعیه‌ها، ثبت‌نام دوره‌های آینده و برنامه رسمی، فقط وب‌سایت برگزارکننده را بررسی کنید:
              {" "}<a href="https://www.ciie.org/" target="_blank" rel="noopener noreferrer">وب‌سایت رسمی CIIE</a>.
            </p>
            <h2>برای بازدیدکننده تجاری چه ارزشی دارد؟</h2>
            <ul>
              <li>شناسایی تولیدکنندگان و عرضه‌کنندگان در حوزه کالای موردنظر</li>
              <li>مقایسه مشخصات فنی، ظرفیت تولید، حداقل سفارش و زمان تحویل</li>
              <li>بررسی امکان دریافت نمونه و انجام بازرسی پیش از سفارش عمده</li>
              <li>گفت‌وگو درباره شرایط پرداخت، بسته‌بندی، اسناد و خدمات پس از فروش</li>
            </ul>
            <h2>چطور برای دوره بعدی آماده شویم؟</h2>
            <ol>
              <li>پیش از سفر، فهرست رسمی غرفه‌داران و دسته‌بندی محصولات را بررسی کنید.</li>
              <li>نیاز خرید، مشخصات فنی، بودجه و معیارهای ارزیابی تأمین‌کننده را مکتوب کنید.</li>
              <li>برای جلسات از قبل وقت بگیرید و اطلاعات شرکت طرف مذاکره را بررسی کنید.</li>
              <li>از هر تأمین‌کننده مجوزها، مشخصات محصول، ظرفیت تولید و سوابق صادراتی بخواهید.</li>
              <li>پس از نمایشگاه، پیشنهادها را با یک معیار یکسان مقایسه و پیش از سفارش نمونه‌گیری و کنترل کیفیت انجام دهید.</li>
            </ol>
            <h2>نکات مهم در مذاکره و ارزیابی تأمین‌کننده</h2>
            <ul>
              <li>صرفاً به قیمت نمایشگاهی یا کارت ویزیت اکتفا نکنید؛ هویت حقوقی شرکت را بررسی کنید.</li>
              <li>قیمت را همراه با مشخصات دقیق، شرایط تحویل، بسته‌بندی و Incoterms مکتوب کنید.</li>
              <li>توافق شفاهی را جایگزین قرارداد، پیش‌فاکتور و تأییدیه نمونه نکنید.</li>
              <li>پیش از پرداخت عمده، نمونه و در صورت تناسب، بازرسی مستقل را در نظر بگیرید.</li>
            </ul>
            <h2>پیگیری پس از نمایشگاه</h2>
            <p>
              برای تبدیل دیدار نمایشگاهی به خرید مطمئن، مدارک و پیشنهادها را دسته‌بندی کنید،
              پاسخ‌گویی فروشنده را بسنجید و ریسک کیفیت و تحویل را پیش از پرداخت بررسی کنید.
              برای ادامه مسیر،{" "}
              <Link href="/import-from-shanghai/finding-suppliers">راهنمای یافتن تأمین‌کننده</Link>
              {" "}و{" "}
              <Link href="/import-from-shanghai/quality-control-guide">راهنمای کنترل کیفیت</Link>
              {" "}را مطالعه کنید.
            </p>
            <p>
              تاریخ‌ها و اطلاعیه‌های دوره‌های بعدی ممکن است تغییر کنند؛ اطلاعات سفر، ویزا و ثبت‌نام را
              نزدیک به زمان رویداد از منابع رسمی کنترل کنید.
            </p>
          </article>
        </div>
      </section>
      <CTASection
        title="برای تأمین‌کننده‌یابی در چین آماده شوید"
        description="برای ارزیابی تأمین‌کننده، بررسی نمونه و برنامه‌ریزی خرید از چین، درخواست خود را با مشخصات کالا ارسال کنید."
      />
    </>
  );
}
