import React from "react"
import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Sans_Arabic } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const ibmPlexArabic = IBM_Plex_Sans_Arabic({ 
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: '--font-arabic'
});

const siteUrl = 'https://44x.sa';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'فورتي فور إكس 44X | قهوة مختصة منذ ٢٠١٨ | Forty Four X Specialty Coffee',
    template: '%s | فورتي فور إكس 44X'
  },
  description: 'فورتي فور إكس 44X - قهوة مختصة سعودية منذ ٢٠١٨. أكثر من ٢١ فرع في المدينة المنورة، جدة، تبوك، الرياض، ومكة المكرمة. Forty Four X - Premium Saudi specialty coffee since 2018. حبوب أرابيكا فاخرة وتجربة قهوة مميزة.',
  keywords: [
    // Arabic keywords
    'فورتي فور إكس',
    'فورتي فور اكس',
    '44 اكس',
    '44X',
    'قهوة مختصة',
    'قهوة سعودية',
    'كوفي',
    'كافيه',
    'قهوة المدينة',
    'قهوة جدة',
    'قهوة الرياض',
    'قهوة مكة',
    'قهوة تبوك',
    'حبوب قهوة',
    'قهوة عربية',
    'أفضل قهوة',
    'كوفي شوب',
    'مقهى',
    // English keywords
    'Forty Four X',
    'Forty Four X Coffee',
    'fortyfourx',
    'forty four x',
    '44X Coffee',
    '44X',
    'specialty coffee Saudi Arabia',
    'Saudi coffee',
    'coffee Medina',
    'coffee Jeddah',
    'coffee Riyadh',
    'coffee Makkah',
    'arabica coffee beans',
    'premium coffee KSA',
    'best coffee Saudi',
    'coffee franchise Saudi'
  ],
  authors: [{ name: 'Forty Four X | فورتي فور إكس' }],
  creator: 'Forty Four X',
  publisher: 'Forty Four X',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      'ar-SA': siteUrl,
      'en-SA': `${siteUrl}/en`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    alternateLocale: 'en_US',
    url: siteUrl,
    siteName: 'فورتي فور إكس | Forty Four X',
    title: 'فورتي فور إكس 44X | قهوة مختصة منذ ٢٠١٨ | Forty Four X',
    description: 'فورتي فور إكس - قهوة مختصة سعودية بجودة عالية منذ ٢٠١٨. أكثر من ٢١ فرعاً في المملكة العربية السعودية. Forty Four X - Premium Saudi specialty coffee.',
    images: [
      {
        url: '/1.jpg',
        width: 1200,
        height: 1200,
        alt: 'فورتي فور إكس - قهوة مختصة | Forty Four X Specialty Coffee',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'فورتي فور إكس 44X | Forty Four X Specialty Coffee',
    description: 'قهوة مختصة سعودية منذ ٢٠١٨ - أكثر من ٢١ فرع في المملكة. Premium Saudi specialty coffee since 2018.',
    images: ['/1.jpg'],
    creator: '@44aborashed',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
  category: 'food & beverage',
  icons: {
    icon: '/logo.svg',
    apple: '/logo.svg',
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: '#1a3c68',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${ibmPlexArabic.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
