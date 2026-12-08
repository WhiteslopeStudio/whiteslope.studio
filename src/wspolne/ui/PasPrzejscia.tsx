import { PasLaczacy, type KolorPasa } from './PasLaczacy';

// Samodzielny pas miedzy dwiema sekcjami, ktorych nie mozna zmieniac (np. wspolnego ZespolPasek):
// tlo pasa ma kolor konca gornej sekcji, a gradient dochodzi do koloru poczatku dolnej.
// Gdy gorna sekcja jest wlasna, zamiast pasa konczy sie ja PasLaczacy.
const TLA = { czern: 'bg-black' } as const;

export function PasPrzejscia({
  tlo = 'czern',
  kolor,
  className = 'h-32 md:h-44',
}: {
  tlo?: keyof typeof TLA;
  kolor: KolorPasa;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={`relative w-full ${TLA[tlo]} ${className}`}>
      <PasLaczacy kolor={kolor} className="h-full" />
    </div>
  );
}
