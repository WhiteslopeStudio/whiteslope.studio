'use client';

import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';
import { AnimatePresence, motion } from 'framer-motion';
import { NaglowekDzialu } from '@/wspolne/ui/NaglowekDzialu';
import { Okienko } from '@/wspolne/ui/Okienko';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { useTresciNaglowka } from './tresci';
import { ADRESY_USLUG_STRON } from './adresyOferty';
import { ZnakPozycji } from './ZnakiOferty';

// Kolejnosc adresow odpowiada kolejnosci pozycji w plikach tresci.
const KOLUMNY = [
  {
    id: 'strony', kolor: 'biale', przycisk: 'czarny', najechanie: 'hover:bg-zinc-100',
    adresy: ADRESY_USLUG_STRON,
  },
  {
    id: 'automatyzacje', kolor: 'czarne', przycisk: 'bialy', najechanie: 'hover:bg-white/10',
    adresy: Array<string>(4).fill('/pricing/ai-integration/chatbot'),
  },
  {
    id: 'marketing', kolor: 'chaber', przycisk: 'bialy', najechanie: 'hover:bg-white/15',
    adresy: Array<string>(4).fill('/pricing/video-marketing'),
  },
] as const;

type Wlasciwosci = {
  otwarte: boolean;
  otwieranie: () => void;
  zamykanie: () => void;
};

export function MenuOferty({ otwarte, otwieranie, zamykanie }: Wlasciwosci) {
  const tresci = useTresciNaglowka();

  return (
    <AnimatePresence>
      {otwarte && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="pointer-events-none fixed inset-x-0 top-[calc(70px+var(--wysokosc-paska))] z-[49] mx-auto w-full max-w-[1640px] px-12"
        >
          {/* Panel ma szerokosc tresci strony: po bokach nie ma pustych pasow i mozna tam zjechac z menu. */}
          <div
            onMouseEnter={otwieranie}
            onMouseLeave={zamykanie}
            className="pointer-events-auto grid max-h-[calc(100svh-70px-var(--wysokosc-paska))] grid-cols-3 gap-3 overflow-y-auto rounded-b-panel bg-zinc-200 p-3 shadow-karta-mocny"
          >
            {KOLUMNY.map(({ id, kolor, przycisk, najechanie, adresy }) => {
              const kolumna = tresci.oferta[id];
              return (
                <Okienko key={id} kolor={kolor} className="flex flex-col p-5">
                  <NaglowekDzialu dzial={id}>
                    <h3 className="hero-mobile-h1 text-[24px] leading-tight tracking-tight">{kolumna.nazwa}</h3>
                    <p className="mt-1 text-[14px] opacity-65">{kolumna.opis}</p>
                  </NaglowekDzialu>
                  <ul className="mt-3 mb-4 grid grid-cols-1 gap-0.5 2xl:grid-cols-2">
                    {kolumna.pozycje.map((pozycja, indeks) => (
                      <li key={pozycja.nazwa} className="-mx-1">
                        <LinkJezykowy
                          href={adresy[indeks]}
                          prefetch={false}
                          onClick={zamykanie}
                          className={`flex h-full items-start gap-3 rounded-karta px-3 py-2 transition-colors ${najechanie}`}
                        >
                          <ZnakPozycji dziedzina={id} indeks={indeks} />
                          <span className="min-w-0">
                            <span className="block text-[15px] font-semibold leading-snug">{pozycja.nazwa}</span>
                            <span className="mt-0.5 block text-[12.5px] leading-snug opacity-65">{pozycja.opis}</span>
                          </span>
                        </LinkJezykowy>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto">
                    <Przycisk href={`/pricing/kategoria/${id}`} kolor={przycisk} rozmiar="maly" strzalka onClick={zamykanie}>
                      {kolumna.cennik}
                    </Przycisk>
                  </div>
                </Okienko>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
