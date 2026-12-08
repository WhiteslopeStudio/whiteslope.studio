import { ZnakPtaszka } from './ZnakiInterfejsu';

// "ciemna": biale linie i znaki na kolorowym albo czarnym tle.
// Wykaz punktow: w kazdym okragly znak z ptaszkiem, tytul i opis, a punkty dzieli cienka pozioma linia.
export function WykazZPtaszkiem({ pozycje, ciemna = false, className = '' }: { pozycje: readonly { tytul: string; opis: string }[]; ciemna?: boolean; className?: string }) {
  return (
    <ul className={className}>
      {pozycje.map((pozycja) => (
        <li key={pozycja.tytul} className={`flex gap-5 border-b py-7 ${ciemna ? 'border-marka-biel/30' : 'border-marka-czern/15'} first:pt-0`}>
          <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${ciemna ? 'border-marka-biel text-marka-biel' : 'border-marka-niebieski text-marka-niebieski'}`}>
            <ZnakPtaszka className="h-4 w-4" />
          </span>
          <div>
            <h3 className="hero-mobile-h1 text-[clamp(19px,1.6vw,22px)] leading-[1.25] tracking-tight">{pozycja.tytul}</h3>
            <p className={`mt-2 text-[15px] leading-relaxed ${ciemna ? 'text-marka-biel/85' : 'text-marka-czern/70'}`}>{pozycja.opis}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
