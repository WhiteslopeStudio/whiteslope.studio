'use client';

import { KrokiNumerowane } from '@/wspolne/ui/KrokiNumerowane';
import { useTresciKontaktu } from './tresci';

const IKONY_KROKOW = ['formularz', 'zegar', 'rozmowa', 'wycena'] as const;

// Co dzieje sie po wiadomosci: cztery kroki od formularza do wyceny.
export function CoDalej() {
  const tresci = useTresciKontaktu().dalej;
  return (
    <section id="dalej" className="w-full bg-marka-popiel py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1640px] px-6 md:px-12">
        <div className="mx-auto mb-16 max-w-[640px] text-center">
          <h2 className="hero-mobile-h1 text-[clamp(28px,3vw,46px)] leading-[1.15] tracking-tight text-zinc-950 text-balance">{tresci.tytul}</h2>
          <p className="mx-auto mt-5 max-w-[500px] text-[16px] leading-relaxed text-zinc-700">{tresci.opis}</p>
        </div>
        <KrokiNumerowane
          kroki={tresci.kroki.map((krok, numer) => ({
            ikona: IKONY_KROKOW[numer],
            znacznik: krok.znacznik,
            tresc: krok.odnosnik ? (
              <>
                {krok.tresc}{' '}
                <a href="#BriefHomePage" className="underline decoration-2 underline-offset-[6px] hover:text-marka-chaber">{krok.odnosnik}</a>
              </>
            ) : krok.tresc,
          }))}
        />
      </div>
    </section>
  );
}
