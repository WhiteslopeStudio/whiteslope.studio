'use client';

import { Przycisk } from '@/wspolne/ui/Przycisk';
import { liczenie_roku_planera } from './rokPlanera';
import { useTresciPlanera } from './tresci';
import { ZnakKalendarza } from './ZnakKalendarza';

// Mała zajawka planera do wstawienia w innych sekcjach (np. Marketing na stronie głównej).
export function ZajawkaPlanera({ className = '' }: { className?: string }) {
  const t = useTresciPlanera();
  return (
    <div className={`flex flex-col gap-3 rounded-karta border border-zinc-950/10 bg-marka-biel/70 p-4 md:flex-row md:items-center md:gap-4 ${className}`}>
      <div className="flex items-center gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-karta bg-marka-czern text-marka-biel">
        <ZnakKalendarza className="h-6 w-6" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="hero-mobile-h1 text-[16px] leading-tight text-zinc-950">
          {t.zajawka.tytul} {liczenie_roku_planera()}
        </p>
        <p className="text-[13px] leading-snug text-zinc-600">{t.zajawka.opis}</p>
      </div>
      </div>
      <div>
        <Przycisk href="/planer-marketingowy-2027" kolor="czarny" wariant="obrys" rozmiar="maly" strzalka>
          {t.zajawka.przycisk}
        </Przycisk>
      </div>
    </div>
  );
}
