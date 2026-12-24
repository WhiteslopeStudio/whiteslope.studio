'use client';

import { ObrysSygnetu } from '@/wspolne/ui/ObrysSygnetu';
import { useEffect, useRef, useState } from 'react';
import { usePrzewijakAutomatyczny } from '@/wspolne/hooki/usePrzewijakAutomatyczny';
import { useTelefon } from '@/wspolne/hooki/useTelefon';
import { useWidocznosc } from '@/wspolne/hooki/useWidocznosc';
import Image from 'next/image';
import { useTresciZespolu } from '@/domeny/zespol/tresci';
import { NaglowekAgencji } from '@/domeny/zespol/NaglowekAgencji';
import { APP_CONFIG } from '@/lib/constants';
import { ZESPOL } from '@/wspolne/dane/zespol';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { RozwijanaZawartosc } from '@/wspolne/ui/RozwijanaZawartosc';
import { formatowanie_tekstu } from '@/wspolne/ui/formatowanieTekstu';

// Trzy stany kafla: tło, kolor sygnetu i nazwa działu. Zmieniają się po kolei.
const STANY_KAFLA = [
  { tlo: '#000000', sygnet: '#0070ff' },
  { tlo: '#0070ff', sygnet: '#ffffff' },
  { tlo: '#ffffff', sygnet: '#000000' },
];

// Każdy stan trzyma się ~4 s, potem przechodzi po nim fala małych sygnetów w kolorze tła następnego
// stanu: najpierw zakrywa cały kafel, wtedy pod spodem podmienia się stan, a potem fala po przekątnej
// odsłania nowy. Stan wolno zmieniać tylko przy pełnym zakryciu, inaczej widać skok.
// Czasy muszą pasować do keyframes "sygnet-pokrycie" (globals.css): pełny rozmiar po 45% z 2 s,
// zanikanie od 75%.
const CZAS_TRZYMANIA_MS = 4000;
const CZAS_ANIMACJI_SYGNETU_S = 2;
const CZAS_FALI_MS = 2500;
const CZAS_ZMIANY_STANU_W_FALI_MS = 1400;
const CZAS_STANU_MS = CZAS_TRZYMANIA_MS + CZAS_FALI_MS;

// Na telefonie zdjęcia zespołu same przechodzą do następnego co tyle ms
const CZAS_ZDJECIA_NA_TELEFONIE_MS = 3500;

const SYGNET = '/_resources/logos/sygnetBlue.webp';

// Sygnet wycinany maską z pliku z przezroczystością, dzięki temu można mu zmieniać kolor w CSS
const stylMaskiSygnetu = {
  maskImage: `url(${SYGNET})`,
  WebkitMaskImage: `url(${SYGNET})`,
  maskSize: 'contain',
  WebkitMaskSize: 'contain',
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
  maskPosition: 'center',
  WebkitMaskPosition: 'center',
} as const;

// Gęsta siatka małych sygnetów, które stykają się ze sobą, bez żadnego tła pod nimi
// (pomiędzy sygnetami widać to, co jest za nimi). Każdy sygnet ma jeden kolor, który w trakcie
// animacji płynnie przechodzi z koloru obecnego sygnetu (X) w kolor następnego (Y).
// Fala idzie po przekątnej od lewego dolnego rogu do prawego górnego.
const KOLUMNY_FALI = 8;
const WIERSZE_FALI = 18;
const CZAS_PRZEKATNEJ_S = 0.42;

const KAFELKI_FALI = Array.from({ length: KOLUMNY_FALI * WIERSZE_FALI }, (_, n) => {
  const kolumna = n % KOLUMNY_FALI;
  const wiersz = Math.floor(n / KOLUMNY_FALI);
  // 0 w lewym dolnym rogu, 2 w prawym górnym
  const polozenieNaPrzekatnej =
    kolumna / (KOLUMNY_FALI - 1) + (WIERSZE_FALI - 1 - wiersz) / (WIERSZE_FALI - 1);
  return { n, opoznienie: (polozenieNaPrzekatnej / 2) * CZAS_PRZEKATNEJ_S };
});

// Sygnet w pliku zajmuje ok. 72% szerokości i 42% wysokości obrazka, więc powiększamy go
// do 140%, żeby wypełnił komórkę i stykał się z sąsiadami
const stylMaskiFali = {
  ...stylMaskiSygnetu,
  maskSize: '140%',
  WebkitMaskSize: '140%',
} as const;

const stylSiatkiFali = {
  gridTemplateColumns: `repeat(${KOLUMNY_FALI}, 1fr)`,
  gridTemplateRows: `repeat(${WIERSZE_FALI}, 1fr)`,
};

// Kafel z dużym sygnetem i nazwą działu. Fala małych sygnetów przechodzi po nim tylko
// na czas zmiany stanu, ponad głównym sygnetem i napisem.
function KafelSygnetu() {
  const { dzialy } = useTresciZespolu();
  const [stan, setStan] = useState(0);
  const [fala, setFala] = useState(0); // 0 = brak fali, kolejne wartości restartują animację
  // Stan, w którym wystartowała fala: kolory fali są zamrożone na czas całej animacji,
  // żeby zmiana stanu w połowie fali nie podmieniła ich w trakcie.
  const [stanFali, setStanFali] = useState(0);
  const stanRef = useRef(0);

  useEffect(() => {
    const timery: ReturnType<typeof setTimeout>[] = [];
    const petla = setInterval(() => {
      setStanFali(stanRef.current);
      setFala((poprzednia) => poprzednia + 1);
      timery.push(
        setTimeout(() => {
          stanRef.current = (stanRef.current + 1) % STANY_KAFLA.length;
          setStan(stanRef.current);
        }, CZAS_ZMIANY_STANU_W_FALI_MS),
      );
      timery.push(setTimeout(() => setFala(0), CZAS_FALI_MS));
    }, CZAS_STANU_MS);
    return () => {
      clearInterval(petla);
      timery.forEach(clearTimeout);
    };
  }, []);

  const aktualny = STANY_KAFLA[stan];
  const tloFaliDo = STANY_KAFLA[(stanFali + 1) % STANY_KAFLA.length].tlo;

  return (
    <div
      aria-label={`Whiteslope Studio: ${dzialy.join(', ')}`}
      role="img"
      className="relative flex h-full flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor: aktualny.tlo }}
    >
      {/* Główny sygnet */}
      <span
        aria-hidden="true"
        className="relative block h-[110px] w-[110px] shrink-0"
        style={{ ...stylMaskiSygnetu, backgroundColor: aktualny.sygnet }}
      />

      {/* Nazwa działu pod sygnetem: zawsze jedna linia, kolor zgodny z sygnetem */}
      <p
        aria-hidden="true"
        className="hero-mobile-h1 relative -mt-6 h-[30px] w-full overflow-hidden whitespace-nowrap px-3 text-center text-[clamp(12px,1.1vw,16px)] font-semibold uppercase leading-[30px] tracking-[0.03em]"
        style={{ color: aktualny.sygnet }}
      >
        <span key={stan} className="inline-block motion-safe:animate-[tekst-wejscie_0.6s_ease-out]">
          {dzialy[stan]}
        </span>
      </p>

      {/* Fala małych sygnetów (tylko podczas przejścia), na wierzchu, od lewego dolnego do
          prawego górnego rogu. Bez tła pod sygnetami; kolor płynnie zmienia się z X w Y. */}
      {fala > 0 && (
        <div
          key={fala}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 grid"
          style={stylSiatkiFali}
        >
          {KAFELKI_FALI.map((kafelek) => (
            <span
              key={kafelek.n}
              className="block"
              style={
                {
                  ...stylMaskiFali,
                  backgroundColor: tloFaliDo,
                  opacity: 0,
                  animation: `sygnet-pokrycie ${CZAS_ANIMACJI_SYGNETU_S}s ease-in-out ${kafelek.opoznienie}s both`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}

// Osoby i firmy, z którymi współpracujemy (poza zespołem)
const WSPOLPRACOWNICY = [
  { imie: 'Magda', zdjecie: '/_resources/videoMarketing/magda/MAGDA_PERSON.webp' },
  { imie: 'Patrycja', zdjecie: '/_resources/videoMarketing/patrycja/patrycja.webp' },
  { imie: 'Agnieszka', zdjecie: '/_resources/videoMarketing/agnieszka/agnieszka.webp' },
  { imie: 'Damian Bogdanowicz', zdjecie: '/_resources/videoMarketing/Damian.webp' },
];

// Kafel w rzedzie: na telefonie przewijany w bok, na komputerze jedna z czterech kolumn.
const KAFEL = 'relative h-[420px] w-[76%] shrink-0 snap-start overflow-hidden rounded-[6px] md:h-[460px] md:w-auto md:rounded-none';

// Pas pod logotypami: krótki opis studia, pod nim zwarty rząd z trzema zdjęciami zespołu
// (bez odstępów) i kaflem z animowanym sygnetem.
// Podstrona moze podac wlasne teksty ("wlasne": tytul, podtytul, kim, nazwa), zeby nie powtarzac strony glownej.
export default function ZespolPasek({ wlasne }: { wlasne?: { tytul: string; podtytul: string; kim: string[]; nazwa: string[] } }) {
  const domyslne = useTresciZespolu();
  const tresci = wlasne ? { ...domyslne, ...wlasne } : domyslne;
  const telefon = useTelefon();
  const { ref: refSekcji, widoczny } = useWidocznosc<HTMLElement>(0.3);
  const refRzedu = useRef<HTMLDivElement>(null);
  const liczbaKafli = ZESPOL.length + 1;
  const { numer: numerKafla, przechodzenie_do } = usePrzewijakAutomatyczny(refRzedu, liczbaKafli, CZAS_ZDJECIA_NA_TELEFONIE_MS, telefon && widoczny);

  return (
    <section ref={refSekcji} className="relative w-full overflow-hidden bg-black pb-12 pt-12 md:pb-16 md:pt-16">
      {/* Tło: duży sam obrys sygnetu, ucięty przez krawędź sekcji */}
      <ObrysSygnetu className="-right-[600px] top-[490px] hidden md:block" />
      <div className="relative z-10 mx-auto w-full max-w-[1640px] px-6 md:px-12">
        <NaglowekAgencji className="relative z-10 mb-8" tresci={tresci} />

        {/* Zwarty rząd kafli, bez odstępów */}
        <div ref={refRzedu} className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-2 overflow-x-auto px-6 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:gap-0 md:overflow-hidden md:rounded-[6px] md:px-0">
          {ZESPOL.map((osoba) => (
            <div key={osoba.imie} className={`${KAFEL} bg-zinc-900`}>
              <Image
                src={osoba.zdjecie}
                alt={osoba.imie}
                fill
                sizes="(min-width: 1640px) 400px, (min-width: 768px) 25vw, 76vw"
                className={`object-cover ${osoba.pozycja}`}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-4 pt-12">
                <span className="block text-[15px] font-medium text-white">{osoba.imie}</span>
                {osoba.rola && (
                  <span className="mt-0.5 block text-[13px] text-white/75">{osoba.rola}</span>
                )}
                {osoba.imie in tresci.zakresy && (
                  <span className="block text-[12px] leading-snug text-white/60">({tresci.zakresy[osoba.imie as keyof typeof tresci.zakresy]})</span>
                )}
                {osoba.telefon && (
                  <a
                    href={`tel:${osoba.telefon.replace(/\s+/g, '')}`}
                    className="mt-0.5 block text-[13px] text-white/75 transition-colors hover:text-white"
                  >
                    {osoba.telefon}
                  </a>
                )}
              </div>
            </div>
          ))}

          <div className={KAFEL}>
            <KafelSygnetu />
          </div>
        </div>

        {/* Telefon: kropki pokazują, że zdjęć jest kilka */}
        <div className="mt-4 flex items-center justify-center gap-2 md:hidden" role="tablist">
          {Array.from({ length: liczbaKafli }, (_, n) => (
            <button
              key={n}
              type="button"
              role="tab"
              aria-label={`${n + 1} / ${liczbaKafli}`}
              aria-selected={n === numerKafla}
              onClick={() => przechodzenie_do(n)}
              className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${n === numerKafla ? 'w-6 bg-white' : 'w-1.5 bg-white/30'}`}
            />
          ))}
        </div>

        {/* Pod zdjeciami dluzszy opis: z lewej czym sie zajmujemy i z kim, z prawej skad nazwa i kontakt */}
        <div className="relative z-10 mt-12">
          <RozwijanaZawartosc etykietaWiecej={tresci.wiecej} etykietaMniej={tresci.mniej} wysokoscZwinieta={230}>
            <div className="grid max-w-[1240px] gap-x-14 gap-y-4 lg:grid-cols-2">
              {[tresci.kim, tresci.nazwa].map((akapity, kolumna) => (
                <div key={kolumna} className="space-y-4">
                  {akapity.map((akapit) => (
                    <p key={akapit} className="text-[16px] leading-relaxed text-white">{formatowanie_tekstu(akapit)}</p>
                  ))}
                  {kolumna === 1 && (
                    <div className="flex flex-wrap gap-3 pt-2">
                      {ZESPOL.map((osoba) => osoba.telefon && (
                        <Przycisk key={osoba.imie} href={`tel:${osoba.telefon.replace(/\s+/g, '')}`} kolor="bialy" rozmiar="maly">{`${osoba.imie}: ${osoba.telefon}`}</Przycisk>
                      ))}
                      <Przycisk href={`mailto:${APP_CONFIG.email}`} kolor="bialy" wariant="obrys" rozmiar="maly">{tresci.napisz}</Przycisk>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </RozwijanaZawartosc>
        </div>

        {/* Współpracownicy: twórcy UGC, Damian oraz firma - osoby i firmy */}
        <div className="relative z-10 mt-9 flex flex-wrap items-center gap-x-12 gap-y-3 md:mt-12 md:gap-y-6">
          <p className="text-[13px] font-medium text-white/70 md:text-[18px] md:font-semibold md:tracking-tight md:text-white">
            {tresci.wspolpraca}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 md:gap-x-8 md:gap-y-4">
            {WSPOLPRACOWNICY.map((osoba) => (
              <div key={osoba.imie} className="flex items-center gap-2 md:gap-3">
                <div className="relative h-8 w-8 md:h-[56px] md:w-[56px] shrink-0 overflow-hidden rounded-full bg-zinc-800">
                  <Image
                    src={osoba.zdjecie}
                    alt={osoba.imie}
                    fill
                    sizes="56px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-[12px] font-medium leading-tight text-white md:text-[15px]">{osoba.imie}</span>
                  <span className="text-[11px] text-white/65 md:text-[13px]">{tresci.opisy[osoba.imie as keyof typeof tresci.opisy]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
