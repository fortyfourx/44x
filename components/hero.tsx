"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Phone, ArrowLeft } from "lucide-react";

function CoffeeIllustration() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
      {/* Coffee cup */}
      <ellipse cx="100" cy="160" rx="60" ry="15" fill="#dabaa8" opacity="0.5" />
      <path
        d="M50 80 L60 150 C60 165 140 165 140 150 L150 80 Z"
        fill="#1a3c68"
      />
      <path
        d="M55 80 L63 145 C63 158 137 158 137 145 L145 80 Z"
        fill="#96b3dd"
      />
      {/* Steam */}
      <path
        d="M80 70 Q75 50 85 40 Q95 30 85 15"
        stroke="#dabaa8"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M100 65 Q95 45 105 35 Q115 25 105 10"
        stroke="#dabaa8"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M120 70 Q115 50 125 40 Q135 30 125 15"
        stroke="#dabaa8"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      {/* Handle */}
      <path
        d="M150 95 Q180 95 180 115 Q180 135 150 135"
        stroke="#1a3c68"
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CoffeeBeanIllustration() {
  return (
    <Image
      src="/Asset 2.svg"
      alt="Coffee bean decorative shape"
      width={202}
      height={197}
      className="w-full h-full object-contain"
      priority={false}
    />
  );
}

function AbstractShape1() {
  return (
    <Image
      src="/Asset 3.svg"
      alt="Abstract decorative shape"
      width={174}
      height={223}
      className="mx-auto w-[120px] h-auto max-w-full max-h-[140px] object-contain"
      priority={false}
    />
  );
}

export function Hero() {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-[85vh] pt-24 pb-6 bg-background relative z-10 overflow-visible">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <div className="inline-block bg-secondary/40 rounded-full px-4 py-2 mb-6">
              <span className="text-primary text-sm font-medium">#قهوة_مختصة</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-tight mb-6 text-balance">
              أقرب لك
              <br />
              <span className="text-accent">مما تتخيل</span>
            </h1>
            <p className="text-primary/70 text-lg mb-8 leading-relaxed max-w-lg">
              من لوبي فندق حفاوة بدأت حكايتنا عام ٢٠١٨، ومن وقتها وحنا نقدم قهوة مختصة مضبوطة وبأجود أنواع البن المختار بعناية.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://qr.finedinemenu.com/44x-drive-thru"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-8 py-6 text-lg group">
                  اطلب الحين
                  <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                </Button>
              </a>
              <Button
                variant="outline"
                onClick={scrollToContact}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full px-8 py-6 text-lg bg-transparent"
              >
                <Phone className="w-5 h-5 ml-2" />
                كلمنا
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-secondary/50">
              <div>
                <div className="text-3xl font-bold text-accent">٢١+</div>
                <div className="text-primary/70 text-sm">فرع بالمملكة</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">٢٠١٨</div>
                <div className="text-primary/70 text-sm">منذ ٢٠١٨</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">٥</div>
                <div className="text-primary/70 text-sm">مدن رئيسية</div>
              </div>
            </div>
          </div>

          {/* Illustration Grid - Like reference image */}
          <div className="order-1 lg:order-2 relative">
            <div className="grid grid-cols-12 grid-rows-6 gap-3 h-[500px]">
              {/* Large card with illustration */}
              <div className="col-span-7 row-span-4 bg-secondary/40 rounded-3xl p-6 flex items-center justify-center relative overflow-hidden">
                <div className="w-48 h-48">
                  <Image
                    src="/Asset 1.svg"
                    alt="أقرب لك مما تتخيل"
                    width={2673}
                    height={1558}
                    className="w-full h-full object-contain"
                    priority
                  />
                </div>
                <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm rounded-full px-3 py-1">
                  <span className="text-primary text-xs font-medium">#اكتشف</span>
                </div>
              </div>
              
              {/* Small card with bean */}
              <div className="col-span-5 row-span-2 bg-muted/50 rounded-3xl p-4 flex items-center justify-center">
                <div className="w-16 h-20">
                  <CoffeeBeanIllustration />
                </div>
              </div>
              
              {/* Abstract shape card */}
              <div className="col-span-5 row-span-2 bg-secondary/60 rounded-3xl overflow-hidden">
                <div className="w-full h-full flex flex-col items-center justify-center text-center">
                  <div className="w-2/3">
                    <AbstractShape1 />
                  </div>
                </div>
              </div>
              
              {/* Bottom row cards */}
              <div className="col-span-4 row-span-2 bg-muted/40 rounded-3xl p-4 flex flex-col justify-center items-center">
                <div className="w-full h-full min-h-[100px] flex items-center justify-center flex-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/Asset%204.svg"
                    alt="شعار 44X للقهوة المختصة"
                    className="w-full h-full max-h-[140px] object-contain object-center"
                  />
                </div>
              </div>
              
              <div className="col-span-4 row-span-2 bg-secondary/30 rounded-3xl p-4 flex items-center justify-center">
                <div className="w-12 h-16 rotate-12">
                  <CoffeeBeanIllustration />
                </div>
              </div>
              
              <div className="col-span-4 row-span-2 bg-primary rounded-3xl p-4 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-primary-foreground/80 text-xs mb-1">منذ</div>
                  <div className="text-2xl font-bold text-primary-foreground">٢٠١٨</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-primary/50">
        <div className="relative w-16 h-16">
          <svg viewBox="0 0 100 100" className="w-full h-full animate-spin-slow" aria-hidden="true">
            <path
              id="textPath"
              d="M50 10 A40 40 0 1 1 49.99 10"
              fill="none"
            />
            <text className="text-[10px] fill-primary/50">
              <textPath href="#textPath">
                مرّر لتحت . مرّر لتحت .
              </textPath>
            </text>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <ArrowLeft className="w-4 h-4 -rotate-90" />
          </div>
        </div>
      </div>
    </section>
  );
}
