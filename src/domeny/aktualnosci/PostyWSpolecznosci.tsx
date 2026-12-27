'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { StrzalkaSvg } from '@/wspolne/ui/KaruzelaPozioma';
import { LogoStories } from './LogoStories';
import { PodgladPostu } from './PodgladPostu';
import { RozwijanyOpis } from './RozwijanyOpis';
import { formatowanie_daty, okladka_posta, usePostyInstagram, slajdy_posta, type PostInstagram } from './posty';
import { useTresciAktualnosci } from './tresci';

const ILE_POSTOW = 8;
const MAX_LINII_OPISU = 15;
const ODSTEP_KART_PX = 16;
const GRANICA_KRANCA_PX = 4;

// Strona główna, sekcja społeczności: poziomy rząd postów z Instagrama ze strzałkami (na telefonie przesuwany palcem)
// zamiast filmu z YouTube. Kliknięcie otwiera okno z pełnym opisem. Gdy postów nie ma, pokazujemy "zastepczy" (film).
export function PostyWSpolecznosci({ zastepczy }: { zastepczy: ReactNode }) {
  const t = useTresciAktualnosci();
  const { posty, stan } = usePostyInstagram();
  const [otwarty, setOtwarty] = useState<PostInstagram | null>(null);
  const torRef = useRef<HTMLUListElement>(null);
  const [naPoczatku, setNaPoczatku] = useState(true);
  const [naKoncu, setNaKoncu] = useState(false);

  const sprawdzanie_krancow = useCallback(() => {
    const tor = torRef.current;
    if (!tor) return;
    setNaPoczatku(tor.scrollLeft <= GRANICA_KRANCA_PX);
    setNaKoncu(tor.scrollLeft + tor.clientWidth >= tor.scrollWidth - GRANICA_KRANCA_PX);
  }, []);

  useEffect(() => {
    sprawdzanie_krancow();
    window.addEventListener('resize', sprawdzanie_krancow);
    return () => window.removeEventListener('resize', sprawdzanie_krancow);
  }, [sprawdzanie_krancow, posty.length]);

  const przewijamy = (kierunek: -1 | 1) => {
    const tor = torRef.current;
    const karta = tor?.firstElementChild as HTMLElement | null;
    if (tor && karta)
      tor.scrollBy({
        left: kierunek * (karta.offsetWidth + ODSTEP_KART_PX),
        behavior: 'smooth',
      });
  };

  if (stan === 'ladowanie')
    return <div aria-hidden="true" className="mb-6 h-[320px] animate-pulse rounded-karta bg-marka-czern/10 md:mb-8 md:h-[420px]" />;
  if (stan === 'blad' || posty.length === 0) return <>{zastepczy}</>;

  return (
    <div className="mb-6 md:mb-8">
      <div className="mb-4 flex items-center justify-between gap-4">
        <LogoStories alt={t.nazwaStories} />
        <div className="flex gap-3">
          <button
            type="button"
            aria-label="Poprzedni post"
            disabled={naPoczatku}
            onClick={() => przewijamy(-1)}
            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-marka-czern/40 text-marka-czern transition-opacity disabled:cursor-default disabled:opacity-35"
          >
            <StrzalkaSvg kierunek="lewo" />
          </button>
          <button
            type="button"
            aria-label="Następny post"
            disabled={naKoncu}
            onClick={() => przewijamy(1)}
            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-marka-czern text-marka-biel transition-opacity disabled:cursor-default disabled:opacity-35"
          >
            <StrzalkaSvg kierunek="prawo" />
          </button>
        </div>
      </div>

      <ul
        ref={torRef}
        onScroll={sprawdzanie_krancow}
        className="-mx-6 flex snap-x snap-mandatory scroll-px-6 items-start gap-4 overflow-x-auto scroll-smooth px-6 [scrollbar-width:none] md:mx-0 md:scroll-px-0 md:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {posty.slice(0, ILE_POSTOW).map((post) => (
          <li key={post.id} className="shrink-0 basis-[72%] snap-start sm:basis-[44%] md:basis-[calc((100%-48px)/4)]">
            <button
              type="button"
              onClick={() => setOtwarty(post)}
              aria-label={`${t.czytaj}: ${formatowanie_daty(post.timestamp)}`}
              className="group block w-full text-left"
            >
              <span className="relative block aspect-[4/5] overflow-hidden rounded-karta bg-zinc-800">
                <img
                  src={okladka_posta(post)}
                  alt={post.caption?.slice(0, 120) || t.altObrazu}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {slajdy_posta(post).length > 1 && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="absolute right-3 top-3 h-5 w-5 text-marka-biel drop-shadow-[0_0_3px_rgb(0_0_0/0.5)]"
                  >
                    <rect x="5" y="2" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
                    <path d="M3 5v7a1.5 1.5 0 0 0 1.5 1.5H11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                )}
              </span>
            </button>
            <span className="mt-3 block text-[13px] text-marka-czern/60">{formatowanie_daty(post.timestamp)}</span>
            <div className="mt-1">
              <RozwijanyOpis
                opis={post.caption?.trim() ?? ''}
                maxLinii={MAX_LINII_OPISU}
                wysrodkowana
                className="text-[15px] leading-snug text-marka-czern"
              />
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-12 flex justify-center md:mt-14">
        <Przycisk href="/blog-o-rozwoju-firmy-w-sieci" kolor="czarny" wariant="obrys" rozmiar="maly" strzalka>
          {t.wszystkie}
        </Przycisk>
      </div>
      {otwarty && <PodgladPostu post={otwarty} onZamknij={() => setOtwarty(null)} />}
    </div>
  );
}
