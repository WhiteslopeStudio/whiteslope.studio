'use client';

import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';
import { formatowanie_tekstu } from '@/wspolne/ui/formatowanieTekstu';
import { HeroPodstrony } from '@/wspolne/ui/HeroPodstrony';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { MediaPrzypadku } from './MediaPrzypadku';
import { nastepny_przypadek, PRZYPADKI, type Przypadek } from './przypadki';
import { useTresciRealizacji } from './tresci';

// Strona jednego case study: tytul, duze media, tabela faktow i opis w sekcjach, kolejny projekt, zaproszenie do kontaktu.
// Pola, ktorych brakuje w danych (klient, opis, sekcje, adres), sa pomijane.
export function StronaPrzypadku({ przypadek }: { przypadek: Przypadek }) {
  const { przypadki } = useTresciRealizacji();
  const t = przypadki.szczegoly;
  const projekt = przypadki.projekty[przypadek.slug];
  const nastepny = nastepny_przypadek(przypadek.slug);
  const tekstNastepnego = przypadki.projekty[nastepny.slug];

  const fakty = [
    { nazwa: t.klient, wartosc: projekt.klient },
    { nazwa: t.rodzaj, wartosc: projekt.rodzaj },
    { nazwa: t.zakres, wartosc: projekt.zakres.join(', ') },
  ].filter((fakt) => fakt.wartosc);

  return (
    <main>
      <HeroPodstrony rozmiar="maly" pelnaSzerokosc nadtytul={projekt.rodzaj} tytul={projekt.nazwa} opis={projekt.haslo} />

      <section className="w-full bg-marka-czern px-4 pb-10 md:px-6 md:pb-14">
        <div className="overflow-hidden rounded-karta bg-marka-grafit">
          <MediaPrzypadku media={przypadek.media} tytul={projekt.nazwa} tryb="duze" tekstOdtworz={t.odtworz} />
        </div>
      </section>

      <Sekcja tlo="biale">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <aside>
            <dl className="divide-y divide-marka-czern/10 border-y border-marka-czern/10">
              {fakty.map((fakt) => (
                <div key={fakt.nazwa} className="grid grid-cols-[110px_1fr] gap-4 py-4 text-[15px]">
                  <dt className="opacity-55">{fakt.nazwa}</dt>
                  <dd>{fakt.wartosc}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {przypadek.adres && (
                <Przycisk href={przypadek.adres} nowaKarta kolor="czarny" strzalka>{t.odwiedz}</Przycisk>
              )}
              <Przycisk href="/projects" kolor="czarny" wariant="obrys">{t.wroc}</Przycisk>
            </div>
          </aside>

          <div className="space-y-10">
            {projekt.opis && <p className="hero-mobile-h1 text-[clamp(22px,2vw,30px)] leading-snug tracking-tight text-balance">{projekt.opis}</p>}
            {projekt.sekcje.map((sekcja) => (
              <section key={sekcja.naglowek}>
                <h2 className="hero-mobile-h1 text-[20px] tracking-tight md:text-[22px]">{sekcja.naglowek}</h2>
                <p className="mt-3 text-[16px] leading-relaxed text-zinc-700 md:text-[17px]">{formatowanie_tekstu(sekcja.tekst)}</p>
              </section>
            ))}
          </div>
        </div>
      </Sekcja>

      {PRZYPADKI.length > 1 && (
        <Sekcja>
          <p className="mb-4 text-[15px] font-medium opacity-60">{t.kolejnyNadtytul}</p>
          <LinkJezykowy href={`/projects/${nastepny.slug}`} className="group flex items-end justify-between gap-6 border-b border-marka-biel/20 pb-6">
            <span>
              <span className="hero-mobile-h1 block text-[clamp(32px,5vw,72px)] leading-[1.05] tracking-tight">{tekstNastepnego.nazwa}</span>
              <span className="mt-2 block text-[15px] opacity-60">{t.nastepny}</span>
            </span>
            <svg viewBox="0 0 16 16" className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:translate-x-1 md:h-12 md:w-12" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
              <path d="M2 8h12M9 3l5 5-5 5" />
            </svg>
          </LinkJezykowy>
        </Sekcja>
      )}

      <Sekcja tlo="biale">
        <div className="max-w-[720px]">
          <h2 className="hero-mobile-h1 text-[clamp(28px,2.6vw,40px)] leading-[1.2] tracking-tight">{t.ctaTytul}</h2>
          <p className="mt-4 text-[16px] leading-relaxed text-zinc-700 md:text-[17px]">{t.ctaOpis}</p>
          <div className="mt-8">
            <Przycisk href="/contact" kolor="niebieski" strzalka>{t.ctaPrzycisk}</Przycisk>
          </div>
        </div>
      </Sekcja>
    </main>
  );
}
