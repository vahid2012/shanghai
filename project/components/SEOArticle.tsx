import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTASection from "@/components/CTASection";
import FAQAccordion from "@/components/FAQAccordion";
import SchemaMarkup from "@/components/SchemaMarkup";

export type SEOArticleSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export type SEOArticleFAQ = { question: string; answer: string };
export type SEOArticleLink = { href: string; label: string };

type SEOArticleProps = {
  title: string;
  intro: string;
  path: string;
  parentLabel: string;
  parentHref: string;
  sections: SEOArticleSection[];
  faqs: SEOArticleFAQ[];
  relatedLinks: SEOArticleLink[];
  ctaTitle?: string;
};

export default function SEOArticle({
  title,
  intro,
  path,
  parentLabel,
  parentHref,
  sections,
  faqs,
  relatedLinks,
  ctaTitle,
}: SEOArticleProps) {
  const breadcrumbs = [
    { name: "خانه", href: "/" },
    { name: parentLabel, href: parentHref },
    { name: title, href: path },
  ];

  return (
    <>
      <SchemaMarkup breadcrumbs={breadcrumbs} faq={faqs} />
      <section className="bg-navy-800 py-12 md:py-16">
        <div className="container-pro">
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="text-3xl md:text-4xl font-bold text-white mt-6 mb-5">{title}</h1>
          <p className="text-white/75 text-lg max-w-4xl leading-9">{intro}</p>
        </div>
      </section>
      <article className="bg-white py-12 md:py-16">
        <div className="container-pro max-w-4xl prose-fa">
          {sections.map((section) => (
            <section key={section.title} className="mb-10">
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul>
                  {section.bullets.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
            </section>
          ))}
          <section className="border-t border-gray-200 pt-8 mt-10">
            <h2>راهنماهای مرتبط</h2>
            <ul>
              {relatedLinks.map((link) => (
                <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
              ))}
            </ul>
          </section>
        </div>
      </article>
      <section className="bg-gray-50 py-12">
        <div className="container-pro max-w-3xl">
          <h2 className="text-2xl font-bold text-navy-800 mb-6">پرسش‌های متداول</h2>
          <FAQAccordion items={faqs} />
        </div>
      </section>
      <CTASection
        title={ctaTitle || "برای واردات مطمئن از چین برنامه‌ریزی کنید"}
        description="برای بررسی تأمین‌کننده، اسناد، روش حمل و ریسک‌های معامله، پیش از پرداخت و ارسال کالا با کارشناسان شانگهای سیتی مشورت کنید."
      />
    </>
  );
}
