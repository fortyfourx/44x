"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "وش قصة اسم فورتي فور إكس (44X)؟",
    answer: "حبوب الأرابيكا فيها ٤٤ كروموسوم، ومن هنا استوحينا اسمنا عشان نوصل مذاق عميق للقهوة المختصة من أصلها. والأرابيكا تشكّل حوالي ٧٠٪ من القهوة عالمياً وتحتاج شجرتها من ٥ إلى ٧ سنوات لين تنضج.",
  },
  {
    question: "وش يميّز فورتي فور إكس عن غيرها؟",
    answer: "ننقل ثقافة القهوة المختصة بمعاييرها وجودة تحضيرها عبر خدمة الدرايف ثرو. ونحمّص المحاصيل عندنا ونجرب كل محصول عشان نطلع أفضل نتيجة.",
  },
  {
    question: "وين فروعكم؟",
    answer: "عندنا ٢١ فرع في ٥ مدن رئيسية: المدينة المنورة (مقرنا الرئيسي)، جدة، مكة المكرمة، الرياض، وتبوك. ونتوسّع في أنحاء السعودية بإذن الله.",
  },
  {
    question: "هل فيه امتياز (فرنشايز) لفورتي فور إكس؟",
    answer: "إيه، نرحّب بالمهتمين بالامتياز. تواصل معنا عبر نموذج التواصل أو كلمنا على الرقم +966 55 990 8074 للاستفسار.",
  },
  {
    question: "وش رؤيتكم الجاية؟",
    answer: "رؤيتنا واضحة: نكبر بفروعنا ونكون حاضرين بقوة بالفعاليات، نطوّر مهارات فريقنا من أبناء وبنات الوطن، نقدم منتجات مميزة، وننشر ثقافة القهوة المختصة ونرفع معاييرها بالمجتمع.",
  },
];

function QuestionIllustration() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
      <circle cx="100" cy="100" r="80" fill="#96b3dd" opacity="0.3" />
      <text
        x="100"
        y="100"
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#1a3c68"
        fontSize="80"
        fontWeight="bold"
      >
        ?
      </text>
    </svg>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* FAQ Content */}
          <div className="lg:col-span-7">
            <span className="inline-block bg-secondary/40 rounded-full px-4 py-2 mb-4">
              <span className="text-primary text-sm font-medium">#الأسئلة_الشائعة</span>
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8 text-balance">
              عندك سؤال؟
            </h2>

            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className={`rounded-2xl transition-all ${
                    openIndex === index ? "bg-secondary/30" : "bg-secondary/10 hover:bg-secondary/20"
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full flex items-center justify-between p-5 text-right"
                  >
                    <span className="font-medium text-primary">{faq.question}</span>
                    <span className="flex-shrink-0 mr-4 w-8 h-8 rounded-full bg-background flex items-center justify-center">
                      {openIndex === index ? (
                        <Minus className="w-4 h-4 text-accent" />
                      ) : (
                        <Plus className="w-4 h-4 text-primary" />
                      )}
                    </span>
                  </button>
                  {openIndex === index && (
                    <p className="text-primary/70 px-5 pb-5 leading-relaxed">{faq.answer}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Illustration Side */}
          <div className="lg:col-span-5 space-y-4">
            {/* Question illustration card */}
            <div className="bg-secondary/20 rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-4 left-4 bg-accent text-accent-foreground rounded-xl px-3 py-2 text-sm font-bold">
                عندك أسئلة؟
              </div>
              <div className="w-40 h-40 mx-auto mt-8">
                <QuestionIllustration />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-background/80 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-lg">
                <span className="text-primary font-bold text-sm">#سؤال</span>
              </div>
            </div>

            {/* Answer card */}
            <div className="bg-accent rounded-3xl p-6 text-center">
              <div className="text-accent-foreground font-bold text-lg mb-1">عندنا الإجابات!</div>
              <div className="text-accent-foreground/80 text-sm">#نخدمك_دايم</div>
            </div>

            {/* Vision card */}
            <div className="bg-primary rounded-3xl p-6">
              <div className="text-primary-foreground font-bold text-sm mb-2">#آفاقنا_شاسعة</div>
              <p className="text-primary-foreground/80 text-sm leading-relaxed">
                بدينا من المدينة المنورة ونتوسّع في أنحاء السعودية بإذن الله.
              </p>
            </div>

            {/* Contact hint */}
            <div className="bg-muted/40 rounded-3xl p-5 flex items-center gap-4">
              <img
                src="/logo.svg"
                alt="شعار 44X"
                className="w-12 h-12 flex-shrink-0"
              />
              <div>
                <div className="text-primary font-bold text-sm">ما لقيت إجابتك؟</div>
                <div className="text-primary/60 text-xs">كلمنا مباشرة</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
