'use client';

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
import MapaZaZgoda from '@/components/cookies/MapaZaZgoda';
import PrzyciskUstawienCookies from '@/components/cookies/PrzyciskUstawienCookies';
import { HasloStopki } from '@/domeny/stopka/HasloStopki';
import { useTresciStopki } from '@/domeny/stopka/tresci';
import { budowanie_adresu, rozpoznawanie_jezyka } from '@/wspolne/i18n/jezyki';
import { usePathname } from 'next/navigation';

// Uwaga: zakładam, że APP_CONFIG.phone to string z dwoma numerami rozdzielonymi
// przecinkiem, np. "+48 662 581 368, +48 731 721 760".
// Jeżeli u Ciebie to już tablica stringów, ten split() jest zbędny - wystarczy
// zamienić linię z .split(',') na samo APP_CONFIG.phone.map(...).

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const tresci = useTresciStopki();
  const jezyk = rozpoznawanie_jezyka(usePathname());
  const budowanie_menu = (adres: string) => (adres === '/' ? budowanie_adresu(adres, jezyk) : adres);

  const cities = [
    "Białystok", "Suwałki", "Łomża", "Augustów", "Bielsk Podlaski", "Grajewo", "Zambrów", "Hajnówka",
    "Sokółka", "Łapy", "Siemiatycze", "Wasilków", "Kolno", "Mońki", "Wysokie Mazowieckie"
  ];

  // Numery telefonu - rozbite po przecinku, każdy w osobnej linii
  const numeryTelefonow = APP_CONFIG.phone.split(',').map((numer) => numer.trim());

  const adresyMenu = [
    '/',
    '/projects',
    '/pricing',
    '/blog',
    '/contact',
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
              {tresci.opis}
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
            <h4 className="hero-mobile-h1 text-[16px] text-white tracking-tight mb-6">{tresci.naglowki.menu}</h4>
            <ul className="space-y-4">
              {tresci.menu.map((nazwa, numer) => (
                <li key={nazwa}>
                  <Link href={budowanie_menu(adresyMenu[numer])} className="text-[15px] text-zinc-400 hover:text-white transition-colors duration-300">
                    {nazwa}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolumna 3: Web Development - pełna lista, nic nie ucięte */}
          <div className="pt-4">
            <h4 className="hero-mobile-h1 text-[16px] text-white tracking-tight mb-6">{tresci.naglowki.strony}</h4>
            <ul className="space-y-4">
              {tresci.strony.map((nazwa) => (
                <li key={nazwa}>
                  <Link href="/pricing/website" className="text-[15px] text-zinc-400 hover:text-white transition-colors duration-300">
                    {nazwa}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolumna 4: AI - pełna lista (6 usług, tak jak w menu mobilnym) */}
          <div className="pt-4">
            <h4 className="hero-mobile-h1 text-[16px] text-white tracking-tight mb-6">{tresci.naglowki.automatyzacje}</h4>
            <ul className="space-y-4">
              {tresci.automatyzacje.map((nazwa) => (
                <li key={nazwa}>
                  <Link href="/pricing/ai-integration/chatbot" className="text-[15px] text-zinc-400 hover:text-white transition-colors duration-300">
                    {nazwa}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolumna 5: Marketing - pełna lista (5 usług, tak jak w menu mobilnym) */}
          <div className="pt-4">
            <h4 className="hero-mobile-h1 text-[16px] text-white tracking-tight mb-6">{tresci.naglowki.marketing}</h4>
            <ul className="space-y-4">
              {tresci.marketing.map((nazwa) => (
                <li key={nazwa}>
                  <Link href="/pricing/video-marketing" className="text-[15px] text-zinc-400 hover:text-white transition-colors duration-300">
                    {nazwa}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolumna 6: Kontakt, social media i mapa */}
          <div className="pt-4">
            <h4 className="hero-mobile-h1 text-[16px] text-white tracking-tight mb-6">{tresci.naglowki.kontakt}</h4>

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
                <span className="text-[15px] text-zinc-300">{tresci.miasto}<br /> {tresci.zdalnie}</span>
              </div>
            </div>

            {/* Mapa Google z zaznaczonym Białymstokiem - tylko po zgodzie, leniwie ładowana */}
            <div className="rounded-[16px] overflow-hidden border border-white/10 h-[140px] relative bg-white/5">
              <MapaZaZgoda>
                <iframe
                  src="https://www.google.com/maps?q=Bia%C5%82ystok,Polska&output=embed"
                  width="100%"
                  height="140"
                  loading="lazy"
                  style={{ border: 0, filter: 'grayscale(1) invert(0.92) contrast(0.9)' }}
                  referrerPolicy="no-referrer-when-downgrade"
                  title={tresci.mapaTytul}
                />
              </MapaZaZgoda>
            </div>
          </div>

        </div>

        
        {/* --- LOKALIZACJE --- */}
        <div className="flex flex-col border-t border-white/10 pt-8 pb-30 max-w-[1840px] ">
          <div className="flex flex-wrap justify-left gap-x-4 gap-y-2  mx-auto">
            <span className="text-[13px] text-zinc-400 text-left mb-1">
              {tresci.miasta}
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

      {/* --- COPYRIGHT I HASLO MARKI (Pełna szerokość) --- */}
      <div className="max-w-[1640px] mx-auto relative">
        <div className="absolute top-[-30px] left-0 w-full px-6 flex justify-between text-[13px] text-zinc-400 z-20">
          <span>© {currentYear} {APP_CONFIG.name}. {tresci.prawa}</span>
          <Link href="/privacy&cookies/privacyPolicy" className="hover:text-zinc-300 transition-colors">{tresci.polityka}</Link>
          <PrzyciskUstawienCookies className="hover:text-zinc-300 transition-colors pointer-events-auto" />
        </div>

        {/* Wielkie haslo marki na calej szerokosci tresci, zamiast dawnego napisu z nazwa */}
        <HasloStopki className="whitespace-nowrap px-6 pt-6 pb-5 text-center text-[min(11.8vw,196px)]" />
      </div>

    </footer>
  );
}