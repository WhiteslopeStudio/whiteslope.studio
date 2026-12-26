import { RozmyteTlo } from './RozmyteTlo';

// Hero podstron: bez filmu w tle. Film w hero ma tylko strona glowna (HeroSection).
// "maly" to hero 2: sam naglowek u gory i od razu tresc (cennik, kontakt, blog, realizacje, strony prawne).
// "sredni" dla podstron uslug.
const ROZMIARY = {
  sredni: { sekcja: 'pt-32 pb-16 md:pt-44 md:pb-24', tytul: 'text-[clamp(32px,4.6vw,64px)]' },
  // Hero razem ze spistrescia (SpisTresci, 50 px) zajmuje dokladnie caly ekran (100svh) na telefonie i komputerze, tresc przy dole
  wysoki: { sekcja: 'flex flex-col justify-end pt-32 pb-14 min-h-[calc(100svh-50px)] md:pt-44 md:pb-24', tytul: 'text-[clamp(34px,4.2vw,64px)]' },
  maly: { sekcja: 'pt-28 pb-10 md:pt-36 md:pb-12', tytul: 'text-[clamp(28px,3vw,42px)]' },
} as const;

const TLA = {
  czarne: 'bg-marka-czern text-marka-biel',
  niebieskie: 'bg-marka-niebieski text-marka-biel',
  // gdy tlo daje juz rodzic
  przezroczyste: 'text-marka-czern',
  biale: 'bg-marka-biel text-marka-czern',
  jasne: 'bg-linear-to-b from-marka-blekit/60 to-marka-biel text-marka-czern',
} as const;

export function HeroPodstrony({
  tytul, nadtytul, opis, przyciski, drobnyOpis, rozmyteTlo, rozmiar = 'sredni', tlo = 'czarne', pelnaSzerokosc = false, rysunek,
}: {
  tytul: React.ReactNode;
  nadtytul?: string;
  opis?: string;
  przyciski?: React.ReactNode;
  // Mniejsza czcionka opisu, np. dla tekstu pod katem wyszukiwarek
  drobnyOpis?: boolean;
  // Zdjecie w tle, mocno rozmyte i przyciemnione; napisy sa wtedy biale
  rozmyteTlo?: string;
  rozmiar?: keyof typeof ROZMIARY;
  tlo?: keyof typeof TLA;
  // Tresc od krawedzi do krawedzi (marginesy 16/24 px) zamiast ramki 1640 px
  pelnaSzerokosc?: boolean;
  // Dekoracja w tle (np. RysunekTla albo mgielka), pod trescia
  rysunek?: React.ReactNode;
}) {
  return (
    <section className={`relative isolate w-full overflow-hidden ${ROZMIARY[rozmiar].sekcja} ${TLA[rozmyteTlo ? 'czarne' : tlo]}`}>
      {rozmyteTlo && <RozmyteTlo zdjecie={rozmyteTlo} />}
      {rysunek}
      <div className={pelnaSzerokosc ? 'w-full px-4 md:px-6' : 'mx-auto w-full max-w-[1640px] px-6 md:px-12'}>
        {nadtytul && <p className="mb-3 text-[15px] font-medium opacity-60">{nadtytul}</p>}
        <h1 className={`hero-mobile-h1 max-w-[900px] leading-[1.12] tracking-tight text-balance ${ROZMIARY[rozmiar].tytul}`}>
          {tytul}
        </h1>
        {opis && <p className={`mt-4 max-w-[680px] leading-relaxed opacity-70 ${drobnyOpis ? 'text-[14px]' : 'text-[16px] md:text-[18px]'}`}>{opis}</p>}
        {przyciski && <div className="mt-8 flex flex-wrap items-center gap-3">{przyciski}</div>}
      </div>
    </section>
  );
}
