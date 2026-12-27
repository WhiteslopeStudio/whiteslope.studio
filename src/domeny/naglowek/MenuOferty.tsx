'use client';

import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';
import { AnimatePresence, motion } from 'framer-motion';
import { LogoDzialu } from '@/wspolne/ui/LogoDzialu';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { useTresciNaglowka } from './tresci';
import { ADRESY_USLUG_STRON } from './adresyOferty';

// Kolejnosc adresow odpowiada kolejnosci pozycji w plikach tresci.
// Kolumna stron jest pierwsza i szersza: to glowna usluga studia.
const KOLUMNY = [
  { id: 'strony', adresy: ADRESY_USLUG_STRON, szerokosc: 'md:col-span-4' },
  {
    id: 'automatyzacje',
    adresy: Array<string>(4).fill('/pricing/ai-integration/chatbot'),
    szerokosc: 'md:col-span-4',
  },
  {
    id: 'marketing',
    adresy: [
      '/pricing/video-marketing',
      '/pricing/video-marketing',
      '/pricing/video-marketing',
      '/pricing/video-marketing',
      '/planer-marketingowy-2027',
    ],
    szerokosc: 'md:col-span-4',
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
            className="pointer-events-auto max-h-[calc(100svh-70px-var(--wysokosc-paska))] overflow-y-auto rounded-b-panel bg-white p-8 text-marka-czern shadow-karta-mocny"
          >
            <div className="grid grid-cols-12 divide-x divide-zinc-200">
              {KOLUMNY.map(({ id, adresy, szerokosc }, numerKolumny) => {
                const kolumna = tresci.oferta[id];
                return (
                  <div key={id} className={`col-span-12 flex flex-col ${szerokosc} ${numerKolumny === 0 ? 'pr-8' : 'px-8'}`}>
                    {/* Podpis działu to samo logo (nie da się go kliknąć), pod spodem cienka kreska. */}
                    <div className="border-b border-zinc-200 pb-4">
                      <LogoDzialu dzial={id} naBialym className="w-[120px]! 2xl:w-[140px]!" />
                    </div>
                    <ul className="-mx-3 mt-4 flex flex-col">
                      {kolumna.pozycje.map((pozycja, indeks) => {
                        const wyrozniona = id === 'strony' && indeks === 0;
                        return (
                          <li key={pozycja.nazwa}>
                            <LinkJezykowy
                              href={adresy[indeks]}
                              prefetch={false}
                              onClick={zamykanie}
                              className="block rounded-karta px-3 py-2.5 transition-colors hover:bg-zinc-100"
                            >
                              <span className={`block font-semibold leading-snug ${wyrozniona ? 'text-[18px]' : 'text-[15px]'}`}>
                                {pozycja.nazwa}
                              </span>
                              <span className="mt-0.5 block text-[12.5px] leading-snug text-zinc-500">{pozycja.opis}</span>
                            </LinkJezykowy>
                          </li>
                        );
                      })}
                    </ul>
                    <div className="mt-auto pt-5">
                      <Przycisk href={`/pricing/kategoria/${id}`} kolor="czarny" wariant="obrys" rozmiar="maly" strzalka onClick={zamykanie} className="shadow-none!">
                        {kolumna.cennik}
                      </Przycisk>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
