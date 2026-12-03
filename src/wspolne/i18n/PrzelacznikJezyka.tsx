'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { JEZYKI, budowanie_adresu, rozpoznawanie_jezyka } from './jezyki';

// Podpina się do nagłówka dopiero, gdy istnieją trasy /en (patrz docs/PLAN_REFAKTORU.md).
export default function PrzelacznikJezyka() {
  const sciezka = usePathname();
  const aktywny = rozpoznawanie_jezyka(sciezka);

  return (
    <nav aria-label="Language" className="inline-flex gap-1 rounded-full border border-marka-biel/20 p-1">
      {JEZYKI.map((jezyk) => (
        <Link
          key={jezyk}
          href={budowanie_adresu(sciezka, jezyk)}
          hrefLang={jezyk}
          aria-current={jezyk === aktywny ? 'true' : undefined}
          className={`rounded-full px-3 py-1 text-[13px] uppercase ${jezyk === aktywny ? 'bg-marka-biel text-marka-czern' : 'text-marka-biel/70'}`}
        >
          {jezyk}
        </Link>
      ))}
    </nav>
  );
}
