'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';
import PrzelacznikJezyka from '@/wspolne/i18n/PrzelacznikJezyka';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { budowanie_adresu, dopasowanie_adresu, rozpoznawanie_jezyka } from '@/wspolne/i18n/jezyki';
import { useTresciNaglowka } from './tresci';
import { useDostepnosc } from './useDostepnosc';
import { ZnakGrota, ZnakLupy } from './ZnakiMenu';
import { ZnakFacebook, ZnakInstagram, ZnakYoutube, ZnakZamkniecia } from './ZnakiSpolecznosci';
import { liczenie_roku_planera } from '@/domeny/planer/rokPlanera';
import { DZIALY } from './dzialyOferty';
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

const KANALY = [
  { nazwa: 'YouTube', adres: 'https://www.youtube.com/@WhiteslopeStudio', Znak: ZnakYoutube },
  { nazwa: 'Instagram', adres: 'https://www.instagram.com/whiteslopestudio/', Znak: ZnakInstagram },
  { nazwa: 'Facebook', adres: 'https://www.facebook.com/profile.php?id=61583927894860&locale=pl_PL', Znak: ZnakFacebook },
] as const;

type Wlasciwosci = {
  otwarte: boolean;
  zamykanie: () => void;
  naStronieUslugi: boolean;
  otwieranieSzukania: () => void;
};

// Menu telefonu w tym samym stylu co menu na komputerze: czarne tło, białe napisy,
// jasna kapsuła przy bieżącej pozycji, strzałka przy ofercie i biały przycisk "Umów rozmowę".
export function MenuMobilne({ otwarte, zamykanie, naStronieUslugi, otwieranieSzukania }: Wlasciwosci) {
  const tresci = useTresciNaglowka();
  const sciezka = usePathname();
  const router = useRouter();
  const dostepnosc = useDostepnosc();
  const [ofertaRozwinieta, ustawianie_oferty] = useState(false);
  const [wiedzaRozwinieta, ustawianie_wiedzy] = useState(false);

  const jezyk = rozpoznawanie_jezyka(sciezka);
  const adres_pl = budowanie_adresu(sciezka, 'pl');
  const biezaca = naStronieUslugi ? 'oferta' : czy_adres_wiedzy(adres_pl) ? 'aktualnosci' : POZYCJE.find((pozycja) => pozycja.adres === adres_pl)?.id;

  const przechodzenie = (adres: string) => {
    zamykanie();
    router.push(dopasowanie_adresu(adres, jezyk));
  };

  const klasy_pozycji = (id: string) =>
    `flex w-full items-center justify-between rounded-full px-5 py-3.5 text-left text-[18px] font-medium text-marka-biel transition-colors active:bg-white/10 ${
      biezaca === id ? 'bg-white/[0.12]' : ''
    }`;

  const dostepni = dostepnosc === 'otwarte';

  return (
    <AnimatePresence>
      {otwarte && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="absolute inset-0 flex h-full w-full flex-col overflow-y-auto bg-marka-czern text-marka-biel"
          >
            {/* Górny pasek jak w headerze: logo po lewej, szukaj i zamknij po prawej */}
            <div className="flex shrink-0 items-center justify-between px-6 py-2.5">
              <Image src="/_resources/logoWhiteSlopeBlue.webp" alt="Whiteslope Studio" width={916} height={117} sizes="160px" className="h-5 w-auto object-contain" />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => { zamykanie(); otwieranieSzukania(); }}
                  aria-label={tresci.szukaj}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-marka-biel transition-colors active:bg-white/20"
                >
                  <ZnakLupy />
                </button>
                <button
                  type="button"
                  onClick={zamykanie}
                  aria-label={jezyk === 'en' ? 'Close menu' : 'Zamknij menu'}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-marka-biel transition-colors active:bg-white/20"
                >
                  <ZnakZamkniecia />
                </button>
              </div>
            </div>

            <nav className="flex flex-col gap-1 px-4 pt-4">
              {POZYCJE.map(({ id, adres }) =>
                id === 'aktualnosci' ? (
                  <div key={id}>
                    <button type="button" aria-expanded={wiedzaRozwinieta} onClick={() => ustawianie_wiedzy((stan) => !stan)} className={klasy_pozycji(id)}>
                      {tresci.menu[id]}
                      <ZnakGrota className={`transition-transform duration-200 ${wiedzaRozwinieta ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {wiedzaRozwinieta && (
                        <motion.ul
                          initial={{ maxHeight: 0, opacity: 0 }}
                          animate={{ maxHeight: 400, opacity: 1 }}
                          exit={{ maxHeight: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          {tresci.wiedza.map((pozycja, indeks) => (
                            <li key={pozycja.id}>
                              <button
                                type="button"
                                onClick={() => przechodzenie(ADRESY_WIEDZY[indeks])}
                                className="block w-full rounded-full py-2.5 pl-9 pr-5 text-left text-[16px] text-marka-biel/70 transition-colors active:bg-white/10 active:text-marka-biel"
                              >
                                {pozycja.nazwa}
                              </button>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                ) : adres === null ? (
                  <div key={id}>
                    <button type="button" aria-expanded={ofertaRozwinieta} onClick={() => ustawianie_oferty((stan) => !stan)} className={klasy_pozycji(id)}>
                      {tresci.menu[id]}
                      <ZnakGrota className={`transition-transform duration-200 ${ofertaRozwinieta ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {ofertaRozwinieta && (
                        <motion.ul
                          initial={{ maxHeight: 0, opacity: 0 }}
                          animate={{ maxHeight: 900, opacity: 1 }}
                          exit={{ maxHeight: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          {/* Drzewko: pionowa linia pod słowem "Oferta", z której odchodzi gałązka do logo każdego działu */}
                          {DZIALY.map((dzial, numer) => (
                            <li
                              key={dzial.logo.opis}
                              className={`relative ml-5 pb-2 pl-5 pt-4 before:absolute before:left-0 before:top-0 before:w-px before:bg-white/25 after:absolute after:left-0 after:top-[31px] after:h-px after:w-4 after:bg-white/25 ${numer === DZIALY.length - 1 ? 'before:h-[31px]' : 'before:h-full'}`}
                            >
                              <Image
                                src={dzial.logo.src}
                                width={dzial.logo.szerokosc}
                                height={dzial.logo.wysokosc}
                                alt={dzial.logo.opis}
                                sizes="160px"
                                className={`mb-1 ml-3 w-auto object-contain ${dzial.logo.wysokoscKlasa}`}
                              />
                              <ul>
                                {dzial.uslugi.map((usluga) => (
                                  <li key={usluga.nazwa}>
                                    <button
                                      type="button"
                                      onClick={() => przechodzenie(usluga.adres)}
                                      className="block w-full rounded-full py-2.5 pl-9 pr-5 text-left text-[16px] text-marka-biel/70 transition-colors active:bg-white/10 active:text-marka-biel"
                                    >
                                      {usluga.nazwa}
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <button key={id} type="button" onClick={() => przechodzenie(adres)} className={klasy_pozycji(id)}>
                    {tresci.menu[id]}{id === 'planer' && ` ${liczenie_roku_planera()}`}
                  </button>
                ),
              )}
            </nav>

            {/* Dół: status studia, przycisk rozmowy, język i kanały społecznościowe */}
            <div className="mt-auto flex flex-col gap-5 px-6 pb-8 pt-8">
              {dostepnosc !== null && (
                <div className="flex items-center gap-2.5 text-[13px] font-medium text-marka-biel">
                  <span aria-hidden="true" className="relative flex h-2.5 w-2.5 shrink-0">
                    {dostepni && <span className="absolute inset-0 animate-ping rounded-full bg-green-400 opacity-60" />}
                    <span className={`relative h-2.5 w-2.5 rounded-full ${dostepni ? 'bg-green-400' : 'bg-zinc-500'}`} />
                  </span>
                  {dostepni ? tresci.status.otwarte : tresci.status.zamkniete}
                  <span className="text-marka-biel/55">{dostepni ? tresci.status.godziny : ''}</span>
                </div>
              )}
              <Przycisk href="/contact" kolor="niebieski" wariant="pelny" rozmiar="maly" strzalka onClick={zamykanie} className="h-12 w-full justify-center">
                {tresci.wycena}
              </Przycisk>
              <div className="flex items-center justify-between">
                <PrzelacznikJezyka />
                <div className="flex items-center gap-2">
                  {KANALY.map(({ nazwa, adres, Znak }) => (
                    <a
                      key={nazwa}
                      href={adres}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Whiteslope Studio: ${nazwa}`}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-marka-biel transition-colors active:bg-white/20"
                    >
                      <Znak />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
