'use client';

import Link from 'next/link';
import { useTresciNaglowka } from '@/domeny/naglowek/tresci';
import { NaglowekDzialu } from '@/wspolne/ui/NaglowekDzialu';
import { Okienko } from '@/wspolne/ui/Okienko';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { useTresciWyszukiwarki } from './tresci';

const SKROTY = [
  { id: 'realizacje', adres: '/projects' },
  { id: 'cennik', adres: '/pricing' },
  { id: 'blog', adres: '/blog-o-rozwoju-firmy-w-sieci' },
  { id: 'kontakt', adres: '/contact' },
  { id: 'wizualizacja', adres: '/darmowy-projekt' },
  { id: 'planer', adres: '/planer-marketingowy-2027' },
] as const;

const DZIEDZINY = [
  { id: 'strony', kolor: 'biale' },
  { id: 'automatyzacje', kolor: 'czarne' },
  { id: 'marketing', kolor: 'chaber' },
] as const;

// To, co widac przed wpisaniem czegokolwiek: trzy dziedziny i skroty do podstron.
export function SkrotyWyszukiwarki({ zamykanie }: { zamykanie: () => void }) {
  const tresci = useTresciWyszukiwarki();
  const { oferta } = useTresciNaglowka();

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {DZIEDZINY.map(({ id, kolor }) => (
          <Link key={id} href={`/pricing/kategoria/${id}`} prefetch={false} onClick={zamykanie} className="group">
            <Okienko kolor={kolor} className="h-full p-6 transition-transform duration-300 group-hover:-translate-y-1">
              <NaglowekDzialu dzial={id}>
                <span className="block text-[22px] font-medium leading-tight tracking-tight">{oferta[id].nazwa}</span>
                <span className="mt-2 block text-[14px] opacity-65">{oferta[id].opis}</span>
              </NaglowekDzialu>
              <span className="mt-6 block text-[14px] font-semibold underline-offset-4 group-hover:underline">{oferta[id].cennik}</span>
            </Okienko>
          </Link>
        ))}
      </div>
      <p className="mt-7 mb-3 text-[14px] font-medium text-zinc-600">{tresci.skroty}</p>
      <div className="flex flex-wrap gap-2">
        {SKROTY.map(({ id, adres }) => (
          <Przycisk key={id} href={adres} kolor="czarny" wariant="obrys" rozmiar="maly" onClick={zamykanie}>
            {tresci.adresySkrotow[id]}
          </Przycisk>
        ))}
      </div>
    </>
  );
}
