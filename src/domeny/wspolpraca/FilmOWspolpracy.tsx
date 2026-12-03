'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { useTresciWspolpracy } from './tresci';

const ID_FILMU = '_4TJyWuqkUk';

// Duży film o współpracy: miniatura z przyciskiem odtwarzania, film ładuje się dopiero po kliknięciu.
// Zdjęty ze strony głównej, czeka na podstronę o stronach internetowych.
export function FilmOWspolpracy() {
  const [odtwarzany, ustawOdtwarzany] = useState(false);
  const tresci = useTresciWspolpracy();

  return (
    <div className="mb-20">
      <h2 className="hero-mobile-h1 mb-6 text-[clamp(28px,2.6vw,40px)] leading-[1.25] tracking-tight text-zinc-950">
        {tresci.tytulFilmu}
      </h2>
    <div className="relative aspect-video w-full overflow-hidden rounded-[6px] bg-zinc-900">
      {odtwarzany ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube.com/embed/${ID_FILMU}?rel=0&autoplay=1`}
          title={tresci.tytulFilmu}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => ustawOdtwarzany(true)}
          aria-label={tresci.odtworz}
          className="group absolute inset-0 h-full w-full cursor-pointer"
        >
          <Image
            src={`https://img.youtube.com/vi/${ID_FILMU}/maxresdefault.jpg`}
            alt={`${tresci.miniatura}: ${tresci.tytulFilmu}`}
            fill
            sizes="(min-width: 1640px) 1540px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/40">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/95 shadow-lg transition-transform duration-300 group-hover:scale-105">
              <Play className="ml-1 h-7 w-7 fill-zinc-950 text-zinc-950" />
            </span>
          </div>
        </button>
      )}
    </div>
    </div>
  );
}
