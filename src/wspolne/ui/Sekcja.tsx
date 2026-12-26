// Sekcja strony: tlo na cala szerokosc, tresc w ramce 1640px z marginesami jak na stronie glownej.
const TLA = {
  czarne: 'bg-marka-czern text-marka-biel',
  biale: 'bg-marka-biel text-marka-czern',
  szare: 'bg-zinc-100 text-marka-czern',
  pomaranczowe: 'bg-marka-pomarancz text-marka-biel',
  kremowe: 'bg-marka-krem text-marka-czern',
  stalowe: 'bg-marka-stal text-marka-czern',
} as const;

// "rysunek": dekoracja w tle (np. RysunekTla w kontenerze absolute). Sekcja z rysunkiem przycina to, co wystaje poza nia.
export function Sekcja({
  children, id, tlo = 'czarne', className = '', rysunek,
}: {
  children: React.ReactNode;
  id?: string;
  tlo?: keyof typeof TLA;
  className?: string;
  rysunek?: React.ReactNode;
}) {
  return (
    <section id={id} className={`w-full py-16 md:py-24 ${rysunek ? 'relative overflow-hidden' : ''} ${TLA[tlo]} ${className}`}>
      {rysunek}
      <div className="relative mx-auto w-full max-w-[1640px] px-6 md:px-12">{children}</div>
    </section>
  );
}

const NAGLOWKI = {
  zwykly: {
    ramka: 'mb-10 max-w-[720px]',
    tytul: 'text-[clamp(28px,2.6vw,40px)] leading-[1.2]',
    opis: 'text-[16px] md:text-[17px]',
  },
  duzy: {
    ramka: 'mb-10 max-w-[900px] md:mb-14',
    tytul: 'text-[clamp(36px,4.8vw,76px)] leading-[1.05]',
    opis: 'text-[18px] md:text-[20px]',
  },
} as const;

export function NaglowekSekcji({
  tytul, nadtytul, opis, rozmiar = 'zwykly', jakoH1 = false, bezOdstepu = false, szeroki = false,
}: {
  tytul: React.ReactNode;
  nadtytul?: string;
  opis?: string;
  rozmiar?: keyof typeof NAGLOWKI;
  jakoH1?: boolean;
  // Bez dolnego marginesu, gdy nagłówek stoi w siatce obok innego elementu.
  bezOdstepu?: boolean;
  // Nagłówek na całą szerokość treści, bez ograniczenia długości linii.
  szeroki?: boolean;
}) {
  const klasy = NAGLOWKI[rozmiar];
  const Znacznik = jakoH1 ? 'h1' : 'h2';
  return (
    <header className={`${szeroki ? klasy.ramka.replace(/max-w-\[\d+px\]/, 'max-w-none') : klasy.ramka}${bezOdstepu ? ' mb-0 md:mb-0' : ''}`}>
      {nadtytul && <p className="mb-3 text-[16px] font-medium opacity-60">{nadtytul}</p>}
      <Znacznik className={`hero-mobile-h1 tracking-tight text-balance ${klasy.tytul}`}>{tytul}</Znacznik>
      {opis && <p className={`mt-4 leading-relaxed opacity-65 ${klasy.opis}`}>{opis}</p>}
    </header>
  );
}
