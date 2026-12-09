import { ZnakKrzyzyka, ZnakPtaszka } from './ZnakiInterfejsu';

const ZNAKI = {
  ptaszek: { Znak: ZnakPtaszka, kolor: 'text-marka-niebieski' },
  krzyzyk: { Znak: ZnakKrzyzyka, kolor: 'text-zinc-400' },
} as const;

// Lista, w ktorej zamiast kropek stoi maly znak narysowany w kodzie (ptaszek albo krzyzyk).
// "kolorZnaku": inny kolor znaku, np. jasniejszy niebieski na czarnym tle. "className": caly uklad listy
// (domyslnie odstepy miedzy pozycjami), np. siatka w kilku kolumnach. "pierwszaPogrubiona": pierwsza pozycja jest glowna i wyrozniona pogrubieniem.
export function ListaZnacznikow({
  pozycje, znak = 'ptaszek', kolorZnaku, tekst = 'text-[15px] leading-snug', className = 'space-y-2.5', pierwszaPogrubiona = false,
}: {
  pozycje: readonly string[];
  znak?: keyof typeof ZNAKI;
  kolorZnaku?: string;
  tekst?: string;
  className?: string;
  pierwszaPogrubiona?: boolean;
}) {
  const { Znak, kolor } = ZNAKI[znak];

  return (
    <ul className={className}>
      {pozycje.map((pozycja, numer) => (
        <li key={pozycja} className={`flex items-start gap-3 ${tekst} ${pierwszaPogrubiona && numer === 0 ? 'font-semibold' : ''}`}>
          <Znak className={`mt-[3px] h-4 w-4 shrink-0 ${kolorZnaku ?? kolor}`} />
          {pozycja}
        </li>
      ))}
    </ul>
  );
}
