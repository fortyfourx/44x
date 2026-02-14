"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const reviews = [
  {
    name: "أحمد الخالدي",
    location: "جدة",
    rating: 5,
    text: "محاصيلهم فنانة",
    handle: "@ahmad_k",
  },
  {
    name: "سارة العتيبي",
    location: "الرياض",
    rating: 5,
    text: "طعم يفوز",
    handle: "@sara_otb",
  },
  {
    name: "محمد القحطاني",
    location: "المدينة المنورة",
    rating: 5,
    text: "قهوة ولا أروع",
    handle: "@moh_q",
  },
];

function CustomerIllustration({ variant = 1 }: { variant?: number }) {
  const colors = variant === 1 ? ["#1a3c68", "#96b3dd"] : variant === 2 ? ["#dabaa8", "#1a3c68"] : ["#96b3dd", "#dabaa8"];
  return (
    <svg viewBox="0 0 60 60" className="w-full h-full" aria-hidden="true">
      <circle cx="30" cy="30" r="28" fill={colors[0]} opacity="0.2" />
      <circle cx="30" cy="22" r="10" fill={colors[0]} />
      <path
        d="M15 45 Q15 35 30 35 Q45 35 45 45"
        fill={colors[0]}
      />
    </svg>
  );
}

function CoffeeLogoIllustration() {
  return (
    <img
      src="/logo.svg"
      alt="شعار 44X"
      className="w-full h-full"
    />
  );
}

export function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <span className="inline-block bg-background rounded-full px-4 py-2 mb-4">
              <span className="text-primary text-sm font-medium">#آراء_عملائنا</span>
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary text-balance">
              وش يقولون عملائنا
            </h2>
          </div>
          <div className="flex items-center gap-3 mt-4 md:mt-0">
            <span className="text-primary/50 text-sm hidden sm:block">#آراء</span>
            <Button
              variant="outline"
              size="icon"
              onClick={prevReview}
              className="rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextReview}
              className="rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Grid Layout like reference */}
        <div className="grid grid-cols-12 gap-4">
          {/* Image collage cards */}
          <div className="col-span-6 md:col-span-3 bg-secondary/40 rounded-3xl p-4 min-h-[180px] flex items-center justify-center relative overflow-hidden">
            <div className="w-20 h-20">
              <CustomerIllustration variant={1} />
            </div>
            <div className="absolute top-3 left-3 bg-background/80 backdrop-blur-sm rounded-full px-2 py-0.5">
              <span className="text-primary text-[10px] font-medium">#اكتشف</span>
            </div>
          </div>
          

          <div className="col-span-12 md:col-span-3 row-span-2 bg-secondary/30 rounded-3xl p-4 flex items-center justify-center relative">
            <div className="w-24 h-24">
              <CoffeeLogoIllustration />
            </div>
            <div className="absolute bottom-4 right-4 bg-background/80 backdrop-blur-sm rounded-full px-3 py-1">
              <span className="text-primary text-xs font-medium">قهوة</span>
            </div>
          </div>

          {/* Review card */}
          <div className="col-span-12 md:col-span-3 row-span-2 bg-background rounded-3xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1 mb-4">
                {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <blockquote className="text-primary font-medium leading-relaxed mb-4">
                "{reviews[currentIndex].text}"
              </blockquote>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <CustomerIllustration variant={currentIndex + 1} />
              </div>
              <div>
                <div className="font-bold text-primary text-sm">{reviews[currentIndex].name}</div>
                <div className="text-primary/50 text-xs">{reviews[currentIndex].handle}</div>
              </div>
            </div>
          </div>

          {/* Stats card */}
          <div className="col-span-6 md:col-span-3 bg-primary rounded-3xl p-5 flex flex-col items-center justify-center text-center">
            <div className="text-3xl font-bold text-primary-foreground">+٥٠٠٠</div>
            <div className="text-primary-foreground/70 text-xs mt-1">عميل مبسوط</div>
          </div>


          {/* Dots indicator */}
          <div className="col-span-12 flex items-center justify-center gap-2 mt-4">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex ? "w-8 bg-accent" : "w-2 bg-secondary"
                }`}
                aria-label={`عرض الرأي ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
