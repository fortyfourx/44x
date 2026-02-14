import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Products } from "@/components/products";
import { Branches } from "@/components/branches";
import { Reviews } from "@/components/reviews";
import { FAQ } from "@/components/faq";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

// JSON-LD Structured Data for SEO
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://44x.sa/#organization",
      "name": "فورتي فور إكس | Forty Four X",
      "alternateName": ["44X", "Forty Four X", "fortyfourx", "forty four x", "فورتي فور اكس", "44 اكس"],
      "url": "https://44x.sa",
      "logo": {
        "@type": "ImageObject",
        "url": "https://44x.sa/logo.svg",
        "width": 512,
        "height": 512
      },
      "description": "فورتي فور إكس - قهوة مختصة سعودية منذ ٢٠١٨. Forty Four X - Premium Saudi specialty coffee since 2018.",
      "foundingDate": "2018",
      "founder": {
        "@type": "Person",
        "name": "أبو راشد"
      },
      "numberOfEmployees": {
        "@type": "QuantitativeValue",
        "minValue": 100
      },
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "المدينة المنورة",
        "addressRegion": "المنطقة الغربية",
        "addressCountry": "SA"
      },
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": "+966559908074",
          "contactType": "customer service",
          "availableLanguage": ["Arabic", "English"]
        }
      ],
      "sameAs": [
        "https://www.instagram.com/44aborashed",
        "https://www.snapchat.com/add/44aborashed",
        "https://www.tiktok.com/@44aborashed",
        "https://wa.me/966559908074"
      ]
    },
    {
      "@type": "CafeOrCoffeeShop",
      "@id": "https://44x.sa/#business",
      "name": "فورتي فور إكس | Forty Four X",
      "alternateName": ["44X Coffee", "Forty Four X Coffee", "44X", "فورتي فور اكس"],
      "image": "https://44x.sa/1.jpg",
      "url": "https://44x.sa",
      "telephone": "+966559908074",
      "email": "alaamarketing@hotmail.com",
      "priceRange": "$$",
      "servesCuisine": "Coffee",
      "menu": "https://qrmnu.com/44aborashed/",
      "acceptsReservations": false,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "طريق الملك عبدالعزيز",
        "addressLocality": "المدينة المنورة",
        "addressRegion": "المنطقة الغربية",
        "postalCode": "42311",
        "addressCountry": "SA"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 24.4539,
        "longitude": 39.6142
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "06:00",
          "closes": "02:00"
        }
      ],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "reviewCount": "5000",
        "bestRating": "5"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "قائمة المنتجات",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Product",
              "name": "حبوب قهوة شلشلي",
              "description": "حبوب قهوة أثيوبية فاخرة"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Product",
              "name": "حبوب قهوة كوستاريكا",
              "description": "حبوب قهوة من كوستاريكا"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Product",
              "name": "حبوب قهوة سيدامو",
              "description": "حبوب قهوة إثيوبية من سيدامو"
            }
          }
        ]
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://44x.sa/#website",
      "url": "https://44x.sa",
      "name": "فورتي فور إكس | Forty Four X",
      "description": "الموقع الرسمي لفورتي فور إكس - قهوة مختصة سعودية",
      "publisher": {
        "@id": "https://44x.sa/#organization"
      },
      "inLanguage": ["ar-SA", "en"],
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://44x.sa/search?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://44x.sa/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "وش قصة اسم فورتي فور إكس (44X)؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "حبوب الأرابيكا فيها ٤٤ كروموسوم، ومن هنا استوحينا اسمنا عشان نوصل مذاق عميق للقهوة المختصة من أصلها."
          }
        },
        {
          "@type": "Question",
          "name": "كم عدد فروع فورتي فور إكس؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "عندنا أكثر من ٢١ فرع في ٥ مدن سعودية: المدينة المنورة، جدة، تبوك، الرياض، ومكة المكرمة."
          }
        },
        {
          "@type": "Question",
          "name": "هل فيه امتياز (فرنشايز) لفورتي فور إكس؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "إيه، نرحّب بالمهتمين بالامتياز. تواصل معنا عبر نموذج التواصل أو الواتساب."
          }
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://44x.sa/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "الرئيسية",
          "item": "https://44x.sa"
        }
      ]
    }
  ]
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen">
        <Header />
        <Hero />
        <About />
        <Products />
        <Branches />
        <Reviews />
        <FAQ />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
