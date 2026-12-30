"use client";

import { useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("لطفاً تمام فیلدها را پر کنید.");
      return;
    }

    const message = [
      "درخواست جدید از سایت شانگهای سیتی",
      `نام: ${form.name.trim()}`,
      `ایمیل: ${form.email.trim()}`,
      `شرح درخواست: ${form.message.trim()}`,
    ].join("\n");

    setWhatsappUrl(`${SITE_CONFIG.whatsappHref}?text=${encodeURIComponent(message)}`);
    setSubmitted(true);
    setError("");
  };

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
          <MessageCircle size={28} className="text-green-600" />
        </div>
        <h3 className="text-xl font-bold text-navy-800 mb-2">
          درخواست شما آماده ارسال است
        </h3>
        <p className="text-gray-600 mb-6">
          واتساپ را باز کنید و پیام آماده‌شده را ارسال کنید. درخواست تا زمانی که
          دکمه ارسال را در واتساپ نزنید، برای ما ارسال نمی‌شود.
        </p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1DA851] text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          <Send size={18} />
          باز کردن واتساپ و ارسال درخواست
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div role="alert" className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-sm">
          {error}
        </div>
      )}
      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-navy-800 mb-2">
          نام و نام خانوادگی
        </label>
        <input
          id="contact-name"
          type="text"
          autoComplete="name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all"
          placeholder="نام خود را وارد کنید"
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="block text-sm font-medium text-navy-800 mb-2">
          ایمیل
        </label>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all"
          placeholder="example@email.com"
          dir="ltr"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-navy-800 mb-2">
          پیام شما
        </label>
        <textarea
          id="contact-message"
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          rows={5}
          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all resize-none"
          placeholder="پیام یا سوال خود را بنویسید..."
        />
      </div>
      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 bg-navy-800 hover:bg-navy-700 text-white px-6 py-3.5 rounded-lg font-medium transition-all hover:shadow-lg"
      >
        <Send size={18} />
        ادامه و ارسال از طریق واتساپ
      </button>
      <p className="text-xs text-gray-500">
        با انتخاب دکمه بالا، متن درخواست در واتساپ آماده می‌شود؛ ارسال نهایی با تأیید شما انجام خواهد شد.
      </p>
    </form>
  );
}
