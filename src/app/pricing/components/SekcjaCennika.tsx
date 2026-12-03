'use client';

import Link from 'next/link';
import { useTresciCennika } from '@/domeny/cennik/tresci';
import NumerSekcji from '@/components/ui/NumerSekcji';
import Cena from './Cena';
import PrzyciskiUslugi from './PrzyciskiUslugi';

type Usluga = { id: number; title: string; description: string; price: string; icon: React.ReactNode };
type Uwaga = { tytul: string; opis: string };

// Wspólna sekcja kategorii: numer w tle, przyklejony nagłówek z lewej, lista usług z prawej.
export default function SekcjaCennika({
  id, numer, tytul, kolor, href, uslugi, naglowekUwag, wstep, uwagi,
}: {
  id: string;
  // Bez numeru i tytulu, gdy sekcja stoi sama pod naglowkiem strony
  numer?: number;
  tytul?: string;
  kolor?: string;
  href: string;
  uslugi: Usluga[];
  naglowekUwag: string;
  wstep: string;
  uwagi: Uwaga[];
}) {
  const { przejdz } = useTresciCennika();
  return (
    <section id={id} className="relative w-full scroll-mt-[100px] overflow-hidden border-t border-white/10 bg-black py-16 md:py-24">
      {numer !== undefined && kolor && (
        <div className="hidden lg:block">
          <NumerSekcji numer={numer} kolorGora={kolor} pozycja="right-10 top-[-30px]" />
        </div>
      )}
      <div className="relative mx-auto grid w-full max-w-[1640px] gap-10 px-6 md:px-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <div>
          <div className={tytul ? 'lg:sticky lg:top-32' : undefined}>
            {tytul && <h2 className="hero-mobile-h1 mb-8 text-[clamp(28px,2.6vw,40px)] leading-[1.2] tracking-tight text-white">{tytul}</h2>}
            <h3 className="mb-3 text-[17px] text-white">{naglowekUwag}</h3>
            <p className="mb-5 max-w-[440px] text-[15px] leading-relaxed text-white/65">{wstep}</p>
            <ul className="max-w-[440px] space-y-4">
              {uwagi.map((uwaga) => (
                <li key={uwaga.tytul} className="border-l-2 border-[#3561ff] pl-4">
                  <span className="block text-[15px] font-semibold text-white">{uwaga.tytul}</span>
                  <span className="text-[14px] leading-relaxed text-white/60">{uwaga.opis}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="border-b border-white/10">
          {uslugi.map((usluga) => (
            <li key={usluga.id} className="relative flex flex-col gap-5 border-t border-white/10 py-7 transition-colors hover:bg-white/[0.04] md:flex-row md:items-center md:justify-between md:px-4">
              <Link href={href} aria-label={przejdz.replace('{nazwa}', usluga.title)} className="absolute inset-0" />
              <div className="pointer-events-none relative flex items-start gap-4 md:max-w-[58%]">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">{usluga.icon}</span>
                <div>
                  <h3 className="hero-mobile-h1 mb-1 text-[20px] leading-tight tracking-tight text-white">{usluga.title}</h3>
                  <p className="text-[14px] leading-relaxed text-white/60">{usluga.description}</p>
                </div>
              </div>
              <div className="flex flex-col items-start gap-3 md:items-end">
                <div className="pointer-events-none relative"><Cena kwota={usluga.price} /></div>
                <PrzyciskiUslugi href={href} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
