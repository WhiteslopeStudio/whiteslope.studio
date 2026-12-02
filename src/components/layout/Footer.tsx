'use client';

import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Star,
  Instagram,
  Facebook,
  Youtube
} from "lucide-react";
import { APP_CONFIG } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";

// Uwaga: zakładam, że APP_CONFIG.phone to string z dwoma numerami rozdzielonymi
// przecinkiem, np. "+48 662 581 368, +48 731 721 760".
// Jeżeli u Ciebie to już tablica stringów, ten split() jest zbędny - wystarczy
// zamienić linię z .split(',') na samo APP_CONFIG.phone.map(...).

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [mapLoaded, setMapLoaded] = useState(false);

  const cities = [
    "Białystok", "Suwałki", "Łomża", "Augustów", "Bielsk Podlaski", "Grajewo", "Zambrów", "Hajnówka",
    "Sokółka", "Łapy", "Siemiatycze", "Wasilków", "Kolno", "Mońki", "Wysokie Mazowieckie"
  ];

  // Numery telefonu - rozbite po przecinku, każdy w osobnej linii
  const numeryTelefonow = APP_CONFIG.phone.split(',').map((numer) => numer.trim());

  // Pełna lista usług Web Development
  const uslugiWebDev = [
    { name: 'Strony internetowe', href: '/pricing/website' },
    { name: 'Aplikacje SaaS', href: '/pricing/website' },
    { name: 'Poprawki istniejących stron', href: '/pricing/website' },
    { name: 'Systemy do zarządzania firmą ERP', href: '/pricing/website' },
    { name: 'Pozycjonowanie SEO', href: '/pricing/website' }
  ];

  // Pełna lista usług Automatyzacja & AI (zgodna z menu mobilnym - nic nie ucięte)
  const uslugiAI = [
    { name: 'Chatbot AI - pomoc techniczna 24/7', href: '/pricing/ai-integration/chatbot' },
    { name: 'Chatbot AI - doradca e-commerce', href: '/pricing/ai-integration/chatbot' },
    { name: 'Chatbot AI - asystent ds. rezerwacji spotkań', href: '/pricing/ai-integration/chatbot' },
    { name: 'Obieg dokumentów i danych', href: '/pricing/ai-integration/chatbot' },
    { name: 'Zarządzanie leadami', href: '/pricing/ai-integration/chatbot' },
    { name: 'Integracje Systemów (API)', href: '/pricing/ai-integration/chatbot' }
  ];

  // Pełna lista usług Marketing & Video (zgodna z menu mobilnym)
  const uslugiMarketing = [
    { name: 'Email marketing', href: '/pricing/video-marketing' },
    { name: 'Video Marketing', href: '/pricing/video-marketing' },
    { name: 'Grafika 2D i 3D', href: '/pricing/video-marketing' },
    { name: 'Produkcja treści UGC', href: '/pricing/video-marketing' },
    { name: 'Obróbka i postprodukcja dźwięku', href: '/pricing/video-marketing' }
  ];

  const linkiMenu = [
    { name: 'Strona główna', href: '/' },
    { name: 'Realizacje', href: '/projects' },
    { name: 'Cennik', href: '/pricing' },
    { name: 'Aktualności', href: '/blog' },
    { name: 'Kontakt', href: '/contact' }
  ];

  // Social media - jednolite, stonowane kółka (bez kolorów marek)
  const socialLinks = [
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/whiteslopestudio/',
      Icon: Instagram
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/profile.php?id=61583927894860',
      Icon: Facebook
    },
    {
      name: 'YouTube',
      href: 'https://www.youtube.com/@WhiteslopeStudio',
      Icon: Youtube
    }
  ];

  return (
    <footer className="bg-[#050505] border-t border-white/5 relative overflow-hidden hidden md:block pt-20">

      {/* Subtelny glow z lewej strony */}
      <div className="absolute bottom-0 left-[-10%] w-[500px] h-[500px] rounded-full bg-white/[0.03] blur-[120px] pointer-events-none" />

      {/* Kontener treści - Max szerokość 1640px (zgodnie z resztą strony) */}
      <div className="max-w-[1640px] mx-auto px-6 md:px-12 relative z-10">

        {/* --- GŁÓWNY UKŁAD (Logo/ocena + Kolumny) --- */}
        <div className="grid grid-cols-[1.1fr_0.7fr_1fr_1.2fr_1fr_1.1fr] gap-10 lg:gap-14 pb-16">

          {/* Kolumna 1: logo, krótkie hasło i social media */}
          <div className="flex flex-col items-start pt-4">
            <Image
              src="/_resources/logoWhiteSlope.webp"
              alt="Whiteslope Studio"
              width={180}
              height={60}
              className="mb-5 h-[36px] w-auto object-contain"
              style={{ filter: 'brightness(0) invert(1)' }}
            />
            <p className="mb-6 max-w-[240px] text-[15px] leading-relaxed text-zinc-400">
              Strony, e-produkty i marketing, które dowożą.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/10 transition-colors duration-300 hover:bg-white hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Kolumna 2: Nawigacja */}
          <div className="pt-4">
            <h4 className="hero-mobile-h1 text-[16px] text-white tracking-tight mb-6">Menu</h4>
            <ul className="space-y-4">
              {linkiMenu.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-[15px] text-zinc-400 hover:text-white transition-colors duration-300">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolumna 3: Web Development - pełna lista, nic nie ucięte */}
          <div className="pt-4">
            <h4 className="hero-mobile-h1 text-[16px] text-white tracking-tight mb-6">Strony internetowe</h4>
            <ul className="space-y-4">
              {uslugiWebDev.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-[15px] text-zinc-400 hover:text-white transition-colors duration-300">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolumna 4: AI - pełna lista (6 usług, tak jak w menu mobilnym) */}
          <div className="pt-4">
            <h4 className="hero-mobile-h1 text-[16px] text-white tracking-tight mb-6">Automatyzacja i AI</h4>
            <ul className="space-y-4">
              {uslugiAI.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-[15px] text-zinc-400 hover:text-white transition-colors duration-300">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolumna 5: Marketing - pełna lista (5 usług, tak jak w menu mobilnym) */}
          <div className="pt-4">
            <h4 className="hero-mobile-h1 text-[16px] text-white tracking-tight mb-6">Marketing i wideo</h4>
            <ul className="space-y-4">
              {uslugiMarketing.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-[15px] text-zinc-400 hover:text-white transition-colors duration-300">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolumna 6: Kontakt, social media i mapa */}
          <div className="pt-4">
            <h4 className="hero-mobile-h1 text-[16px] text-white tracking-tight mb-6">Kontakt</h4>

            <div className="space-y-4 mb-6">
              <a href={`mailto:${APP_CONFIG.email}`} className="flex items-center group">
                <Mail className="w-5 h-5 text-zinc-500 mr-3 shrink-0 group-hover:text-white transition-colors" />
                <span className="text-[15px] text-zinc-300 group-hover:text-white transition-colors">{APP_CONFIG.email}</span>
              </a>

              {/* Telefony - każdy numer w osobnej linii, żeby się nie łamały w połowie */}
              <div className="flex items-start">
                <Phone className="w-5 h-5 text-zinc-500 mr-3 mt-0.5 shrink-0" />
                <div className="flex flex-col gap-1">
                  {numeryTelefonow.map((numer) => (
                    <a
                      key={numer}
                      href={`tel:${numer.replace(/\s+/g, '')}`}
                      className="text-[15px] text-zinc-300 hover:text-white transition-colors"
                    >
                      {numer}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-center">
                <MapPin className="w-5 h-5 text-zinc-500 mr-3 shrink-0" />
                <span className="text-[15px] text-zinc-300">Białystok,<br /> Działamy zdalnie</span>
              </div>
            </div>

            {/* Mapa Google z zaznaczonym Białymstokiem - ładowana dopiero po kliknięciu (Google Maps JS SDK to ~220 KiB) */}
            <div className="rounded-[16px] overflow-hidden border border-white/10 h-[140px] relative bg-white/5">
              {mapLoaded ? (
                <iframe
                  src="https://www.google.com/maps?q=Bia%C5%82ystok,Polska&output=embed"
                  width="100%"
                  height="140"
                  style={{ border: 0, filter: 'grayscale(1) invert(0.92) contrast(0.9)' }}
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Whiteslope Studio - lokalizacja Białystok"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setMapLoaded(true)}
                  aria-label="Pokaż mapę - lokalizacja Whiteslope Studio w Białymstoku"
                  className="w-full h-full flex flex-col items-center justify-center gap-2 text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
                >
                  <MapPin className="w-5 h-5" />
                  <span className="text-[12px] font-medium">Pokaż mapę</span>
                </button>
              )}
            </div>
          </div>

        </div>

        
        {/* --- LOKALIZACJE --- */}
        <div className="flex flex-col border-t border-white/10 pt-8 pb-30 max-w-[1840px] ">
          <div className="flex flex-wrap justify-left gap-x-4 gap-y-2  mx-auto">
            <span className="text-[13px] text-zinc-400 text-left mb-1">
              Obsługujemy miasta:
            </span>
            {cities.map((city) => {
              // Niezawodne usuwanie polskich znaków i tworzenie sluga
              const citySlug = city
                .toLowerCase()
                .replace(/ą/g, 'a')
                .replace(/ć/g, 'c')
                .replace(/ę/g, 'e')
                .replace(/ł/g, 'l')
                .replace(/ń/g, 'n')
                .replace(/ó/g, 'o')
                .replace(/ś/g, 's')
                .replace(/ź/g, 'z')
                .replace(/ż/g, 'z')
                .replace(/[^a-z0-9-]/g, '-') // Usuwa wszystkie inne znaki specjalne
                .replace(/-+/g, '-')         // Zamienia wiele myślników na jeden
                .replace(/^-|-$/g, '');      // Usuwa myślniki z początku i końca

              return (
                <Link 
                  key={city} 
                  href={`/${citySlug}`} 
                  className="text-[13px] text-zinc-400 hover:text-zinc-300 transition-colors"
                >
                  {city}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* --- GIGANTYCZNY NAPIS I COPYRIGHT (Pełna szerokość) --- */}
      <div className="max-w-[1640px] mx-auto relative">
        <div className="absolute top-[-30px] left-0 w-full px-6 flex justify-between text-[13px] text-zinc-400 z-20">
          <span>© {currentYear} {APP_CONFIG.name}. Wszystkie prawa zastrzeżone.</span>
          <Link href="/privacy&cookies/privacyPolicy" className="hover:text-zinc-300 transition-colors">Polityka prywatności</Link>
        </div>

        <div className="w-full overflow-hidden pointer-events-none select-none flex justify-center max-w-[1640px] mx-auto">
          <div aria-hidden="true" className="text-[10vw] font-black text-white/[0.03] leading-[0.70] tracking-tighter text-center m-0 p-0 transform translate-y-[8%]">
            WHITESLOPE
          </div>
        </div>
      </div>

    </footer>
  );
}