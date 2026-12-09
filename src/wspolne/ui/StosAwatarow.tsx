import Image from 'next/image';
import { ZESPOL } from '@/wspolne/dane/zespol';

// Zachodzace na siebie okragle awatary zespolu (Mateusz, Patryk, Bartek) z jednego zrodla danych (wspolne/dane/zespol.ts).
// "obwodka": kolor obwodki odcinajacy awatar od tla (musi byc kolorem tla, na ktorym stoi stos).
// Rozmiar w pikselach jest wielokrotnoscia 4 (siatka Tailwinda), zdjecia zachowuja proporcje (object-cover w okregu).
const ROZMIARY = {
  maly: { bok: 40, klasa: 'h-10 w-10', zakladka: '-ml-3' },
  sredni: { bok: 56, klasa: 'h-14 w-14', zakladka: '-ml-4' },
} as const;

export function StosAwatarow({ rozmiar = 'sredni', obwodka = 'border-marka-biel', className = '' }: { rozmiar?: keyof typeof ROZMIARY; obwodka?: string; className?: string }) {
  const { bok, klasa, zakladka } = ROZMIARY[rozmiar];

  return (
    <div className={`flex items-center ${className}`}>
      {ZESPOL.map((osoba, numer) => (
        <span key={osoba.imie} className={`relative block shrink-0 overflow-hidden rounded-full border-2 bg-zinc-200 ${klasa} ${obwodka} ${numer > 0 ? zakladka : ''}`} style={{ zIndex: ZESPOL.length - numer }}>
          <Image src={osoba.zdjecie} alt={osoba.imie} width={bok} height={bok} className={`h-full w-full object-cover ${osoba.pozycja}`} />
        </span>
      ))}
    </div>
  );
}
