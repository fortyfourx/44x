"use client";

import { MapPin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const cities = [
  {
    name: "المدينة المنورة",
    branches: [
      { name: "فرع سكني", type: "درايف ثرو", url: "https://maps.app.goo.gl/8ZKSpNFjkwq1V3WHA" },
      { name: "فرع حفاوة", type: "جلسات داخلية", url: "https://maps.app.goo.gl/mcLp79TACQoXCNMg8" },
      { name: "فرع سلطانة", type: "جلسات داخلية", url: "https://maps.app.goo.gl/aU9Q6MoN3ogtTuA57" },
      { name: "فرع الأعمال", type: "جلسات داخلية", url: "https://www.google.com/maps/dir//FPC5%2BP9P" },
      { name: "فرع الحديقة", type: "درايف ثرو", url: "https://maps.app.goo.gl/vRiPh1rpiFi5NUc98" },
      { name: "فرع السلام", type: "درايف ثرو", url: "https://maps.app.goo.gl/NZwFU4eXWSP8iWh48" },
      { name: "فرع التلال", type: "درايف ثرو", url: "https://www.google.com/maps?q=24.4025278,39.5919444" },
      { name: "فرع العزيزية", type: "درايف ثرو", url: "https://maps.app.goo.gl/5kCeWEbdSaCE5VHR9" },
      { name: "فرع طريق قباء", type: "درايف ثرو", url: "https://maps.app.goo.gl/KoSs66dNF663iPvv8" },
      { name: "فرع مهزور", type: "درايف ثرو", url: "https://maps.app.goo.gl/1Y27sQvj8GiJd9xu7" },
      { name: "فرع شارع ساري", type: "درايف ثرو", url: "https://maps.app.goo.gl/jJvZJgUaeVbPVo1Y7" },
      { name: "فرع دوار السلام", type: "درايف ثرو", url: "https://maps.app.goo.gl/shutFAgQB7HsZ36p8" },
      { name: "فرع بترومين", type: "درايف ثرو", url: "https://maps.app.goo.gl/BPKpqZuP4oZGXLED7" },
      { name: "فرع مهزور الدائري", type: "درايف ثرو", url: "https://maps.app.goo.gl/8oNAFjYEUrM8beV67" },
    ],
    highlight: true,
  },
  {
    name: "جدة",
    branches: [
      { name: "فرع أبحر الشمالية", type: "درايف ثرو", url: "https://maps.app.goo.gl/FCLxcZuP6FVm6L1p7" },
      { name: "فرع أبحر الجنوبية", type: "درايف ثرو", url: "https://maps.app.goo.gl/rVygUvaWkCFtKCfB7" },
    ],
    highlight: false,
  },
  {
    name: "الرياض",
    branches: [
      { name: "فرع النرجس", type: "درايف ثرو", url: "https://goo.gl/maps/4CGceDGvZ7kEpCpr8" },
      { name: "فرع الربوة", type: "درايف ثرو", url: "https://maps.app.goo.gl/q9wgfS2A41WczSyC6" },
    ],
    highlight: false,
  },
  {
    name: "مكة المكرمة",
    branches: [
      { name: "فرع النسيم", type: "درايف ثرو", url: "https://maps.app.goo.gl/b6iuSkAKfhskebAe7" },
    ],
    highlight: true,
  },
  {
    name: "تبوك",
    branches: [
      { name: "فرع مجمع ستيشن 67", type: "درايف ثرو", url: "https://goo.gl/maps/aP2tiqBdNKVTMeAv7" },
      { name: "فرع العليا", type: "درايف ثرو", url: "https://maps.app.goo.gl/X4cTaK6bkp8cwv5G7" },
    ],
    highlight: false,
  },
];

function MapIllustration() {
  const branchPins = [
    { x: 80, y: 78 },   // Tabuk
    { x: 122, y: 128 }, // Medina
    { x: 146, y: 150 }, // Jeddah (approx. west of Makkah)
    { x: 152, y: 155 }, // Makkah
    { x: 210, y: 141 }, // Riyadh
  ];

  return (
    <svg viewBox="0 0 400 250" className="w-full h-full" aria-hidden="true">
      <image
        href="/sa.svg?v=1"
        x="40"
        y="25"
        width="320"
        height="200"
        preserveAspectRatio="xMidYMid meet"
      />
      <g>
        {branchPins.map((pin, index) => (
          <g key={index} transform={`translate(${pin.x}, ${pin.y})`}>
            <circle cx="0" cy="0" r="6" fill="#e11d48" stroke="#ffffff" strokeWidth="2" />
            <circle cx="0" cy="0" r="2" fill="#ffffff" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function Branches() {
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const totalBranches = cities.reduce((sum, city) => sum + city.branches.length, 0);

  return (
    <section id="branches" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-secondary/40 rounded-full px-4 py-2 mb-4">
            <span className="text-primary text-sm font-medium">#فروعنا</span>
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-balance">
            قريبين منك
          </h2>
          <p className="text-primary/70 max-w-2xl mx-auto">
            {totalBranches} فرع في {cities.length} مدن رئيسية داخل السعودية
          </p>
        </div>

        {/* Grid Layout like reference */}
        <div className="grid grid-cols-12 gap-4">
          {/* Map Illustration */}
          <div className="col-span-12 lg:col-span-7 bg-secondary/20 rounded-3xl p-6 min-h-[300px] relative overflow-hidden">
            <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm rounded-full px-3 py-1">
              <span className="text-primary text-xs font-medium">#المواقع</span>
            </div>
            <div className="w-full h-full flex items-center justify-center">
              <MapIllustration />
            </div>
          </div>

          {/* Stats Card */}
          <div className="col-span-6 lg:col-span-2 bg-primary rounded-3xl p-6 flex flex-col items-center justify-center text-center">
            <div className="text-5xl font-bold text-primary-foreground">{totalBranches}</div>
            <div className="text-primary-foreground/70 text-sm mt-2">فرع</div>
          </div>

          {/* Cities Card */}
          <div className="col-span-6 lg:col-span-3 bg-muted/40 rounded-3xl p-6 flex flex-col items-center justify-center text-center">
            <div className="text-5xl font-bold text-primary">{cities.length}</div>
            <div className="text-primary/70 text-sm mt-2">مدن رئيسية</div>
          </div>

          {/* City Cards */}
          {cities.map((city, index) => (
            <div
              key={index}
              className={`col-span-6 md:col-span-4 lg:col-span-2 first:lg:col-span-3 last:lg:col-span-3 p-5 rounded-3xl transition-all cursor-pointer ${
                city.highlight ? "bg-accent text-accent-foreground" : "bg-secondary/30"
              } ${selectedCity === city.name ? "ring-2 ring-accent shadow-lg" : "hover:shadow-lg"}`}
              onClick={() => setSelectedCity(selectedCity === city.name ? null : city.name)}
            >
              <div
                className={`w-10 h-10 rounded-full mb-3 flex items-center justify-center ${
                  city.highlight ? "bg-accent-foreground/20" : "bg-primary"
                }`}
              >
                <MapPin
                  className={`w-5 h-5 ${city.highlight ? "text-accent-foreground" : "text-primary-foreground"}`}
                />
              </div>
              <h3 className={`font-bold text-base mb-1 ${city.highlight ? "" : "text-primary"}`}>
                {city.name}
              </h3>
              <p className={`text-sm ${city.highlight ? "opacity-80" : "text-primary/70"}`}>
                {city.branches.length} {city.branches.length > 2 ? "فروع" : "فرع"}
              </p>
            </div>
          ))}

          {/* CTA Card */}
          <div className="col-span-6 md:col-span-4 lg:col-span-2 bg-secondary/50 rounded-3xl p-5 flex items-center justify-center text-center">
            <a
              href="https://maps.app.goo.gl/LiLqXsQJpxTUZnJ66"
              target="_blank"
              rel="noopener noreferrer"
              className="text-center group"
            >
              <div className="text-primary font-bold text-lg mb-2 group-hover:text-accent transition-colors">
                المقر الرئيسي
              </div>
              <div className="text-primary/60 text-sm flex items-center gap-1 justify-center">
                المدينة المنورة
                <ExternalLink className="w-3 h-3" />
              </div>
            </a>
          </div>
        </div>

        {/* Selected City Branches */}
        {selectedCity && (
          <div className="mt-8 bg-secondary/20 rounded-3xl p-6 animate-in slide-in-from-top-4 duration-300">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-primary">
                فروع {selectedCity}
              </h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedCity(null)}
                className="rounded-full text-xs bg-transparent border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                سكر
              </Button>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {cities
                .find((c) => c.name === selectedCity)
                ?.branches.map((branch, idx) => (
                  <a
                    key={idx}
                    href={branch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-background rounded-2xl p-4 hover:shadow-lg transition-shadow group"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-bold text-primary text-sm group-hover:text-accent transition-colors">
                          {branch.name}
                        </h4>
                        <span className="text-xs text-primary/60">{branch.type}</span>
                      </div>
                      <ExternalLink className="w-4 h-4 text-primary/40 group-hover:text-accent transition-colors" />
                    </div>
                  </a>
                ))}
            </div>
          </div>
        )}

        {/* Delivery Apps Section */}
        <div className="mt-12 bg-muted/40 rounded-3xl p-8">
          <h3 className="text-xl font-bold text-primary mb-6 text-center">اطلب الحين عبر تطبيقات التوصيل</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://jahez.link/9RE72NlODyb"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-background rounded-2xl px-6 py-4 hover:shadow-lg transition-shadow flex items-center gap-3 min-w-[140px] justify-center"
            >
              <span className="font-bold text-primary">جاهز</span>
            </a>
            <a
              href="https://hungerstation.com/sa-ar/restaurant/%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9-%D8%A7%D9%84%D9%85%D9%86%D9%88%D8%B1%D8%A9/%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D9%82%D8%A9/63020"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-background rounded-2xl px-6 py-4 hover:shadow-lg transition-shadow flex items-center gap-3 min-w-[140px] justify-center"
            >
              <span className="font-bold text-primary">هنقرستيشن</span>
            </a>
            <a
              href="https://url.mykeeta.com/qM3Atcxz"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-background rounded-2xl px-6 py-4 hover:shadow-lg transition-shadow flex items-center gap-3 min-w-[140px] justify-center"
            >
              <span className="font-bold text-primary">كيتا</span>
            </a>
            <a
              href="https://thechefzco-alternate.app.link/aqLr8RZ5XDb"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-background rounded-2xl px-6 py-4 hover:shadow-lg transition-shadow flex items-center gap-3 min-w-[140px] justify-center"
            >
              <span className="font-bold text-primary">ذا شفز</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
