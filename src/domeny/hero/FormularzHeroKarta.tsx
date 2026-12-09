'use client';

import QuickLeadForm from '@/components/ui/QuickLeadForm';
import { NaglowekFormularza } from './NaglowekFormularza';

// Formularz "bezplatna wizualizacja" w prawym dolnym rogu hero (tylko komputer), do reklam.
// Naglowek stoi wewnatrz karty, na jej gorze.
export function FormularzHeroKarta() {
  return (
    <div id="darmowy-projekt" className="w-full">
      <QuickLeadForm pionowy naglowek={<NaglowekFormularza />} />
    </div>
  );
}
