'use client';

import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { budowanie_adresu } from '@/wspolne/i18n/jezyki';
import { SunacePodswietlenie } from '@/wspolne/ui/SunacePodswietlenie';
import { useTresciNaglowka } from './tresci';
import { liczenie_roku_planera } from '@/domeny/planer/rokPlanera';
import { ZnakGrota } from './ZnakiMenu';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ADRESY_WIEDZY, czy_adres_wiedzy } from './pozycjeWiedzy';

const POZYCJE = [
  { id: 'start', adres: '/' },
  { id: 'realizacje', adres: '/projects' },
  { id: 'oferta', adres: null },
  { id: 'cennik', adres: '/pricing' },
  { id: 'aktualnosci', adres: null },
  { id: 'planer', adres: '/planer-marketingowy-2027' },
  { id: 'kontakt', adres: '/contact' },
] as const;

type Id = (typeof POZYCJE)[number]['id'];

type Wlasciwosci = {
  ofertaOtwarta: boolean;
  naStronieUslugi: boolean;
  otwieranieOferty: () => void;
  zamykanieOferty: () => void;
};

// Menu bez obwodki i tla. Delikatne podswietlenie przesuwa sie za kursorem,
// a po odjechaniu wraca na biezaca strone.
export function MenuKapsula({ ofertaOtwarta, naStronieUslugi, otwieranieOferty, zamykanieOferty }: Wlasciwosci) {
  const tresci = useTresciNaglowka();
  const sciezka = usePathname();
  const [najechana, ustawianie_najechanej] = useState<Id | null>(null);
  const [wiedzaOtwarta, ustawianie_wiedzy] = useState(false);

  const adres_pl = budowanie_adresu(sciezka, 'pl');
  const biezaca = naStronieUslugi ? 'oferta' : czy_adres_wiedzy(adres_pl) ? 'aktualnosci' : POZYCJE.find((pozycja) => pozycja.adres === adres_pl)?.id;
  const podswietlona = najechana ?? (ofertaOtwarta ? 'oferta' : biezaca);

  const budowanie_klas = (id: Id) =>
    `relative z-10 flex items-center gap-1.5 rounded-full px-3 py-2 text-[14px] font-medium transition-colors duration-200 hover:cursor-pointer xl:px-4 text-marka-biel ${
      // Ponizej 1400 px brakuje miejsca, planer jest wtedy tylko w menu mobilnym i stopce
      id === 'planer' ? 'max-[1400px]:hidden' : ''
    }`;

  const budowanie_zawartosci = (id: Id) => (
    <>
      {podswietlona === id && (
        <SunacePodswietlenie grupa="podswietlenie_menu" className="bg-white/[0.12]" />
      )}
      {tresci.menu[id]}
      {id === 'planer' && ` ${liczenie_roku_planera()}`}
    </>
  );

  return (
    <nav
      onMouseLeave={() => { ustawianie_najechanej(null); ustawianie_wiedzy(false); }}
      className="flex items-center py-1"
    >
      {POZYCJE.map(({ id, adres }) =>
        id === 'aktualnosci' ? (
          <div
            key={id}
            className="relative"
            onMouseEnter={() => { ustawianie_najechanej(id); ustawianie_wiedzy(true); }}
            onMouseLeave={() => ustawianie_wiedzy(false)}
          >
            {/* Niewidoczne pole wokol przycisku, zeby kursor nie gubil menu w drodze w dol. */}
            <span aria-hidden="true" className="absolute -inset-x-3 -inset-y-5" />
            <button type="button" aria-expanded={wiedzaOtwarta} onClick={() => ustawianie_wiedzy((stan) => !stan)} className={budowanie_klas(id)}>
              {budowanie_zawartosci(id)}
              <ZnakGrota className={`transition-transform duration-200 ${wiedzaOtwarta ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {wiedzaOtwarta && (
                <div className="absolute left-1/2 top-full z-[49] -translate-x-1/2 pt-5">
                  <motion.ul
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="w-[360px] rounded-panel bg-white p-3 text-marka-czern shadow-karta-mocny"
                  >
                    {tresci.wiedza.map((pozycja, indeks) => (
                      <li key={pozycja.id}>
                        <LinkJezykowy
                          href={ADRESY_WIEDZY[indeks]}
                          prefetch={false}
                          onClick={() => ustawianie_wiedzy(false)}
                          className="block rounded-karta px-4 py-3 text-zinc-950 transition-colors hover:bg-zinc-100"
                        >
                          {pozycja.id === 'stories' ? (
                            <Image src="/_resources/logos/WhiteslopeStories.webp" alt={pozycja.nazwa} width={1000} height={300} sizes="80px" className="h-6 w-auto" />
                          ) : (
                            <span className="block text-[16px] font-semibold leading-snug">{pozycja.nazwa}</span>
                          )}
                          <span className="mt-0.5 block text-[13px] leading-snug text-zinc-600">{pozycja.opis}</span>
                        </LinkJezykowy>
                      </li>
                    ))}
                  </motion.ul>
                </div>
              )}
            </AnimatePresence>
          </div>
        ) : adres === null ? (
          <div
            key={id}
            className="relative"
            onMouseEnter={() => { ustawianie_najechanej(id); otwieranieOferty(); }}
            onMouseLeave={zamykanieOferty}
          >
            {/* Niewidoczne pole wokol przycisku, zeby kursor nie gubil menu w drodze w dol. */}
            <span aria-hidden="true" className="absolute -inset-x-3 -inset-y-5" />
            <button type="button" aria-expanded={ofertaOtwarta} onClick={otwieranieOferty} className={budowanie_klas(id)}>
              {budowanie_zawartosci(id)}
              <ZnakGrota className={`transition-transform duration-200 ${ofertaOtwarta ? 'rotate-180' : ''}`} />
            </button>
          </div>
        ) : (
          <LinkJezykowy
            key={id}
            href={adres}
            prefetch={false}
            onMouseEnter={() => ustawianie_najechanej(id)}
            className={budowanie_klas(id)}
          >
            {budowanie_zawartosci(id)}
          </LinkJezykowy>
        ),
      )}
    </nav>
  );
}
