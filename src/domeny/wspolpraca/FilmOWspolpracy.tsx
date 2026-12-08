'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FilmYoutube } from '@/wspolne/ui/FilmYoutube';
import { ZnakOdtwarzania } from '@/wspolne/ui/ZnakiInterfejsu';
import { useTresciWspolpracy } from './tresci';

const ID_FILMU = '_4TJyWuqkUk';

// Duży film o współpracy (poziomy, 16:9): miniatura z przyciskiem odtwarzania, film ładuje się dopiero po kliknięciu.
// Odstępy ustawia miejsce użycia przez "className". "bezTytulu": bez własnego nagłówka, gdy sekcja ma już swój.
export function FilmOWspolpracy({ className = '', bezTytulu = false }: { className?: string; bezTytulu?: boolean }) {
  const [odtwarzany, ustawOdtwarzany] = useState(false);
  const tresci = useTresciWspolpracy();

  return (
    <div className={className}>
      {!bezTytulu && (
        <h2 className="hero-mobile-h1 mb-6 max-w-[900px] text-[clamp(28px,2.6vw,40px)] leading-[1.25] tracking-tight text-zinc-950 text-balance">
          {tresci.tytulFilmu}
        </h2>
      )}
      <div className="relative aspect-video w-full overflow-hidden rounded-[6px] bg-zinc-900 shadow-karta-miekki">
        {odtwarzany ? (
          <FilmYoutube id={ID_FILMU} tytul={tresci.tytulFilmu} />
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
                <ZnakOdtwarzania className="ml-1 h-7 w-7 text-zinc-950" />
              </span>
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
