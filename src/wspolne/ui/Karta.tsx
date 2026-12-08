import { ZnakKwadratow } from './ZnakKwadratow';

// Karta o twardych rogach (rounded-karta, 6 px). Tlo "ciemne" na czarne sekcje, "jasne" na biale.
// "wyniesione", "tafla" i "czarne" nie maja obramowania: odcinaja sie cieniem albo kolorem (zasada z ZASADY_UI.md).
// "odstep" brak: karta bez wewnetrznego marginesu, np. gdy u gory ma zdjecie albo rysunek od krawedzi do krawedzi.
const TLA = {
  ciemne: 'border-marka-biel/10 bg-marka-biel/[0.04] text-marka-biel',
  jasne: 'border-marka-czern/10 bg-marka-biel text-marka-czern',
  wyniesione: 'border-transparent bg-marka-biel text-marka-czern shadow-karta-miekki',
  tafla: 'border-transparent bg-marka-biel/[0.06] text-marka-biel',
  czarne: 'border-transparent bg-marka-czern text-marka-biel',
  // plaska, jasnoniebieska, bez cienia ani obramowania (styl rysunkowy sekcji)
  mgielka: 'border-transparent bg-marka-mgielka-jasna text-marka-czern',
} as const;

const ODSTEPY = {
  zwykly: 'p-6 md:p-8',
  brak: '',
} as const;

// "znak": pikselowy znak z kwadratow w prawym gornym rogu karty.
export function Karta({
  children, tlo = 'ciemne', odstep = 'zwykly', className = '', znak = false,
}: {
  children: React.ReactNode;
  tlo?: keyof typeof TLA;
  odstep?: keyof typeof ODSTEPY;
  className?: string;
  znak?: boolean;
}) {
  return (
    <div className={`rounded-karta border ${znak ? 'relative overflow-hidden' : ''} ${ODSTEPY[odstep]} ${TLA[tlo]} ${className}`}>
      {znak && <ZnakKwadratow className="absolute right-0 top-0" />}
      {children}
    </div>
  );
}
