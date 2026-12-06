'use client';

import Image from 'next/image';
import { useState } from 'react';
import { FilmYoutube } from '@/wspolne/ui/FilmYoutube';
import type { MediaPrzypadku as Media } from './przypadki';

// Podglad na karcie: nieruchomy kadr, bez dzwieku. Wersja "duze": pelny obraz w oryginalnych proporcjach
// albo odtwarzacz z przyciskami.
export function MediaPrzypadku({ media, tytul, tryb, tekstOdtworz }: { media: Media; tytul: string; tryb: 'karta' | 'duze'; tekstOdtworz?: string }) {
  const [odtwarzanie, ustawianie_odtwarzania] = useState(false);

  if (media.typ === 'obraz') {
    return tryb === 'karta' ? (
      <Image
        src={media.src}
        alt={tytul}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1280px) 50vw, 33vw"
        style={{ objectPosition: media.pozycja }}
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    ) : (
      <Image src={media.src} alt={tytul} width={1920} height={1200} sizes="(max-width: 1640px) 100vw, 1640px" priority className="h-auto w-full" />
    );
  }

  if (media.typ === 'film') {
    return tryb === 'karta' ? (
      <video
        src={`${media.src}#t=0.5`}
        muted
        playsInline
        preload="metadata"
        aria-label={tytul}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    ) : (
      <video src={`${media.src}#t=0.5`} controls playsInline preload="metadata" aria-label={tytul} className="mx-auto h-auto max-h-[85vh] w-full" />
    );
  }

  if (tryb === 'karta') {
    return (
      <Image
        src={media.kadr}
        alt={tytul}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1280px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="relative mx-auto aspect-video w-full max-w-[1100px] bg-black">
      {odtwarzanie ? (
        <FilmYoutube id={media.id} tytul={tytul} />
      ) : (
        <button type="button" onClick={() => ustawianie_odtwarzania(true)} aria-label={tekstOdtworz} className="group absolute inset-0 cursor-pointer">
          <Image src={media.kadr} alt={tytul} fill sizes="(max-width: 1100px) 100vw, 1100px" className="object-cover" />
          <span className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/15" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-karta-mocny">
            <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-black" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}
