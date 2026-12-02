'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight, Instagram } from 'lucide-react';

// Wersja desktopowa sekcji "Whiteslope Stories". Ten sam endpoint /api/instagram co na
// mobile i na podstronie /blog - dane lecą dynamicznie z serwera przy każdym wejściu.
type InstagramMedia = {
  id: string;
  caption?: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  media_url: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp: string;
};

const LINK_PROFILU = 'https://www.instagram.com/whiteslopestudio/';
const LIMIT_ZNAKOW_TYTULU = 70;
const SZEROKOSC_KARTY_PX = 280;
const ODSTEP_KART_PX = 20;

const ETYKIETY_TYPOW: Record<InstagramMedia['media_type'], string> = {
  IMAGE: 'Post',
  VIDEO: 'Reel',
  CAROUSEL_ALBUM: 'Karuzela',
};

// Pierwsza linia opisu jako tytuł karty, przycięty na granicy słowa
const budujemy_tytul = (caption?: string) => {
  const pierwszaLinia = (caption ?? '').split('\n')[0].trim();
  if (!pierwszaLinia) return 'Najnowszy materiał Whiteslope Studio';
  if (pierwszaLinia.length <= LIMIT_ZNAKOW_TYTULU) return pierwszaLinia;
  const uciety = pierwszaLinia.slice(0, LIMIT_ZNAKOW_TYTULU);
  const ostatniaSpacja = uciety.lastIndexOf(' ');
  return `${uciety.slice(0, ostatniaSpacja > 0 ? ostatniaSpacja : LIMIT_ZNAKOW_TYTULU).trimEnd()}...`;
};

const formatujemy_date = (timestamp: string) =>
  new Date(timestamp).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });

export default function StoriesFeed() {
  const [media, setMedia] = useState<InstagramMedia[]>([]);
  const [ladowanie, setLadowanie] = useState(true);
  const przewijanieRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch('/api/instagram')
      .then((odpowiedz) => (odpowiedz.ok ? odpowiedz.json() : null))
      .then((dane) => {
        if (dane?.success) setMedia(dane.data);
      })
      .catch(() => undefined)
      .finally(() => setLadowanie(false));
  }, []);

  const przewijamy = (kierunek: -1 | 1) => {
    przewijanieRef.current?.scrollBy({
      left: kierunek * (SZEROKOSC_KARTY_PX + ODSTEP_KART_PX) * 2,
      behavior: 'smooth',
    });
  };

  // Brak danych z API (np. brak lub wygasły token): zamiast chować sekcję pokazujemy
  // kafel prowadzący do profilu na Instagramie
  const brakDanych = !ladowanie && media.length === 0;

  return (
    <section className="relative w-full overflow-hidden bg-white pb-20 pt-24">
      <div className="mx-auto grid w-full max-w-[1640px] grid-cols-[minmax(0,4fr)_minmax(0,8fr)] items-center gap-12 px-12">
        {/* Lewa kolumna: logo, opis i przycisk do profilu */}
        <div className="flex flex-col items-start">
          <div className="relative mb-6 h-[48px] w-[260px]">
            <Image
              src="/_resources/logos/WhiteslopeStories.webp"
              alt="Whiteslope Stories"
              fill
              sizes="260px"
              className="object-contain object-left"
            />
          </div>

          <h2 className="hero-mobile-h1 mb-4 max-w-[420px] text-[clamp(28px,2.6vw,40px)] leading-[1.25] tracking-tight text-zinc-950 text-balance">
            Zobacz, co u nas słychać
          </h2>
          <p className="mb-8 max-w-[400px] text-[17px] font-medium leading-relaxed text-zinc-600">
            Kulisy projektów, nowe realizacje i to, co dzieje się u nas na bieżąco.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={LINK_PROFILU}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-zinc-800"
            >
              <Instagram className="h-4 w-4" />
              Obserwuj nas
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <button
              type="button"
              aria-label="Poprzednie materiały"
              onClick={() => przewijamy(-1)}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-zinc-300 text-zinc-800 transition-colors hover:bg-zinc-100"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Następne materiały"
              onClick={() => przewijamy(1)}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-zinc-300 text-zinc-800 transition-colors hover:bg-zinc-100"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Prawa kolumna: rząd kart z Instagrama, wystający poza krawędź ekranu */}
        <div
          ref={przewijanieRef}
          className="-mr-12 flex snap-x snap-mandatory overflow-x-auto pr-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ gap: ODSTEP_KART_PX }}
        >
          {brakDanych && (
            <a
              href={LINK_PROFILU}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[320px] w-full cursor-pointer flex-col items-start justify-end rounded-[6px] bg-zinc-950 p-10 text-white"
            >
              <Instagram className="mb-6 h-10 w-10" />
              <span className="mb-2 text-[28px] font-bold leading-tight tracking-tight">@whiteslopestudio</span>
              <span className="mb-6 max-w-[420px] text-[16px] text-white/65">
                Najnowsze realizacje, kulisy projektów i materiały wideo znajdziesz na naszym Instagramie.
              </span>
              <span className="inline-flex items-center gap-2 text-[15px] font-medium text-[#9db8ff]">
                Zobacz profil
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </a>
          )}

          {ladowanie &&
            [0, 1, 2].map((indeks) => (
              <div
                key={`szkielet-${indeks}`}
                className="aspect-[3/4] shrink-0 animate-pulse snap-start rounded-[6px] bg-zinc-100"
                style={{ width: SZEROKOSC_KARTY_PX }}
              />
            ))}

          {media.map((element) => (
            <a
              key={element.id}
              href={element.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-[3/4] shrink-0 cursor-pointer snap-start overflow-hidden rounded-[6px] bg-zinc-900"
              style={{ width: SZEROKOSC_KARTY_PX }}
            >
              {/* Zwykły <img> jak na /blog, żeby nie dodawać domen CDN Instagrama do next/image */}
              <img
                src={element.media_type === 'VIDEO' ? element.thumbnail_url : element.media_url}
                alt={budujemy_tytul(element.caption)}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

              <div className="absolute inset-x-4 bottom-4 flex flex-col items-start">
                <span className="mb-2 inline-block rounded-[4px] bg-[#0070ff] px-2 py-[3px] text-[10px] font-semibold uppercase tracking-wide text-white">
                  {ETYKIETY_TYPOW[element.media_type]}
                </span>
                <h3 className="mb-1.5 text-[16px] font-bold leading-[1.25] text-white">
                  {budujemy_tytul(element.caption)}
                </h3>
                <div className="flex items-center gap-2 text-[12px] text-white/70">
                  <span>{formatujemy_date(element.timestamp)}</span>
                  <span className="h-[3px] w-[3px] rounded-full bg-white/40" />
                  <span className="inline-flex items-center gap-1">
                    <Instagram className="h-[12px] w-[12px]" />
                    Instagram
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
