'use client';

import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Okienko } from '@/wspolne/ui/Okienko';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { ZnakKrzyzyka } from '@/wspolne/ui/ZnakiInterfejsu';
import { NaglowekPostu } from './NaglowekPostu';
import { PrzewijakZdjec } from './PrzewijakZdjec';
import { slajdy_posta, type PostInstagram } from './posty';
import { useTresciAktualnosci } from './tresci';

// Komputer: okno z całym zdjęciem po lewej i pełnym opisem po prawej (opis można przewijać)
export function PodgladPostu({ post, onZamknij }: { post: PostInstagram; onZamknij: () => void }) {
  const t = useTresciAktualnosci();
  const przyciskZamknieciaRef = useRef<HTMLButtonElement>(null);
  const opis = post.caption?.trim() ?? '';

  useEffect(() => {
    const poprzednieOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    przyciskZamknieciaRef.current?.focus();
    const obslugaKlawisza = (zdarzenie: KeyboardEvent) => {
      if (zdarzenie.key === 'Escape') onZamknij();
    };
    window.addEventListener('keydown', obslugaKlawisza);
    return () => {
      document.body.style.overflow = poprzednieOverflow;
      window.removeEventListener('keydown', obslugaKlawisza);
    };
  }, [onZamknij]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.czytaj}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3 md:p-6"
      onClick={onZamknij}
    >
      <Okienko
        className="relative grid max-h-[90svh] w-full max-w-[1100px] grid-cols-1 overflow-y-auto md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:overflow-hidden"
        onClick={(zdarzenie) => zdarzenie.stopPropagation()}
      >
        <div className="flex min-w-0 items-center justify-center bg-zinc-100">
          <div className="w-full">
            <PrzewijakZdjec slajdy={slajdy_posta(post)} linkPosta={post.permalink} alt={opis.slice(0, 120) || t.altObrazu} klasyZdjecia="h-auto max-h-[55svh] object-contain md:max-h-[90svh]" />
          </div>
        </div>
        <div className="flex min-h-0 flex-col p-5 md:p-6">
          <div className="flex items-start justify-between gap-4">
            <NaglowekPostu nazwa={t.nazwaProfilu} znacznik={post.timestamp} />
            <button
              ref={przyciskZamknieciaRef}
              type="button"
              onClick={onZamknij}
              aria-label={t.zamknij}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-700 transition-colors hover:bg-zinc-200"
            >
              <ZnakKrzyzyka className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-5 min-h-0 flex-1 whitespace-pre-line pr-1 md:overflow-y-auto text-[16px] leading-relaxed text-zinc-800">
            {opis || t.brakOpisu}
          </p>
          <div className="mt-5">
            <Przycisk href={post.permalink} nowaKarta kolor="czarny" wariant="obrys" rozmiar="maly" strzalka>
              {t.otworz}
            </Przycisk>
          </div>
        </div>
      </Okienko>
    </div>,
    document.body,
  );
}
