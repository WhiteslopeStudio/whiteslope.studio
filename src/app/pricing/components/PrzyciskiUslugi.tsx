'use client';

import { useTresciCennika } from '@/domeny/cennik/tresci';
import { Przycisk } from '@/wspolne/ui/Przycisk';

export default function PrzyciskiUslugi({ href, napis }: { href: string; napis?: string }) {
  const tresci = useTresciCennika();
  return (
    <div className="relative z-10 flex gap-2">
      <Przycisk href={href} kolor="bialy" rozmiar="maly">{napis ?? tresci.sprawdz}</Przycisk>
      <Przycisk href="/contact" kolor="bialy" wariant="obrys" rozmiar="maly">{tresci.kontakt}</Przycisk>
    </div>
  );
}
