'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { VIDEOS, VideoTile } from './VideoShowcaseMobile';
import NumerSekcji from '@/components/ui/NumerSekcji';

// Usługi z krótkim opisem: kliknięcie w pigułkę podmienia akapit pod spodem
const USLUGI_MARKETINGU = [
  {
    id: 'video',
    nazwa: 'Video Marketing + UGC',
    opis: 'Kręcimy i montujemy filmy reklamowe oraz autentyczny content UGC, który zatrzymuje scrollowanie i buduje zaufanie do Twojej marki. Zajmujemy się pomysłem, nagraniem i montażem.',
  },
  {
    id: 'email',
    nazwa: 'Email marketing',
    opis: 'Projektujemy kampanie mailingowe i automatyczne sekwencje, które wracają do klientów po zakup i budują relację z marką, od szablonu wiadomości po wysyłkę.',
  },
  {
    id: 'grafika',
    nazwa: 'Grafika 2D i 3D',
    opis: 'Przygotowujemy grafiki do social mediów, reklam i stron oraz wizualizacje 3D produktów, spójne z identyfikacją wizualną Twojej firmy.',
  },
  {
    id: 'dzwiek',
    nazwa: 'Obróbka dźwięku',
    opis: 'Czyścimy i miksujemy lektora, podcasty i ścieżki do filmów, żeby materiał brzmiał profesjonalnie na każdym urządzeniu.',
  },
];

const ZNACZNIKI = [
  { nazwa: 'Wideo', klasy: 'bg-yellow-400/25 text-yellow-900' },
  { nazwa: 'UGC', klasy: 'bg-amber-400/20 text-amber-900' },
  { nazwa: 'Grafika', klasy: 'bg-yellow-300/30 text-yellow-800' },
];

const KROK_PRZEWIJANIA_PX = 266;

// Desktopowa sekcja "Marketing i wideo" w stylu mobile: jasny gradient, po lewej znaczniki,
// nagłówek, opis, pigułki z usługami (każda ma własny opis) i przyciski, a po prawej karuzela
// pionowych filmów (te same karty co na mobile), wychodząca poza prawą krawędź strony.
export default function VideoShowcase() {
  const [aktywna, setAktywna] = useState(USLUGI_MARKETINGU[0].id);
  const usluga = USLUGI_MARKETINGU.find((u) => u.id === aktywna) ?? USLUGI_MARKETINGU[0];

  const przewijanieRef = useRef<HTMLDivElement>(null);
  const [aktywnyFilm, setAktywnyFilm] = useState(0);

  useEffect(() => {
    const element = przewijanieRef.current;
    if (!element) return;

    const obslugujPrzewijanie = () => {
      const indeks = Math.round(element.scrollLeft / KROK_PRZEWIJANIA_PX);
      setAktywnyFilm(Math.min(VIDEOS.length - 1, Math.max(0, indeks)));
    };

    element.addEventListener('scroll', obslugujPrzewijanie, { passive: true });
    return () => element.removeEventListener('scroll', obslugujPrzewijanie);
  }, []);

  const przewijamy_o = (kierunek: -1 | 1) => {
    przewijanieRef.current?.scrollBy({ left: kierunek * KROK_PRZEWIJANIA_PX, behavior: 'smooth' });
  };

  return (
    <section
      id="marketing"
      className="relative w-full overflow-hidden"
      style={{ background: 'linear-gradient(to bottom left, #b8c3ff 0%, #ffffff 100%)' }}
    >
      <NumerSekcji numer={3} kolorGora="rgba(53,97,255,0.13)" pozycja="left-6 top-[-30px]" />
      <div className="relative z-10 mx-auto grid w-full max-w-[1640px] grid-cols-[minmax(0,5fr)_minmax(0,7fr)] grid-rows-[auto_1fr] gap-x-10 pl-12">
        <div className="col-start-1 row-start-1 flex flex-col pt-14">
          <div className="mb-10 flex max-w-[640px] items-center justify-between gap-6">
            <Image
              src="/_resources/logos/whiteslopeStudioLogoZolty_dzialAMARKETING_czarny.webp"
              width={916}
              height={215}
              sizes="260px"
              className="h-[40px] w-auto object-contain"
              alt="Whiteslope Studio Marketing"
            />
            <div className="flex items-center gap-2">
              {ZNACZNIKI.map((znacznik) => (
                <span
                  key={znacznik.nazwa}
                  className={`rounded-full px-4 py-1.5 text-[14px] font-medium ${znacznik.klasy}`}
                >
                  {znacznik.nazwa}
                </span>
              ))}
            </div>
          </div>


        </div>

        <div className="col-start-1 row-start-2 flex flex-col pb-14">
          <h2 className="hero-mobile-h1 mb-4 max-w-[640px] text-[clamp(28px,2.6vw,40px)] leading-[1.25] tracking-tight text-zinc-950 text-balance">
            Wideo, które buduje zasięgi i sprzedaje
          </h2>

          <p className="mb-10 max-w-[620px] text-[18px] font-medium leading-relaxed text-zinc-700 text-balance">
            Realizacje, które robimy dla klientów: UGC, portfolio i content, który zatrzymuje
            scrolowanie.
          </p>

          <div>
            <div className="max-w-[560px]">
              <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Usługi marketingowe">
                {USLUGI_MARKETINGU.map((u) => {
                  const czyAktywna = u.id === aktywna;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      role="tab"
                      aria-selected={czyAktywna}
                      onClick={() => setAktywna(u.id)}
                      className={`cursor-pointer rounded-full px-4 py-2 text-[14px] font-medium transition-colors duration-300 ${
                        czyAktywna
                          ? 'bg-zinc-950 text-white'
                          : 'bg-zinc-950/[0.07] text-zinc-700 hover:bg-zinc-950/[0.12]'
                      }`}
                    >
                      {u.nazwa}
                    </button>
                  );
                })}
              </div>

              <p className="mb-6 text-[16px] leading-relaxed text-zinc-600">{usluga.opis}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/pricing/video-marketing"
                prefetch={false}
                className="flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#3561ff] px-7 py-3 text-[15px] font-medium text-white transition-transform active:scale-95"
              >
                Dowiedz się więcej
              </Link>
              <Link
                href="/contact"
                prefetch={false}
                className="flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-[#3561ff] px-7 py-3 text-[15px] font-medium text-[#3561ff] transition-transform active:scale-95"
              >
                Wycena
              </Link>
            </div>
          </div>
        </div>

        {/* Strzałki i kropki: w tym samym wierszu co znaczniki i nagłówek, po prawej */}
        <div className="col-start-2 row-start-1 flex items-start justify-end gap-5 pr-12 pt-14">
          <div className="flex h-10 items-center gap-2">
            {VIDEOS.map((video, indeks) => (
              <span
                key={video.id}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  indeks === aktywnyFilm ? 'w-6 bg-[#3561ff]' : 'w-1.5 bg-zinc-300'
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Poprzedni film"
              onClick={() => przewijamy_o(-1)}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-zinc-950/[0.07] text-zinc-800 transition-colors hover:bg-zinc-950/[0.14] active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Następny film"
              onClick={() => przewijamy_o(1)}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-zinc-950/[0.07] text-zinc-800 transition-colors hover:bg-zinc-950/[0.14] active:scale-95"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Karuzela filmów: zaczyna się na wysokości opisu pod nagłówkiem i wychodzi poza prawą krawędź */}
        <div className="col-start-2 row-start-2 min-w-0 pb-14">
          <div
            ref={przewijanieRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pr-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {VIDEOS.map((video) => (
              <VideoTile key={video.id} video={video} wymiary="w-[250px] h-[440px]" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
