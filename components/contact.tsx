"use client";

import React from "react";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Send, Loader2, CheckCircle } from "lucide-react";
import { sendContactForm } from "@/app/actions/contact";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(null);
    
    startTransition(async () => {
      const response = await sendContactForm(formData);
      setResult(response);
      if (response.success) {
        setFormData({ name: "", email: "", phone: "", message: "" });
      }
    });
  };

  return (
    <section id="contact" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-background rounded-full px-4 py-2 mb-4">
            <span className="text-primary text-sm font-medium">#تواصل_معنا</span>
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-balance">
            حنا هنا نخدمك
          </h2>
          <p className="text-primary/70 max-w-2xl mx-auto">
            عندك سؤال أو ودك تعرف أكثر عن منتجاتنا؟ كلمنا الحين.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-background rounded-3xl p-8">
              <h3 className="text-xl font-bold text-primary mb-6">بيانات التواصل</h3>
              
              <div className="space-y-6">
                <a
                  href="tel:+966559908074"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5 text-accent-foreground" />
                  </div>
                  <div>
                    <div className="text-primary/70 text-sm">كلمنا</div>
                    <div className="text-primary font-bold text-lg" dir="ltr">+966 55 990 8074</div>
                  </div>
                </a>

                <a
                  href="https://api.whatsapp.com/send?phone=9660553441919"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-primary/70 text-sm">واتساب</div>
                    <div className="text-primary font-bold text-lg">راسلنا واتساب</div>
                  </div>
                </a>

                <a
                  href="mailto:alaamarketing@hotmail.com"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="text-primary/70 text-sm">الإيميل</div>
                    <div className="text-primary font-bold text-lg">alaamarketing@hotmail.com</div>
                  </div>
                </a>

                <a
                  href="https://maps.app.goo.gl/LiLqXsQJpxTUZnJ66"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center group-hover:scale-110 transition-transform">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-primary/70 text-sm">المقر</div>
                    <div className="text-primary font-bold text-lg">المدينة المنورة</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Working Hours */}
            <div className="bg-primary rounded-3xl p-8 text-primary-foreground">
              <h3 className="text-xl font-bold mb-6">ساعات العمل</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="opacity-80">كل أيام الأسبوع</span>
                  <span className="font-bold">٢٤/٧</span>
                </div>
              </div>
            </div>

            {/* Jobs Link */}
            <a
              href="https://forms.gle/4ojr1sUzWgiNovh57"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-accent rounded-3xl p-6 text-accent-foreground hover:bg-accent/90 transition-colors"
            >
              <h3 className="text-lg font-bold mb-2">ودك تنضم لفريقنا؟</h3>
              <p className="opacity-80 text-sm">قدّم على وظائف فورتي فور إكس الحين</p>
            </a>
          </div>

          {/* Contact Form */}
          <div className="bg-background rounded-3xl p-8">
            <h3 className="text-xl font-bold text-primary mb-6">أرسل لنا رسالة</h3>
            
            {result && (
              <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${
                result.success 
                  ? "bg-green-100 text-green-800" 
                  : "bg-red-100 text-red-800"
              }`}>
                {result.success && <CheckCircle className="w-5 h-5" />}
                <span>{result.message}</span>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-primary/70 text-sm mb-2">
                    الاسم <span className="text-accent">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-secondary bg-background text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="اسمك"
                    required
                    disabled={isPending}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-primary/70 text-sm mb-2">
                    رقم الهاتف
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-secondary bg-background text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="05xxxxxxxx"
                    dir="ltr"
                    disabled={isPending}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-primary/70 text-sm mb-2">
                  البريد الإلكتروني <span className="text-accent">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-secondary bg-background text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="email@example.com"
                  dir="ltr"
                  required
                  disabled={isPending}
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-primary/70 text-sm mb-2">
                  رسالتك <span className="text-accent">*</span>
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-secondary bg-background text-primary focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                  placeholder="وش نقدر نخدمك فيه؟"
                  required
                  disabled={isPending}
                />
              </div>
              <Button
                type="submit"
                disabled={isPending}
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground rounded-full py-6 text-lg disabled:opacity-70"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 ml-2 animate-spin" />
                    جاري الإرسال...
                  </>
                ) : (
                  <>
                    إرسال الرسالة
                    <Send className="w-5 h-5 mr-2" />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
