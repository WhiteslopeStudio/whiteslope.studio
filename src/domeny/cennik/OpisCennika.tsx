'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SekcjaJasna } from '@/wspolne/ui/SekcjaJasna';
import { budowanie_adresu_dziedziny, DZIEDZINY } from './dane';
import { useTresciCennika } from './tresci';

// Ceny w tekscie sa podstawiane z danych cennika, zeby nie powtarzac kwot w dwoch miejscach.
function wstawianie_cen(tekst: string) {
  return tekst.replace(/\{(\w+):(\d)\}/g, (_, slug, numer) =>
    DZIEDZINY.find((dziedzina) => dziedzina.slug === slug)!.uslugi[Number(numer)].price.replace(/ /g, '\u00a0'));
}

// Dluzszy tekst pod kartami cennika, pisany pod wyszukiwarki.
export function OpisCennika() {
  const { opisCennika: opis, dziedziny, zobacz } = useTresciCennika();

  return (
    <SekcjaJasna tlo="blekit" nadtytul={opis.nadtytul} tytul={opis.tytul}>
      <div className="grid gap-5 lg:grid-cols-3">
        {DZIEDZINY.map(({ slug }) => (
          <article key={slug} className="flex flex-col rounded-[6px] bg-white p-8 shadow-karta-miekki">
            <h3 className="hero-mobile-h1 mb-4 text-[22px] leading-tight tracking-tight">{opis.dziedziny[slug].tytul}</h3>
            {opis.dziedziny[slug].akapity.map((akapit) => (
              <p key={akapit} className="mb-4 text-[15px] leading-relaxed text-zinc-600">{wstawianie_cen(akapit)}</p>
            ))}
            <Link href={budowanie_adresu_dziedziny(slug)} className="mt-auto inline-flex items-center gap-2 pt-2 text-[15px] font-medium text-marka-niebieski-ciemny hover:underline">
              {zobacz}: {dziedziny[slug].nazwa}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </article>
        ))}
      </div>

      <div className="mt-5 grid gap-x-12 rounded-[6px] bg-white px-8 py-4 shadow-karta-miekki lg:grid-cols-2">
        {opis.pytania.map((pozycja) => (
          <div key={pozycja.pytanie} className="py-5">
            <h3 className="hero-mobile-h1 mb-2 text-[18px] leading-snug">{pozycja.pytanie}</h3>
            <p className="text-[15px] leading-relaxed text-zinc-600">{wstawianie_cen(pozycja.odpowiedz)}</p>
          </div>
        ))}
      </div>
    </SekcjaJasna>
  );
}
