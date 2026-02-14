"use client";

import { Coffee, Car, Star, Clock, Heart, Zap } from "lucide-react";

// Six-part formula values from the company
const values = [
  {
    icon: Star,
    title: "الجودة هي المعيار",
    description: "أساس شغلنا كله.",
  },
  {
    icon: Heart,
    title: "الولاء",
    description: "علاقة قريبة ومحبة بيننا وبين عملائنا.",
  },
  {
    icon: Zap,
    title: "التطوير",
    description: "دايم نطوّر ونحسّن ونجدّد.",
  },
  {
    icon: Coffee,
    title: "روح الفريق",
    description: "بيئة مريحة لفريقنا، نطلع الإبداع ونطلق الطاقات.",
  },
  {
    icon: Car,
    title: "التجربة المختلفة",
    description: "تجربة مختلفة وفريدة في قهوتنا وحلاّنا ومنتجاتنا.",
  },
  {
    icon: Clock,
    title: "الخدمة السريعة",
    description: "نجهّز الطلبات بسرعة وبالوقت المناسب.",
  },
];

function ArabicaCoffeeIllustration() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
      <image
        href="/Asset 5.svg"
        x="0"
        y="0"
        width="200"
        height="200"
        preserveAspectRatio="xMidYMid meet"
        opacity="0.4"
      />
    </svg>
  );
}

function DriveThruIllustration() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
      <image
        href="/Asset 7.svg"
        x="0"
        y="0"
        width="200"
        height="200"
        preserveAspectRatio="xMidYMid meet"
      />
    </svg>
  );
}

function HotelLobbyIllustration() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
      <image
        href="/Asset 6.svg"
        x="0"
        y="0"
        width="200"
        height="200"
        preserveAspectRatio="xMidYMid meet"
      />
    </svg>
  );
}

export function About() {
  return (
    <section id="about" className="pt-12 pb-20 bg-background relative z-0">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-secondary/40 rounded-full px-4 py-2 mb-4">
            <span className="text-primary text-sm font-medium">#من_نحن</span>
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-balance">
            من المنشأ.. بدأت قصة الاسم
          </h2>
          <p className="text-primary/70 max-w-3xl mx-auto leading-relaxed">
            حبوب الأرابيكا معروفة بجودتها حول العالم، وهي تشكّل حوالي ٧٠٪ من القهوة عالمياً. ومن ٤٤ كروموسوم لحبة الأرابيكا استوحينا اسمنا لنقدّم مذاقاً عميقاً للقهوة المختصة.
          </p>
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-12 gap-4 mb-16">
          {/* Beginning Card */}
          <div className="col-span-12 md:col-span-5 bg-secondary/30 rounded-3xl p-6 flex flex-col justify-center min-h-[280px]">
            <span className="text-accent text-sm font-medium mb-2">#بدايتنا</span>
            <h3 className="text-xl font-bold text-primary mb-3">
              من لوبي فندق حفاوة بدأت الحكاية
            </h3>
            <p className="text-primary/70 text-sm leading-relaxed">
              بدأت حكاية 44X عشان نكون وجهة لعشاق القهوة المختصة، بتركيز على جودة التحضير وأجود أنواع البن المختار بعناية ونحمّصه عندنا، ومعها أصناف حلا ومخبوزات متنوعة.
            </p>
          </div>

          {/* Hotel Illustration */}
          <div className="col-span-6 md:col-span-3 bg-muted/40 rounded-3xl p-4 flex items-center justify-center min-h-[200px]">
            <div className="w-36 h-36">
              <HotelLobbyIllustration />
            </div>
          </div>

          {/* Arabica Illustration */}
          <div className="col-span-6 md:col-span-4 bg-secondary/20 rounded-3xl p-4 flex items-center justify-center min-h-[200px] relative">
            <div className="w-40 h-40">
              <ArabicaCoffeeIllustration />
            </div>
            <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm rounded-full px-3 py-1">
              <span className="text-primary text-xs font-medium">أرابيكا</span>
            </div>
          </div>

          {/* Tasting Experience */}
          <div className="col-span-12 md:col-span-4 bg-muted/30 rounded-3xl p-6 flex flex-col justify-center">
            <span className="text-accent text-sm font-medium mb-2">#تجربة_التذوق</span>
            <h3 className="text-xl font-bold text-primary mb-3">
              تجربة تذوّق على أعلى مستوى
            </h3>
            <p className="text-primary/70 text-sm leading-relaxed">
              نشتري حبوب البن بعناية ونحمّصها بالسعودية عشان نضمن جودة ثابتة وطعم طازج.
            </p>
          </div>

          {/* Drive Through Illustration */}
          <div className="col-span-12 md:col-span-4 bg-secondary/40 rounded-3xl p-4 flex items-center justify-center min-h-[200px]">
            <div className="w-44 h-44">
              <DriveThruIllustration />
            </div>
          </div>

          {/* Drive Through Text */}
          <div className="col-span-12 md:col-span-4 bg-primary rounded-3xl p-6 flex flex-col justify-center text-primary-foreground">
            <span className="text-accent text-sm font-medium mb-2">#صديق_الطريق</span>
            <h3 className="text-xl font-bold mb-3">
              لمزاجك صديق على الطريق
            </h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              نؤمن إن كوب القهوة يضيف لكل لحظة جمالها، عشان كذا أنشأنا فروع الدرايف ثرو لنكون قريبين من عشاق القهوة بكل مكان.
            </p>
          </div>
        </div>

        {/* Changed the Equation */}
        <div className="bg-secondary/20 rounded-3xl p-8 mb-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="inline-block bg-accent/20 rounded-full px-4 py-2 mb-4">
                <span className="text-accent text-sm font-medium">#غيرنا_المعادلة</span>
              </span>
              <h3 className="text-2xl font-bold text-primary mb-4">
                القهوة المختصة.. صارت أقرب للجميع
              </h3>
              <p className="text-primary/70 leading-relaxed">
                كثير كانوا يعتقدون إن مقاهي خدمة السيارات تقدم قهوة سريعة بمعايير أقل. حرصنا ننقل ثقافة القهوة المختصة بمعاييرها وجودة تحضيرها، عشان تكون أقرب للجميع.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-background rounded-2xl p-5 text-center">
                <div className="text-3xl font-bold text-primary">٧٠٪</div>
                <div className="text-primary/60 text-sm">أرابيكا عالمياً</div>
              </div>
              <div className="bg-background rounded-2xl p-5 text-center">
                <div className="text-3xl font-bold text-accent">٥-٧</div>
                <div className="text-primary/60 text-sm">سنوات نضج الشجرة</div>
              </div>
              <div className="bg-primary rounded-2xl p-5 text-center">
                <div className="text-3xl font-bold text-primary-foreground">٤٤</div>
                <div className="text-primary-foreground/70 text-sm">كروموسوم</div>
              </div>
              <div className="bg-muted rounded-2xl p-5 text-center">
                <div className="text-3xl font-bold text-primary">٢١</div>
                <div className="text-primary/60 text-sm">فرع</div>
              </div>
            </div>
          </div>
        </div>

        {/* Six Values - Hexagon Formula */}
        <div className="text-center mb-8">
          <span className="inline-block bg-secondary/40 rounded-full px-4 py-2 mb-4">
            <span className="text-primary text-sm font-medium">#المعادلة_السداسية</span>
          </span>
          <h3 className="text-2xl font-bold text-primary mb-2">قيمنا الستة</h3>
          <p className="text-primary/60">الأسس التي نبني عليها تجربتنا</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {values.map((value, index) => (
            <div
              key={index}
              className={`p-6 rounded-3xl ${
                index === 0 ? "bg-primary text-primary-foreground" :
                index === 1 ? "bg-secondary/40" :
                index === 2 ? "bg-muted/50" :
                index === 3 ? "bg-secondary/30" :
                index === 4 ? "bg-muted/40" :
                "bg-secondary/20"
              } hover:shadow-lg transition-shadow`}
            >
              <div className={`w-12 h-12 rounded-2xl ${index === 0 ? "bg-primary-foreground/20" : "bg-primary"} flex items-center justify-center mb-4`}>
                <value.icon className={`w-6 h-6 ${index === 0 ? "text-primary-foreground" : "text-primary-foreground"}`} />
              </div>
              <h3 className={`text-lg font-bold mb-2 ${index === 0 ? "text-primary-foreground" : "text-primary"}`}>
                {value.title}
              </h3>
              <p className={`text-sm leading-relaxed ${index === 0 ? "text-primary-foreground/80" : "text-primary/70"}`}>
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
