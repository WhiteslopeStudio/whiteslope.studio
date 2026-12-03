'use client';

import Link from 'next/link';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { SekcjaJasna } from '@/wspolne/ui/SekcjaJasna';
import { useTresciCennika } from './tresci';

type Usluga = { id: number; title: string; description: string; price: string; icon: React.ReactNode };

// Lista uslug z cenami (biale tlo) i obok czarny panel z czasem realizacji.
export function ListaCen({
  id, nadtytul, href, uslugi, naglowekUwag, wstep, uwagi,
}: {
  id: string;
  nadtytul: string;
  href: string;
  uslugi: Usluga[];
  naglowekUwag: string;
  wstep: string;
  uwagi: { tytul: string; opis: string }[];
}) {
  const tresci = useTresciCennika();

  return (
    <SekcjaJasna id={id} nadtytul={nadtytul} tytul={tresci.naglowekListy}>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <ul className="space-y-3 rounded-[6px] bg-white p-4 shadow-karta-miekki md:p-8">
          {uslugi.map((usluga) => (
            <li key={usluga.id}>
              <Link
                href={href}
                aria-label={tresci.przejdz.replace('{nazwa}', usluga.title)}
                className="flex flex-col gap-4 rounded-[6px] border border-zinc-200 p-5 transition-colors hover:border-marka-chaber hover:bg-marka-chaber/5 md:flex-row md:items-center"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-marka-chaber text-white">{usluga.icon}</span>
                <span className="flex-1">
                  <span className="block text-[17px] font-medium">{usluga.title}</span>
                  <span className="mt-1 block text-[14px] leading-relaxed text-zinc-600">{usluga.description}</span>
                </span>
                <span className="shrink-0 whitespace-nowrap text-[20px] font-medium tracking-tight md:min-w-[170px] md:text-right">
                  {usluga.price === 'indywidualna'
                    ? <span className="text-[15px]">{tresci.cena.indywidualna}</span>
                    : `${tresci.cena.od} ${usluga.price} ${tresci.cena.waluta}`}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="rounded-[6px] bg-zinc-950 p-8 text-white shadow-karta-miekki">
          <div className="lg:sticky lg:top-32">
            <h3 className="hero-mobile-h1 mb-3 text-[24px] leading-tight tracking-tight">{naglowekUwag}</h3>
            <p className="text-[14px] leading-relaxed text-zinc-400">{wstep}</p>
            <ul className="mt-6">
              {uwagi.map((uwaga) => (
                <li key={uwaga.tytul} className="border-t border-white/10 py-4">
                  <span className="block text-[16px] font-medium">{uwaga.tytul}</span>
                  <span className="mt-1 block text-[14px] leading-relaxed text-zinc-400">{uwaga.opis}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <Przycisk href="/contact" kolor="bialy" strzalka>{tresci.rozmowa}</Przycisk>
            </div>
          </div>
        </div>
      </div>
    </SekcjaJasna>
  );
}
