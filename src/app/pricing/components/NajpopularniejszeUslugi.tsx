import { Check } from 'lucide-react';
import NaszaOferta from '@/components/sections/NaszaOferta';
import Cena from './Cena';
import PrzyciskiUslugi from './PrzyciskiUslugi';
import { NAJPOPULARNIEJSZE } from './daneCennika';

export default function NajpopularniejszeUslugi() {
  return (
    <>
      <NaszaOferta tytul="Najpopularniejsze usługi" opis="Trzy rozwiązania, o które pytacie nas najczęściej." />
      <section className="w-full bg-black py-16 md:py-20">
        <div className="mx-auto grid w-full max-w-[1640px] gap-4 px-6 md:px-12 lg:grid-cols-3">
          {NAJPOPULARNIEJSZE.map((usluga) => (
            <article key={usluga.tytul} className="flex flex-col items-start rounded-[6px] border border-white/10 bg-white/[0.04] p-6 md:p-8">
              <div className="mb-6 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#3561ff]/20 px-4 py-1.5 text-[13px] font-medium text-[#c8d4ff]">{usluga.etykieta}</span>
                {usluga.termin && (
                  <span className="rounded-full bg-white px-4 py-1.5 text-[13px] font-medium text-black">{usluga.termin}</span>
                )}
              </div>
              <h3 className="hero-mobile-h1 mb-4 text-[26px] leading-tight tracking-tight text-white">{usluga.tytul}</h3>
              <p className="mb-8 text-[15px] leading-relaxed text-white/65">{usluga.opis}</p>
              <div className="mt-auto flex flex-col items-start gap-5">
                <Cena kwota={usluga.cena} />
                <PrzyciskiUslugi href={usluga.href} napis="Zobacz więcej" />
              </div>
              <p className="mt-8 w-full border-t border-white/10 pt-6 text-[15px] font-medium leading-snug text-white">{usluga.atut}</p>
              <ul className="mt-6 space-y-5">
                {usluga.cechy.map((cecha) => (
                  <li key={cecha.tytul} className="flex gap-3">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#7d9bff]" />
                    <div>
                      <h4 className="mb-1 text-[15px] text-white">{cecha.tytul}</h4>
                      <p className="text-[14px] leading-relaxed text-white/60">{cecha.opis}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
