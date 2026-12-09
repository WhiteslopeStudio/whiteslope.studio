'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';

// Wspolna pozioma karuzela (opinie, realizacje): naglowek po lewej, strzalki po prawej, a pod spodem tor kart.
// Tor siega do obu krawedzi ekranu (na szerokich monitorach karty wystaja po prawej i lewej, nic nie jest przyciete),
// a pierwsza karta zaczyna sie w linii z naglowkiem (zmienna --odstep). Karty przyciagaja sie do lewej krawedzi;
// przewijanie strzalkami, palcem lub kolem myszy. Karty to elementy <li> przekazane jako dzieci.
// "mobilna": lista pokazywana na telefonie zamiast toru (strzalki tez znikaja). Szerokosc karty ustawia sie klasa basis-[...] na samej karcie (rodzic liczy odstep 16 px).

export const ODSTEP_KART_PX = 16;
// Wspolny cien kart karuzeli (maly ostry + duzy rozmyty, lekko niebieski); tor ma pionowy margines, zeby cien nie byl ucinany.
export const CIEN_KARTY = 'shadow-[0_2px_6px_rgba(10,14,30,0.08),0_18px_40px_-14px_rgba(40,60,190,0.35)]';
const GRANICA_KRANCA_PX = 4;

export function StrzalkaSvg({ kierunek }: { kierunek: 'lewo' | 'prawo' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-5 w-5 fill-none stroke-current ${kierunek === 'lewo' ? 'rotate-180' : ''}`}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

type Wlasciwosci = {
  naglowek: ReactNode;
  children: ReactNode;
  // Zamiast karuzeli na telefonie (ponizej md), np. ListaRozwijana
  mobilna?: ReactNode;
  // "ekran": tor na cala szerokosc ekranu, strzalki obok naglowka; "panel": strzalki nad torem po prawej, a tor wychodzi poza panel do obu krawedzi ekranu
  // (pierwsza karta zaczyna sie w linii z trescia panelu; panel musi miec przepuszczaTresc)
  uklad?: 'ekran' | 'panel';
  etykietaPoprzednia?: string;
  etykietaNastepna?: string;
};

export function KaruzelaPozioma({ naglowek, children, mobilna, uklad = 'ekran', etykietaPoprzednia = 'Poprzednia karta', etykietaNastepna = 'Następna karta' }: Wlasciwosci) {
  const tor = useRef<HTMLUListElement>(null);
  const znacznik = useRef<HTMLDivElement>(null);
  const [wyjscie, ustaw_wyjscie] = useState({ lewo: 0, szerokosc: 0 });
  const [naPoczatku, ustaw_na_poczatku] = useState(true);
  const [naKoncu, ustaw_na_koncu] = useState(false);

  const sprawdzanie_krancow = useCallback(() => {
    const element = tor.current;
    if (!element) return;
    ustaw_na_poczatku(element.scrollLeft <= GRANICA_KRANCA_PX);
    ustaw_na_koncu(element.scrollLeft + element.clientWidth >= element.scrollWidth - GRANICA_KRANCA_PX);
  }, []);

  // Uklad "panel": tor ma siegac od lewej do prawej krawedzi okna, wiec mierzymy, gdzie zaczyna sie tresc panelu.
  useLayoutEffect(() => {
    if (uklad !== 'panel') return;
    const mierzenie = () => {
      const pole = znacznik.current;
      if (!pole) return;
      ustaw_wyjscie({ lewo: pole.getBoundingClientRect().left, szerokosc: document.documentElement.clientWidth });
    };
    mierzenie();
    window.addEventListener('resize', mierzenie);
    return () => window.removeEventListener('resize', mierzenie);
  }, [uklad]);

  useEffect(() => {
    sprawdzanie_krancow();
    window.addEventListener('resize', sprawdzanie_krancow);
    return () => window.removeEventListener('resize', sprawdzanie_krancow);
  }, [sprawdzanie_krancow]);

  const przewijanie_o_karte = (kierunek: -1 | 1) => {
    const element = tor.current;
    const karta = element?.firstElementChild as HTMLElement | null;
    if (!element || !karta) return;
    element.scrollBy({ left: kierunek * (karta.offsetWidth + ODSTEP_KART_PX), behavior: 'smooth' });
  };

  const strzalki = (
    <div className={`shrink-0 gap-3 ${mobilna ? 'hidden md:flex' : 'flex'}`}>
      <button
        type="button"
        aria-label={etykietaPoprzednia}
        disabled={naPoczatku}
        onClick={() => przewijanie_o_karte(-1)}
        className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-marka-czern/15 bg-marka-biel text-marka-czern transition-opacity disabled:cursor-default disabled:opacity-35 md:h-14 md:w-14"
      >
        <StrzalkaSvg kierunek="lewo" />
      </button>
      <button
        type="button"
        aria-label={etykietaNastepna}
        disabled={naKoncu}
        onClick={() => przewijanie_o_karte(1)}
        className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-marka-czern text-marka-biel transition-opacity disabled:cursor-default disabled:opacity-35 md:h-14 md:w-14"
      >
        <StrzalkaSvg kierunek="prawo" />
      </button>
    </div>
  );

  const widocznosc = mobilna ? 'hidden md:flex' : 'flex';
  const tor_kart = (klasy: string, styl?: React.CSSProperties) => (
    <ul ref={tor} onScroll={sprawdzanie_krancow} style={styl} className={`${widocznosc} snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${klasy}`}>
      {children}
    </ul>
  );

  if (uklad === 'panel') {
    return (
      <>
        {naglowek}
        <div className="mt-10 flex justify-end md:mt-12">{strzalki}</div>
        {mobilna && <div className="mt-8 md:hidden">{mobilna}</div>}
        <div ref={znacznik} className="mt-6 h-0" />
        {tor_kart('py-6', {
          marginLeft: -wyjscie.lewo,
          width: wyjscie.szerokosc || undefined,
          paddingLeft: wyjscie.lewo,
          paddingRight: wyjscie.lewo,
          scrollPaddingLeft: wyjscie.lewo,
        })}
      </>
    );
  }

  return (
    <>
      <div className="mx-auto w-full max-w-[1640px] px-6 md:px-12">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>{naglowek}</div>
          {strzalki}
        </div>
        {mobilna && <div className="md:hidden">{mobilna}</div>}
      </div>

      {tor_kart('py-8 scroll-px-[var(--odstep)] px-[var(--odstep)] [--odstep:max(1.5rem,calc((100vw-1640px)/2+1.5rem))] md:[--odstep:max(3rem,calc((100vw-1640px)/2+3rem))]')}
    </>
  );
}
