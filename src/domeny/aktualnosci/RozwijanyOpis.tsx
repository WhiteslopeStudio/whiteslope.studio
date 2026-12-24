'use client';

import { useEffect, useRef, useState } from 'react';
import { StrzalkaRozwijania } from '@/wspolne/ui/StrzalkaRozwijania';
import { useTresciAktualnosci } from './tresci';

// Opis posta z zachowanymi enterami. Gdy opis jest dłuższy niż "maxLinii", jest skrócony,
// a pod nim jest strzałka w dół do rozwinięcia (mierzymy, czy tekst faktycznie się nie mieści).
export function RozwijanyOpis({
  opis,
  className = '',
  maxLinii = 3,
  wysrodkowana = false,
}: {
  opis: string;
  className?: string;
  maxLinii?: number;
  wysrodkowana?: boolean;
}) {
  const t = useTresciAktualnosci();
  const akapitRef = useRef<HTMLParagraphElement>(null);
  const [rozwiniety, setRozwiniety] = useState(false);
  const [sieNieMiesci, setSieNieMiesci] = useState(false);

  useEffect(() => {
    const akapit = akapitRef.current;
    if (!akapit) return;
    const mierzenie = () => {
      if (!rozwiniety) setSieNieMiesci(akapit.scrollHeight > akapit.clientHeight + 1);
    };
    mierzenie();
    window.addEventListener('resize', mierzenie);
    return () => window.removeEventListener('resize', mierzenie);
  }, [opis, maxLinii, rozwiniety]);

  const skrocony = !rozwiniety;

  return (
    <div>
      <p
        ref={akapitRef}
        style={skrocony ? { display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: maxLinii, overflow: 'hidden' } : undefined}
        className={`whitespace-pre-line break-words ${className}`}
      >
        {opis || t.brakOpisu}
      </p>
      {(sieNieMiesci || rozwiniety) && (
        <div className={`mt-3 flex ${wysrodkowana ? 'justify-center' : 'justify-start'}`}>
          <button
            type="button"
            onClick={() => setRozwiniety((stan) => !stan)}
            aria-expanded={rozwiniety}
            className="flex cursor-pointer flex-col items-center text-marka-czern/70 transition-colors hover:text-marka-czern"
          >
            <span className="text-[13px] font-medium">{rozwiniety ? t.mniej : t.wiecej}</span>
            <StrzalkaRozwijania rozwinieta={rozwiniety} className="-mt-0.5 h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
