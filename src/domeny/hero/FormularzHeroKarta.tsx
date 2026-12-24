'use client';

import QuickLeadForm from '@/components/ui/QuickLeadForm';
import { NaglowekFormularza } from './NaglowekFormularza';

// Formularz "bezplatna wizualizacja" w prawym dolnym rogu hero (tylko komputer), do reklam.
// Naglowek stoi wewnatrz karty, na jej gorze. "zwarty": mniejsze pola, imie i e-mail obok siebie.
export function FormularzHeroKarta({ zwarty = false }: { zwarty?: boolean }) {
  return (
    <div id="darmowy-projekt" className="w-full">
      <QuickLeadForm pionowy zwarty={zwarty} naglowek={<NaglowekFormularza />} />
    </div>
  );
}
