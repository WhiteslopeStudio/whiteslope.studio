'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZDARZENIE_OTWARCIA, odczytywanie_zgod, zapisywanie_zgod } from '@/lib/zgodyCookies';

const ZAKLADKI = ['Zgoda', 'Szczegóły', 'O cookies'] as const;
type Zakladka = (typeof ZAKLADKI)[number];

const KATEGORIE = [
  {
    klucz: 'necessary',
    nazwa: 'Niezbędne',
    opis: 'Pozwalają stronie działać i zapamiętują Twój wybór dotyczący cookies. Nie można ich wyłączyć.',
  },
  {
    klucz: 'analytics',
    nazwa: 'Statystyki',
    opis: 'Google Analytics i tag Google: liczą odwiedziny i pokazują, które podstrony są używane.',
  },
  {
    klucz: 'maps',
    nazwa: 'Mapy i treści zewnętrzne',
    opis: 'Mapy Google osadzone na stronie. Google może przy tym zapisać własne pliki cookies.',
  },
] as const;

type Klucz = (typeof KATEGORIE)[number]['klucz'];

const STYL_PRZYCISKU = 'min-h-11 px-3 rounded-md border text-sm font-medium transition-colors cursor-pointer';
const STYL_JASNY = `${STYL_PRZYCISKU} border-gray-200 text-black hover:bg-gray-100`;
const STYL_CIEMNY = `${STYL_PRZYCISKU} border-black bg-black text-white hover:bg-gray-800 col-span-2 order-first md:col-span-1 md:order-none`;
const STYL_LINKU = 'underline text-gray-600 hover:text-black';

export const CookieBanner = () => {
  const [widoczny, ustawianie_widocznosci] = useState(false);
  const [telefon, ustawianie_telefonu] = useState(false);
  const [zakladka, ustawianie_zakladki] = useState<Zakladka>('Zgoda');
  const [wybor, ustawianie_wyboru] = useState({ analytics: false, maps: false });

  useEffect(() => {
    const sprawdzanie_szerokosci = () => ustawianie_telefonu(window.innerWidth < 768);
    sprawdzanie_szerokosci();
    window.addEventListener('resize', sprawdzanie_szerokosci);
    return () => window.removeEventListener('resize', sprawdzanie_szerokosci);
  }, []);

  useEffect(() => {
    const otwieranie_banera = () => {
      const zapisane = odczytywanie_zgod();
      ustawianie_wyboru({ analytics: zapisane?.analytics ?? false, maps: zapisane?.maps ?? false });
      ustawianie_zakladki('Zgoda');
      ustawianie_widocznosci(true);
    };

    window.addEventListener(ZDARZENIE_OTWARCIA, otwieranie_banera);
    const opoznienie = window.innerWidth < 768 ? 2000 : 600;
    const licznik = odczytywanie_zgod() ? undefined : window.setTimeout(otwieranie_banera, opoznienie);

    return () => {
      window.removeEventListener(ZDARZENIE_OTWARCIA, otwieranie_banera);
      window.clearTimeout(licznik);
    };
  }, []);

  // Na komputerze okno blokuje przewijanie do czasu wyboru.
  useEffect(() => {
    if (!widoczny || telefon) return;
    const poprzedni = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = poprzedni;
    };
  }, [widoczny, telefon]);

  const zamykanie_z_zapisem = (nowy: { analytics: boolean; maps: boolean }) => {
    zapisywanie_zgod(nowy);
    ustawianie_widocznosci(false);
  };

  const rysowanie_przelacznika = (klucz: Klucz, nazwa: string) => {
    const staly = klucz === 'necessary';
    const wlaczony = klucz === 'necessary' ? true : wybor[klucz];

    return (
      <button
        type="button"
        role="switch"
        aria-checked={wlaczony}
        aria-label={nazwa}
        disabled={staly}
        onClick={() => klucz !== 'necessary' && ustawianie_wyboru({ ...wybor, [klucz]: !wybor[klucz] })}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          wlaczony ? 'bg-[#0088ff]' : 'bg-gray-200'
        } ${staly ? 'opacity-50' : 'cursor-pointer'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
            wlaczony ? 'translate-x-5' : ''
          }`}
        />
      </button>
    );
  };

  return (
    <AnimatePresence>
      {widoczny && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal={!telefon}
          aria-labelledby="tytul-cookies"
          className="fixed z-[200] inset-x-3 bottom-3 md:inset-0 md:flex md:items-center md:justify-center md:p-6 md:bg-black/65 md:backdrop-blur-sm"
        >
          <div className="flex w-full max-w-[800px] max-h-[85dvh] flex-col overflow-hidden rounded-lg border border-gray-200 bg-white text-black shadow-2xl">
            <h2 id="tytul-cookies" className="shrink-0 px-5 py-4 md:px-8 md:py-6 text-lg md:text-2xl border-b border-gray-200">
              Ta strona używa plików cookies
            </h2>

            <div role="tablist" className="grid shrink-0 grid-cols-3 border-b border-gray-200">
              {ZAKLADKI.map((nazwa) => (
                <button
                  key={nazwa}
                  type="button"
                  role="tab"
                  aria-selected={zakladka === nazwa}
                  onClick={() => ustawianie_zakladki(nazwa)}
                  className={`py-3 md:py-4 text-sm border-b-2 cursor-pointer ${
                    zakladka === nazwa
                      ? 'border-[#0088ff] font-semibold text-black'
                      : 'border-transparent text-gray-500 hover:text-black'
                  }`}
                >
                  {nazwa}
                </button>
              ))}
            </div>

            {/* Treść przewija się, a przyciski wyboru zawsze zostają na dole okna. */}
            <div className="min-h-0 flex-1 overflow-y-auto">
            <div className="px-5 py-4 md:px-8 md:py-6 text-[13px] md:text-sm leading-relaxed text-gray-600">
              {zakladka === 'Zgoda' && (
                <p>
                  Niezbędne pliki pozwalają stronie działać i zapamiętują Twój wybór. Za Twoją zgodą
                  dodatkowo korzystamy z Google Analytics (statystyki odwiedzin) i z Map Google. Bez
                  zgody żadne z tych narzędzi się nie ładuje. Wybór zmienisz w każdej chwili w stopce,
                  w „Ustawienia cookies”.
                </p>
              )}
              {zakladka === 'Szczegóły' && (
                <ul className="space-y-3">
                  {KATEGORIE.map(({ klucz, nazwa, opis }) => (
                    <li key={klucz}>
                      <strong className="block text-black">{nazwa}</strong>
                      {opis}
                    </li>
                  ))}
                </ul>
              )}
              {zakladka === 'O cookies' && (
                <p>
                  Pliki cookies to małe pliki tekstowe zapisywane na Twoim urządzeniu. Więcej informacji:{' '}
                  <a href="/privacy&cookies/cookiesPolicy" target="_blank" rel="noopener noreferrer" className={STYL_LINKU}>
                    Polityka cookies
                  </a>{' '}
                  oraz{' '}
                  <a href="/privacy&cookies/privacyPolicy" target="_blank" rel="noopener noreferrer" className={STYL_LINKU}>
                    Polityka prywatności
                  </a>
                  .
                </p>
              )}
            </div>

            <div className="grid md:grid-cols-3 border-y border-gray-200 divide-y md:divide-y-0 md:divide-x divide-gray-200">
              {KATEGORIE.map(({ klucz, nazwa }) => (
                <div key={klucz} className="flex items-center justify-between gap-3 px-5 py-2.5 md:flex-col md:justify-start md:py-5">
                  <span className="text-sm font-semibold">{nazwa}</span>
                  {rysowanie_przelacznika(klucz, nazwa)}
                </div>
              ))}
            </div>
            </div>

            <div className="grid shrink-0 grid-cols-2 gap-2 border-t border-gray-200 p-3 md:grid-cols-3 md:gap-5 md:border-t-0 md:px-8 md:py-6">
              <button type="button" className={STYL_JASNY} onClick={() => zamykanie_z_zapisem({ analytics: false, maps: false })}>
                Tylko niezbędne
              </button>
              <button type="button" className={STYL_JASNY} onClick={() => zamykanie_z_zapisem(wybor)}>
                Zapisz wybór
              </button>
              <button type="button" className={STYL_CIEMNY} onClick={() => zamykanie_z_zapisem({ analytics: true, maps: true })}>
                Zezwól na wszystkie
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
