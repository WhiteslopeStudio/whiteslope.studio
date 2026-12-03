'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { JEZYKI, budowanie_adresu, czy_ma_angielski, rozpoznawanie_jezyka } from './jezyki';

// Przelacznik PL/EN w headerze. Nie pokazuje sie tam, gdzie nie ma jeszcze strony po angielsku.
export default function PrzelacznikJezyka() {
  const sciezka = usePathname();
  if (!czy_ma_angielski(sciezka)) return null;
  const aktywny = rozpoznawanie_jezyka(sciezka);

  return (
    <nav aria-label="Language" className="inline-flex h-10 items-center gap-0.5 rounded-full bg-white/10 p-1 backdrop-blur-md">
      {JEZYKI.map((jezyk) => (
        <Link
          key={jezyk}
          href={budowanie_adresu(sciezka, jezyk)}
          prefetch={false}
          hrefLang={jezyk}
          aria-current={jezyk === aktywny ? 'true' : undefined}
          className={`flex h-8 items-center rounded-full px-3 text-[13px] font-medium uppercase transition-colors ${jezyk === aktywny ? 'bg-marka-biel text-marka-czern' : 'text-marka-biel/70 hover:text-marka-biel'}`}
        >
          {jezyk}
        </Link>
      ))}
    </nav>
  );
}
