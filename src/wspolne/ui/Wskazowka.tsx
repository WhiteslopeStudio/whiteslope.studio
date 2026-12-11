import Image from 'next/image';
import { PlytkaIkony, type NazwaIkony } from './IkonyLinii';

// Przerywnik "ciekawostka" miedzy sekcjami: pas z obrazem w tle na calej szerokosci, a na nim bialy panel o szerokosci tresci strony.
// Obraz stoi w miejscu wzgledem okna (position: fixed obciety przez clip-path do pasa), wiec przy przewijaniu panel przesuwa sie nad nieruchomym tlem.
// W panelu: ikona z etykieta (np. "Ciekawostka 1 z 4") w jednym rzedzie, pod spodem naglowek H3 (mniejszy od H2 sekcji) po lewej i akapit wyjasniajacy po prawej,
// w tym samym podziale 7 + 4 kolumn co NaglowekRozdzielony, zeby panel nie mial pustej prawej polowy.
// Szerokosc i marginesy jak w Sekcja (do 1640 px, px-6, od md px-12), zeby panel rownal sie z reszta tresci.
export function Wskazowka({
  etykieta, tytul, opis, ikona, zdjecie, polozenieY = 42,
}: {
  etykieta: string;
  tytul: string;
  opis: string;
  ikona: NazwaIkony;
  zdjecie: string;
  // Pionowe polozenie zdjecia w kadrze (object-position Y w procentach), zeby kolejne przerywniki pokazywaly inny fragment tla.
  polozenieY?: number;
}) {
  return (
    <aside className="relative isolate flex min-h-[460px] w-full items-center overflow-hidden bg-marka-czern py-14 md:min-h-[560px] md:py-24">
      <div aria-hidden="true" className="absolute inset-0 -z-10 [clip-path:inset(0)]">
        <div className="fixed inset-0">
          <Image src={zdjecie} alt="" fill sizes="100vw" className="object-cover" style={{ objectPosition: `50% ${polozenieY}%` }} />
          <div aria-hidden="true" className="absolute inset-0 bg-marka-biel/30" />
        </div>
      </div>
      <div className="mx-auto w-full max-w-[1640px] px-6 md:px-12">
        <div className="bg-marka-biel p-6 text-marka-czern shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)] md:p-12">
          <div className="flex items-center gap-4">
            <PlytkaIkony nazwa={ikona} />
            <p className="text-[17px] font-medium tracking-tight md:text-[21px]">{etykieta}</p>
          </div>
          <div className="mt-8 grid gap-5 md:mt-12 md:grid-cols-12 md:gap-10">
            <h3 className="hero-mobile-h1 text-[clamp(22px,2.4vw,34px)] leading-[1.2] tracking-tight text-balance md:col-span-7">{tytul}</h3>
            <p className="text-[16px] leading-relaxed text-marka-czern/85 md:col-span-4 md:col-start-9 md:text-[20px]">{opis}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
