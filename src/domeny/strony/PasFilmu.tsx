'use client';

import { FilmOWspolpracy } from '@/domeny/wspolpraca/FilmOWspolpracy';
import { Sekcja } from '@/wspolne/ui/Sekcja';

// Film o wspolpracy na czerni, zaraz pod "W skrocie": koniec ciemnej czesci strony, potem twarde przejscie do jasnej.
export function PasFilmu() {
  return (
    <Sekcja className="pt-4 md:pt-8">
      <FilmOWspolpracy ciemny />
    </Sekcja>
  );
}
