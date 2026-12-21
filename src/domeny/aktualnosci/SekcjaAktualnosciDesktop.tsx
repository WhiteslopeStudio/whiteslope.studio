'use client';

import { useState } from 'react';
import { PodgladPostu } from './PodgladPostu';
import { formatowanie_daty, okladka_posta, slajdy_posta, type PostInstagram } from './posty';
import { useTresciAktualnosci } from './tresci';

// Komputer: siatka kafelków, kliknięcie otwiera okno z pełnym opisem
export function SekcjaAktualnosciDesktop({ posty }: { posty: PostInstagram[] }) {
  const t = useTresciAktualnosci();
  const [otwarty, setOtwarty] = useState<PostInstagram | null>(null);

  return (
    <>
      <div className="grid grid-cols-3 gap-5 xl:grid-cols-4">
        {posty.map((post) => (
          <button
            key={post.id}
            type="button"
            onClick={() => setOtwarty(post)}
            aria-label={`${t.czytaj}: ${formatowanie_daty(post.timestamp)}`}
            className="group relative aspect-[4/5] overflow-hidden rounded-karta bg-zinc-200 text-left shadow-karta-na-bieli"
          >
            <img
              src={okladka_posta(post)}
              alt={post.caption?.slice(0, 120) || t.altObrazu}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {slajdy_posta(post).length > 1 && (
              <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="absolute right-3 top-3 h-5 w-5 text-marka-biel drop-shadow-[0_0_3px_rgb(0_0_0/0.5)]">
                <rect x="5" y="2" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
                <path d="M3 5v7a1.5 1.5 0 0 0 1.5 1.5H11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            )}
            <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-linear-to-t from-black/75 to-transparent px-4 pb-4 pt-12 text-marka-biel opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="line-clamp-2 whitespace-pre-line break-words text-[14px] leading-snug">{post.caption?.trim() || t.brakOpisu}</span>
              <span className="text-[12px] opacity-70">{formatowanie_daty(post.timestamp)}</span>
            </span>
          </button>
        ))}
      </div>
      {otwarty && <PodgladPostu post={otwarty} onZamknij={() => setOtwarty(null)} />}
    </>
  );
}
