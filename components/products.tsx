"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";

const coffeeBeans = [
  {
    name: "شلشلي",
    nameEn: "Chelchele",
    origin: "إثيوبيا",
    description: "نكهات الفواكه الاستوائية مع حموضة زاهية ورائحة الياسمين.",
    tag: "الأكثر مبيعاً",
  },
  {
    name: "كوستاريكا",
    nameEn: "Costa Rica",
    origin: "كوستاريكا",
    description: "قوام ناعم مع نكهات العسل والبرتقال. توازن مثالي.",
    tag: "مميز",
  },
  {
    name: "سيناكو",
    nameEn: "Sinaku",
    origin: "إندونيسيا",
    description: "قوام ثقيل مع نكهات الأرز والأعشاب. فريد من نوعه.",
    tag: "نادر",
  },
  {
    name: "سيدامو",
    nameEn: "Sidamo",
    origin: "إثيوبيا",
    description: "نكهات التوت البري والليمون. حموضة منعشة ورائعة.",
    tag: "",
  },
  {
    name: "سانتوس",
    nameEn: "Santos",
    origin: "البرازيل",
    description: "نكهة الجوز والشوكولاتة. قوام متوسط مثالي للمبتدئين.",
    tag: "للمبتدئين",
  },
];

const productImages = ["/1.jpg", "/2.jpg", "/3.jpg", "/4.jpg", "/5.jpg"];

export function Products() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollStart, setCanScrollStart] = useState(false);
  const [canScrollEnd, setCanScrollEnd] = useState(true);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [canScrollLeft, setCanScrollLeft] = useState(false);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      // In RTL, scrollLeft is negative (starts at 0, goes negative as you scroll)
      const maxScroll = scrollWidth - clientWidth;
      // For RTL: scrollLeft starts at 0 and goes negative
      setCanScrollStart(Math.abs(scrollLeft) > 10);
      setCanScrollEnd(Math.abs(scrollLeft) < maxScroll - 10);
      setCanScrollRight(Math.abs(scrollLeft) < maxScroll - 10);
      setCanScrollLeft(Math.abs(scrollLeft) > 10);
    }
  };

  const scroll = (direction: "start" | "end") => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      // In RTL, to scroll "forward" (reveal more content on the left), we scroll with negative value
      // To scroll "backward" (reveal content on the right), we scroll with positive value
      scrollRef.current.scrollBy({
        left: direction === "end" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkScroll, 300);
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="products" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <span className="inline-block bg-background rounded-full px-4 py-2 mb-4">
              <span className="text-primary text-sm font-medium">#حبوب_القهوة</span>
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary text-balance">
              محاصيلنا المختارة
            </h2>
          </div>
          <div className="flex items-center gap-3 mt-4 md:mt-0">
            <span className="text-primary/70 ml-4 hidden sm:block">#بن_مختص</span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("start")}
              disabled={!canScrollStart}
              className="rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent disabled:opacity-30"
            >
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("end")}
              disabled={!canScrollEnd}
              className="rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent disabled:opacity-30"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Products Carousel */}
        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {/* Trend Products Card */}
          <div className="flex-shrink-0 w-64 snap-start">
            <div className="bg-muted/50 rounded-3xl p-6 h-full flex flex-col justify-between min-h-[380px]">
              <div>
                <h3 className="text-xl font-bold text-primary mb-4">محاصيل البن الرائجة</h3>
                <p className="text-primary/60 text-sm">جرّب أفضل محاصيل البن المختارة بعناية من مزارع موثوقة حول العالم.</p>
              </div>
              <a
                href="https://qr.finedinemenu.com/44x-drive-thru"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent w-12 h-12 mt-4"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </a>
            </div>
          </div>

          {/* Coffee Bean Cards */}
          {coffeeBeans.map((bean, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-72 snap-start bg-background rounded-3xl overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="relative h-48 bg-secondary/30 flex items-center justify-center overflow-hidden">
                <img
                  src={productImages[index % productImages.length]}
                  alt={`حبوب قهوة ${bean.name}`}
                  className="w-full h-full object-cover"
                />
                {bean.tag && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-medium">
                      {bean.tag}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-lg font-bold text-primary">{bean.name}</h3>
                  <span className="text-primary/40 text-sm">{bean.nameEn}</span>
                </div>
                <p className="text-accent text-xs font-medium mb-2">{bean.origin}</p>
                <p className="text-primary/70 text-sm leading-relaxed mb-4">
                  {bean.description}
                </p>
                <a
                  href="https://qr.finedinemenu.com/44x-drive-thru"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button
                    variant="outline"
                    className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full text-sm bg-transparent"
                  >
                    اطلب الحين
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
