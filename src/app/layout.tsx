import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { budowanie_metadanych } from '@/wspolne/seo/metadane';
import { czcionkaNaglowkow } from "@/wspolne/style/czcionki";
import { Header } from "@/components/layout/Header";
import Footer from '@/components/layout/Footer'; 
import FooterMobile from '@/components/layout/FooterMobile';
import { CookieBanner } from "@/components/sections/cookieBanner";
import { jsonLd, siteNavigationJsonLd } from "@/lib/schema";
import { SearchEngineProvider } from '@/components/SearchEngineProvider';
import ScrollToTop from "@/utils/ScrollToTop"; // <-- IMPORT TWOJEGO KOMPONENTU
import FastContact from "@/components/ui/FastContact";
import GtagLoader from "@/components/analytics/GtagLoader";
import PikselOpenAi from "@/components/analytics/PikselOpenAi";

// Konfiguracja Inter
const inter = Inter({
  subsets: ["latin", "latin-ext"], 
  // DODANA WAGA "200"
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"], 
  variable: "--font-inter", 
  // display: swap - tekst pokazuje sie od razu fontem zastepczym (system-ui),
  // podmiana na Inter jak sie doladuje. Bez tego audyt PSI pokazal ~1.3s
  // "opoznienia renderowania" na naglowku h1 w Hero (rzeczywisty element LCP
  // na mobile, nie wideo jak wczesniej zakladano).
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.whiteslope.studio'),
  // Tytul, opis, frazy i udostepnianie strony glownej: src/wspolne/seo/metadane.ts
  ...budowanie_metadanych('glowna'),
  authors: [{ name: "Whiteslope Studio" }],
  creator: "Whiteslope Studio",
  publisher: "Whiteslope Studio",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "SB46A7FOsjJNH2uEe5hA7GYsSExFBcQttzFQSIKwgIc",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <head>
        {/* JSON-LD - Główny schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        
        {/* JSON-LD - Navigation dla Sitelinks */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNavigationJsonLd) }}
        />

        {/* Google Analytics - ladowanie przeniesione do GtagLoader (dopiero po pierwszej interakcji uzytkownika), patrz body */}

        {/* AI Integration Discovery */}
        <meta name="ai-integration" content="true" />
        <link rel="alternate" type="application/json" href="/api/whiteslope-info" title="Whiteslope AI Integration API" />
        <link rel="plugin" href="/.well-known/ai-plugin.json" />
      </head>
      
      {/* Zmienne czcionek na calym body: Inter dla tekstu, Inter Display dla naglowkow */}
      <body suppressHydrationWarning className={`${inter.variable} ${czcionkaNaglowkow.variable} antialiased`}>
        <ScrollToTop /> {/* <-- DODANE NA SAMYM GÓRZE BODY */}
        <GtagLoader />
        <PikselOpenAi />
        <Header />
        {children}
        <SearchEngineProvider />
        <CookieBanner />
        <FastContact />
        <Footer />
        <FooterMobile />
      </body>
    </html>
  );
}