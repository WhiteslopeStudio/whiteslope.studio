'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useTresciZespolu } from '@/domeny/zespol/tresci';
import { APP_CONFIG } from '@/lib/constants';
import { ZESPOL } from '@/wspolne/dane/zespol';
import { Przycisk } from '@/wspolne/ui/Przycisk';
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
      className="relative flex h-[460px] flex-col items-center justify-center overflow-hidden"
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
  { imie: 'Damian Bogdanowicz', zdjecie: '/_resources/videoMarketing/Damian.webp' },
];

// Pas pod logotypami: krótki opis studia, pod nim zwarty rząd z trzema zdjęciami zespołu
// (bez odstępów) i kaflem z animowanym sygnetem.
export default function ZespolPasek() {
  const tresci = useTresciZespolu();

  return (
    <section className="relative w-full overflow-hidden bg-black pb-16 pt-16">
      {/* Tło: duży sam obrys (jasnoszary border) sygnetu, ucięty przez krawędź sekcji */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[600px] top-[490px] hidden h-[556px] w-[980px] lg:block"
        style={{
          maskImage: 'url(/_resources/logos/sygnetObrys.svg)',
          WebkitMaskImage: 'url(/_resources/logos/sygnetObrys.svg)',
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
          maskPosition: 'center',
          WebkitMaskPosition: 'center',
          maskSize: 'contain',
          WebkitMaskSize: 'contain',
          backgroundImage:
            'linear-gradient(110deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.22) 38%, rgba(110,150,255,1) 50%, rgba(255,255,255,0.22) 62%, rgba(255,255,255,0.22) 100%)',
          backgroundSize: '260% 100%',
          animation: 'sygnet-blysk 5s linear infinite',
        }}
      />
      <style>{`
        @keyframes sygnet-blysk {
          0% { background-position: 100% 0; }
          100% { background-position: 0% 0; }
        }
      `}</style>
      <div className="relative z-10 mx-auto w-full max-w-[1640px] px-12">
        <h2 className="hero-mobile-h1 relative z-10 mb-8 text-[clamp(28px,2.6vw,40px)] leading-[1.25] tracking-tight text-white text-balance">
          {tresci.tytul}
        </h2>

        {/* Zwarty rząd kafli, bez odstępów */}
        <div className="grid grid-cols-4 overflow-hidden rounded-[6px]">
          {ZESPOL.map((osoba) => (
            <div key={osoba.imie} className="relative h-[460px] bg-zinc-900">
              <Image
                src={osoba.zdjecie}
                alt={osoba.imie}
                fill
                sizes="(min-width: 1640px) 400px, 25vw"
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

          <KafelSygnetu />
        </div>

        {/* Pod zdjeciami dluzszy opis: z lewej czym sie zajmujemy i z kim, z prawej skad nazwa i kontakt */}
        <div className="relative z-10 mt-12">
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
        </div>

        {/* Współpracownicy: twórcy UGC, Damian oraz firma - osoby i firmy */}
        <div className="relative z-10 mt-12 flex flex-wrap items-center gap-x-12 gap-y-6">
          <p className="text-[18px] font-semibold tracking-tight text-white">
            {tresci.wspolpraca}
          </p>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            {WSPOLPRACOWNICY.map((osoba) => (
              <div key={osoba.imie} className="flex items-center gap-3">
                <div className="relative h-[56px] w-[56px] shrink-0 overflow-hidden rounded-full bg-zinc-800">
                  <Image
                    src={osoba.zdjecie}
                    alt={osoba.imie}
                    fill
                    sizes="56px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-[15px] font-medium leading-tight text-white">{osoba.imie}</span>
                  <span className="text-[13px] text-white/65">{tresci.opisy[osoba.imie as keyof typeof tresci.opisy]}</span>
                </div>
              </div>
            ))}

            <Image
              src="/_resources/grafika/wieslawski studio logo biale.webp"
              alt="Logo Wiesławski Studio"
              width={1280}
              height={213}
              sizes="220px"
              className="max-h-[34px] w-auto opacity-80"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
