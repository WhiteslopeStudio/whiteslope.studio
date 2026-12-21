'use client';

import { useRef, useState } from 'react';
import type { SlajdPosta } from './posty';
import { useTresciAktualnosci } from './tresci';

// Slajdy posta (zdjęcia i filmy) jeden obok drugiego: na telefonie przesuwa się palcem, na komputerze strzałkami i kropkami.
// Przy jednym zdjęciu nie pokazuje żadnych znaczników.
function Strzalka({ kierunek, onClick }: { kierunek: -1 | 1; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={kierunek === -1 ? 'Poprzednie zdjęcie' : 'Następne zdjęcie'}
      className={`absolute top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-marka-biel/90 text-zinc-900 shadow-karta-na-bieli transition-colors hover:bg-marka-biel md:flex ${kierunek === -1 ? 'left-3' : 'right-3'}`}
    >
      <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-4 w-4">
        <path d={kierunek === -1 ? 'M10 3L5 8l5 5' : 'M6 3l5 5-5 5'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

// Film z karuzeli. Gdy przeglądarka nie może go odtworzyć (np. wygasły adres z Instagrama),
// pokazujemy okładkę z przyciskiem do posta na Instagramie.
function SlajdFilmu({ slajd, opis, klasy, linkPosta }: { slajd: SlajdPosta; opis: string; klasy: string; linkPosta: string }) {
  const t = useTresciAktualnosci();
  const [blad, setBlad] = useState(false);

  if (blad) {
    return (
      <div className={`relative block w-full shrink-0 snap-center bg-black ${klasy}`}>
        {slajd.okladka && <img src={slajd.okladka} alt={opis} className="block h-auto w-full opacity-60" />}
        <a
          href={linkPosta}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-marka-biel px-5 py-3 text-[14px] font-medium text-zinc-900"
        >
          {t.obejrzyj}
        </a>
      </div>
    );
  }

  return (
    <video
      src={slajd.adres}
      poster={slajd.okladka}
      controls
      playsInline
      preload="metadata"
      aria-label={opis}
      onError={() => setBlad(true)}
      className={`block w-full shrink-0 snap-center bg-black ${klasy}`}
    />
  );
}

export function PrzewijakZdjec({ slajdy, alt, klasyZdjecia = '', linkPosta }: { slajdy: SlajdPosta[]; alt: string; klasyZdjecia?: string; linkPosta: string }) {
  const rzadRef = useRef<HTMLDivElement>(null);
  const [numer, setNumer] = useState(0);
  const wiele = slajdy.length > 1;

  const przewijamy = (kierunek: -1 | 1) => {
    const rzad = rzadRef.current;
    if (rzad) rzad.scrollBy({ left: kierunek * rzad.clientWidth, behavior: 'smooth' });
  };

  const obslugaPrzewijania = () => {
    const rzad = rzadRef.current;
    if (!rzad) return;
    setNumer(Math.round(rzad.scrollLeft / rzad.clientWidth));
    // Film, który wyjechał z widoku, jest zatrzymywany
    rzad.querySelectorAll('video').forEach((film) => {
      const kadr = film.getBoundingClientRect();
      const okno = rzad.getBoundingClientRect();
      if (kadr.right <= okno.left + 1 || kadr.left >= okno.right - 1) film.pause();
    });
  };

  return (
    <div className="relative">
      <div
        ref={rzadRef}
        onScroll={obslugaPrzewijania}
        className="flex snap-x snap-mandatory items-center overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slajdy.map((slajd, indeks) =>
          slajd.typ === 'film' ? (
            <SlajdFilmu key={slajd.adres} slajd={slajd} opis={`${alt} (${indeks + 1}/${slajdy.length})`} klasy={klasyZdjecia} linkPosta={linkPosta} />
          ) : (
            <img
              key={slajd.adres}
              src={slajd.adres}
              alt={wiele ? `${alt} (${indeks + 1}/${slajdy.length})` : alt}
              loading={indeks === 0 ? 'eager' : 'lazy'}
              referrerPolicy="no-referrer"
              className={`block w-full shrink-0 snap-center ${klasyZdjecia}`}
            />
          ),
        )}
      </div>
      {wiele && (
        <>
          {numer > 0 && <Strzalka kierunek={-1} onClick={() => przewijamy(-1)} />}
          {numer < slajdy.length - 1 && <Strzalka kierunek={1} onClick={() => przewijamy(1)} />}
          <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {slajdy.map((slajd, indeks) => (
              <span key={slajd.adres} className={`h-1.5 w-1.5 rounded-full ${indeks === numer ? 'bg-marka-biel' : 'bg-marka-biel/50'} shadow-[0_0_3px_rgb(0_0_0/0.4)]`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
