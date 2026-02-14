'use client';

import { Instagram } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        {/* Vision Banner */}
        <div className="bg-primary-foreground/10 rounded-3xl p-8 mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="inline-block bg-accent/20 rounded-full px-4 py-2 mb-4">
                <span className="text-accent text-sm font-medium">#آفاقنا_شاسعة</span>
              </span>
              <h3 className="text-xl font-bold text-primary-foreground mb-4">رؤيتنا كبيرة</h3>
              <ul className="space-y-2 text-primary-foreground/80 text-sm">
                <li>• نكبر بفروعنا ونكون حاضرين بقوة في الفعاليات والمعارض</li>
                <li>• نطوّر مهارات فريقنا من أبناء وبنات الوطن</li>
                <li>• نقدّم منتجات مميزة ونسعى لتجربة ما تنسى</li>
                <li>• ننشر ثقافة القهوة المختصة ونرفع معاييرها بالمجتمع</li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-primary-foreground/10 rounded-2xl p-4 text-center">
                <div className="text-2xl font-bold text-accent">٢٠١٨</div>
                <div className="text-primary-foreground/60 text-xs">بداية المشوار</div>
              </div>
              <div className="bg-primary-foreground/10 rounded-2xl p-4 text-center">
                <div className="text-2xl font-bold text-accent">٢١</div>
                <div className="text-primary-foreground/60 text-xs">فرع حالياً</div>
              </div>
              <div className="bg-accent rounded-2xl p-4 text-center col-span-2">
                <div className="text-accent-foreground font-bold text-sm">نتمدّد في كل المملكة</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-12 md:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 149.91 149.91"
                className="w-12 h-12 text-primary-foreground"
                aria-label="44X logo"
                role="img"
              >
                <defs>
                  <style>
                    {".cls-1{fill:currentColor;}"}
                  </style>
                </defs>
                <g data-name="Layer 1">
                  <path className="cls-1" d="M49.16,66.7c-.11.17-.2.32-.27.45-.07.14-.12.22-.14.25-.47.88-.94,1.74-1.42,2.58-.48.84-.95,1.68-1.42,2.54-.06.14-.26.5-.6,1.09-.34.59-.69,1.23-1.05,1.92-.19.33-.38.66-.56.99-.18.33-.34.62-.47.86-.05.14-.11.26-.16.37-.06.11-.11.21-.17.29,0,.03,0,.05-.02.06-.02.01-.02.04-.02.06h6.43l-.04-11.62-.08.17Z" />
                  <path className="cls-1" d="M72.66,66.7c-.11.17-.2.32-.27.45-.07.14-.12.22-.14.25-.47.88-.94,1.74-1.42,2.58-.48.84-.95,1.68-1.42,2.54-.06.14-.26.5-.6,1.09-.34.59-.69,1.23-1.05,1.92-.19.33-.38.66-.56.99-.18.33-.34.62-.47.86-.05.14-.11.26-.16.37-.06.11-.11.21-.17.29,0,.03,0,.05-.02.06-.02.01-.02.04-.02.06h6.43l-.04-11.62-.08.17Z" />
                  <path className="cls-1" d="M148.79,71.7L77,1.08c-1.48-1.45-3.85-1.43-5.3.04L1.08,72.91c-1.45,1.48-1.43,3.85.04,5.3l71.79,70.62c1.48,1.45,3.85,1.43,5.3-.04l70.62-71.79c1.45-1.48,1.43-3.85-.04-5.3M60,84.42l-1.03-2.02c-.06-.08-.11-.18-.17-.29-.06-.11-.11-.23-.17-.37-.17-.3-.36-.57-.58-.8-.22-.23-.52-.35-.91-.35h-1.69v3.54c0,.55.15,1.01.45,1.38.3.37.73.76,1.28,1.17l.91.7h-11.54l.95-.7c.47-.33.86-.69,1.2-1.09.33-.4.49-.82.49-1.26v-3.75h-10.39v-.87c0-.08.01-.14.04-.16v-.08l9.4-16.41c.41-.71,1.01-1.35,1.79-1.9.78-.55,1.75-.83,2.91-.83h2.56l-.04,17.93h1.77c.36,0,.67-.11.95-.33.14-.11.28-.23.41-.37.14-.14.28-.28.41-.41l.99-1.24v8.49ZM83.5,84.42l-1.03-2.02c-.06-.08-.11-.18-.17-.29-.06-.11-.11-.23-.17-.37-.16-.3-.36-.57-.58-.8-.22-.23-.52-.35-.91-.35h-1.69v3.54c0,.55.15,1.01.45,1.38.3.37.73.76,1.28,1.17l.91.7h-11.54l.95-.7c.47-.33.87-.69,1.2-1.09.33-.4.49-.82.49-1.26v-3.75h-10.39v-.87c0-.08.01-.14.04-.16v-.08l9.4-16.41c.41-.71,1.01-1.35,1.79-1.9.78-.55,1.75-.83,2.91-.83h2.56l-.04,17.93h1.77c.36,0,.67-.11.95-.33.14-.11.27-.23.41-.37.14-.14.27-.28.41-.41l.99-1.24v8.49ZM100.24,87.43v-.58c0-.11.01-.2.04-.29.05-.11.1-.21.12-.29.03-.11.05-.21.08-.31.03-.1.04-.2.04-.31,0-.58-.19-1.17-.58-1.77-.22-.38-.46-.77-.72-1.15s-.52-.77-.76-1.15c-.52-.8-1.05-1.61-1.57-2.43-.52-.82-1.06-1.65-1.61-2.47-.77.55-1.45,1.25-2.04,2.1-.59.85-1.09,1.76-1.48,2.72-.4.96-.7,1.92-.91,2.89-.21.96-.31,1.84-.31,2.64v.45l-.58-.04c-.85-.05-1.72-.07-2.6-.04-.88.03-1.76.04-2.64.04h-.54v-.41c0-.66.22-1.41.66-2.25.44-.84.97-1.68,1.61-2.52.63-.84,1.28-1.63,1.96-2.37.67-.74,1.26-1.33,1.75-1.77,1.21-1.13,2.53-2.16,3.96-3.09l-7.54-11.21c-.3-.49-.71-1.02-1.24-1.59-.52-.56-1.05-1.05-1.57-1.46l-.08-.08-.21-.78h9.69v.58c0,.11-.01.21-.04.29-.06.11-.1.21-.12.29-.06.28-.08.47-.08.58,0,.55.15,1.1.45,1.65.22.41.49.86.83,1.36.33.49.63.93.91,1.32l3.67,5.61c1.32-1.1,2.27-2.33,2.86-3.69.59-1.36.89-2.78.89-4.27,0-1.07-.16-2.14-.49-3.21l-.16-.49h4.33c.27,0,.54,0,.8-.02.26-.01.53,0,.8.02l.49.04v.37c0,.47-.06.92-.19,1.36-.12.44-.27.86-.43,1.28-.69,1.9-1.72,3.72-3.09,5.46-1.38,1.75-2.97,3.31-4.78,4.68,1.04,1.59,2.08,3.16,3.11,4.7,1.03,1.54,2.07,3.09,3.11,4.66.47.71.99,1.42,1.59,2.12.59.7,1.2,1.34,1.83,1.92.05.06.1.09.12.1.03.01.06.05.08.1.03.03.04.05.04.08s.01.06.04.08l.29.58h-9.81Z" />
                </g>
              </svg>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-tight">فورتي فور إكس</span>
                <span className="text-xs opacity-50 mt-1">FORTY FOUR X</span>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6 max-w-xs">
              من ٤٤ كروموسوم لحبة الأرابيكا استوحينا اسمنا لنقدّم مذاقاً عميقاً للقهوة المختصة، ومن ٢٠١٨ وحنا معكم.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/specialtycoffee44"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.snapchat.com/add/coffee44x"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
                aria-label="Snapchat"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.779-1.707-.884-.314-.045-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.166-.57-1.918-.222-2.95-.642-3.189-1.226-.031-.063-.052-.15-.055-.225-.015-.243.165-.465.42-.509 3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809-.121-.029-.24-.074-.346-.119-1.107-.435-1.257-.93-1.197-1.273.09-.479.674-.793 1.168-.793.146 0 .27.029.383.074.42.194.789.3 1.104.3.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z"/>
                </svg>
              </a>
              <a
                href="https://tiktok.com/@fortyfourxcafe"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
                aria-label="TikTok"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=9660553441919"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
                aria-label="WhatsApp"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-6 md:col-span-2">
            <h4 className="font-bold mb-4">روابط سريعة</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection("#home")} 
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                >
                  الرئيسية
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("#about")} 
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                >
                  من حنا
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("#products")} 
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                >
                  محاصيلنا
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("#branches")} 
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                >
                  فروعنا
                </button>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-span-6 md:col-span-2">
            <h4 className="font-bold mb-4">المساعدة</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection("#contact")} 
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                >
                  كلمنا
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("#faq")} 
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                >
                  أسئلة شائعة
                </button>
              </li>
              <li>
                <a 
                  href="https://forms.gle/4ojr1sUzWgiNovh57"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                >
                  الوظايف
                </a>
              </li>
              <li>
                <a 
                  href="https://qr.finedinemenu.com/44x-drive-thru"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                >
                  المنيو
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-12 md:col-span-4">
            <h4 className="font-bold mb-4">تواصل معنا</h4>
            <div className="space-y-3">
              <div>
                <span className="block text-primary-foreground/50 text-xs mb-1">الجوال</span>
                <a
                  href="tel:+966559908074"
                  className="font-bold hover:text-accent transition-colors"
                  dir="ltr"
                >
                  +966 55 990 8074
                </a>
              </div>
              <div>
                <span className="block text-primary-foreground/50 text-xs mb-1">الإيميل</span>
                <a
                  href="mailto:alaamarketing@hotmail.com"
                  className="font-bold hover:text-accent transition-colors"
                >
                  alaamarketing@hotmail.com
                </a>
              </div>
              <div>
                <span className="block text-primary-foreground/50 text-xs mb-1">المقر</span>
                <a
                  href="https://maps.app.goo.gl/LiLqXsQJpxTUZnJ66"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold hover:text-accent transition-colors"
                >
                  المدينة المنورة - السعودية
                </a>
              </div>
            </div>

            {/* Delivery Apps */}
            <div className="mt-6">
              <span className="block text-primary-foreground/50 text-xs mb-3">اطلب عبر</span>
              <div className="flex flex-wrap gap-2">
                <a
                  href="https://jahez.link/9RE72NlODyb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary-foreground/10 hover:bg-primary-foreground/20 px-3 py-1 rounded-full text-xs transition-colors"
                >
                  جاهز
                </a>
                <a
                  href="https://hungerstation.com/sa-ar/restaurant/%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9-%D8%A7%D9%84%D9%85%D9%86%D9%88%D8%B1%D8%A9/%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D9%82%D8%A9/63020"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary-foreground/10 hover:bg-primary-foreground/20 px-3 py-1 rounded-full text-xs transition-colors"
                >
                  هنقرستيشن
                </a>
                <a
                  href="https://url.mykeeta.com/qM3Atcxz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary-foreground/10 hover:bg-primary-foreground/20 px-3 py-1 rounded-full text-xs transition-colors"
                >
                  كيتا
                </a>
                <a
                  href="https://toyou.io/merchant/b618b57f-5d6a-43bb-9b63-042df21e8ba1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary-foreground/10 hover:bg-primary-foreground/20 px-3 py-1 rounded-full text-xs transition-colors"
                >
                  تويو
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/50 text-sm">
            كل الحقوق محفوظة {currentYear} فورتي فور إكس
          </p>
          <p className="text-primary-foreground/50 text-sm">
            مصنوع بحب بالسعودية
          </p>
        </div>
      </div>
    </footer>
  );
}
