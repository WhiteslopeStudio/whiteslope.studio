import { Etykieta } from './Etykieta';

// Naglowek sekcji w plaskim stylu: tytul po lewej, a opis po prawej, nizej niz tytul.
// "opisWRamce": opis na litym pomaranczowo-czerwonym polu z bialym tekstem, zeby rysunek w tle nie przeswitywal przez tekst.
// "srodek": wysrodkowany wstep (etykieta, tytul, opis jeden pod drugim).
// Tytul zawsze ma wage naglowkow marki (hero-mobile-h1), czyli 500.
export function NaglowekRozdzielony({
  tytul, nadtytul, opis, ciemny = false, opisWRamce = false, uklad = 'rozdzielony', className = '',
}: {
  tytul: React.ReactNode;
  nadtytul?: string;
  opis?: string;
  ciemny?: boolean;
  opisWRamce?: boolean;
  uklad?: 'rozdzielony' | 'srodek';
  className?: string;
}) {
  const kolorOpisu = ciemny ? 'text-marka-biel/85' : 'text-marka-czern/65';

  if (uklad === 'srodek') {
    return (
      <header className={`mx-auto flex max-w-[820px] flex-col items-center text-center ${className}`}>
        {nadtytul && <Etykieta ciemna={ciemny}>{nadtytul}</Etykieta>}
        <h2 className="hero-mobile-h1 mt-5 text-[clamp(28px,3vw,46px)] leading-[1.15] tracking-tight text-balance">{tytul}</h2>
        {opis && <p className={`mt-5 text-[16px] leading-relaxed md:text-[17px] ${kolorOpisu}`}>{opis}</p>}
      </header>
    );
  }

  return (
    <header className={`grid gap-6 md:grid-cols-12 md:gap-10 ${className}`}>
      <div className="md:col-span-7">
        {nadtytul && <Etykieta ciemna={ciemny}>{nadtytul}</Etykieta>}
        <h2 className="hero-mobile-h1 mt-5 max-w-[760px] text-[clamp(28px,3vw,46px)] leading-[1.15] tracking-tight text-balance">{tytul}</h2>
      </div>
      {opis && (
        <p className={`text-[16px] leading-relaxed md:col-span-4 md:col-start-9 md:mt-12 md:text-[17px] ${opisWRamce ? 'bg-marka-pomarancz p-5 text-marka-biel' : kolorOpisu}`}>{opis}</p>
      )}
    </header>
  );
}
