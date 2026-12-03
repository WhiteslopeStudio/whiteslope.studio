'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { budowanie_adresu, rozpoznawanie_jezyka } from '@/wspolne/i18n/jezyki';
import { SunacePodswietlenie } from '@/wspolne/ui/SunacePodswietlenie';
import { useTresciNaglowka } from './tresci';
import { ZnakGrota } from './ZnakiMenu';

const POZYCJE = [
  { id: 'start', adres: '/' },
  { id: 'realizacje', adres: '/projects' },
  { id: 'oferta', adres: null },
  { id: 'cennik', adres: '/pricing' },
  { id: 'aktualnosci', adres: '/blog' },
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

  const biezaca = naStronieUslugi ? 'oferta' : POZYCJE.find((pozycja) => pozycja.adres === budowanie_adresu(sciezka, 'pl'))?.id;
  const podswietlona = najechana ?? (ofertaOtwarta ? 'oferta' : biezaca);

  const budowanie_klas = (id: Id) =>
    `relative z-10 flex items-center gap-1.5 rounded-full px-3 py-2 text-[14px] font-medium transition-colors duration-200 hover:cursor-pointer xl:px-4 ${
      podswietlona === id ? 'text-marka-biel' : 'text-white/65'
    }`;

  const budowanie_zawartosci = (id: Id) => (
    <>
      {podswietlona === id && (
        <SunacePodswietlenie grupa="podswietlenie_menu" className="bg-white/[0.12]" />
      )}
      {tresci.menu[id]}
    </>
  );

  return (
    <nav
      onMouseLeave={() => ustawianie_najechanej(null)}
      className="flex items-center py-1"
    >
      {POZYCJE.map(({ id, adres }) =>
        adres === null ? (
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
          <Link
            key={id}
            href={id === 'start' ? budowanie_adresu(adres, rozpoznawanie_jezyka(sciezka)) : adres}
            prefetch={false}
            onMouseEnter={() => ustawianie_najechanej(id)}
            className={budowanie_klas(id)}
          >
            {budowanie_zawartosci(id)}
          </Link>
        ),
      )}
    </nav>
  );
}
