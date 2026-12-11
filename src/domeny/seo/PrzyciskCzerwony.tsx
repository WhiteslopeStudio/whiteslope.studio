import type { ComponentProps } from 'react';
import { Przycisk } from '@/wspolne/ui/Przycisk';

// Glowny przycisk wezwania do dzialania w karminie marki (marka-pomarancz), tak jak przycisk pakietow na stronie "Strony internetowe".
// Jeden taki przycisk w grupie; reszta przyciskow zostaje biala albo z obrysem.
export function PrzyciskCzerwony({ className = '', ...reszta }: Omit<ComponentProps<typeof Przycisk>, 'kolor' | 'wariant'>) {
  return <Przycisk {...reszta} kolor="niebieski" className={`!shadow-none !border-marka-pomarancz !bg-marka-pomarancz !text-marka-biel hover:!bg-marka-pomarancz/85 ${className}`} />;
}
