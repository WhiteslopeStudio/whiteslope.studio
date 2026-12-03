'use client';

import { useState } from 'react';
import Image from 'next/image';
import { KartaRozdzialu } from '@/wspolne/ui/KartaRozdzialu';
import type { Realizacja } from './dane';
import { LogoNaKarcie } from './LogoNaKarcie';
import { useTresciRealizacji } from './tresci';

// Po kliknieciu karta zamienia sie w odtwarzacz filmu.
export function KartaFilmu({ realizacja, indeks }: { realizacja: Extract<Realizacja, { rodzaj: 'film' }>; indeks: number }) {
  const tresci = useTresciRealizacji();
  const projekt = tresci.projekty[realizacja.id];
  const [odtwarzany, setOdtwarzany] = useState(false);

  if (odtwarzany) {
    return (
      <div className="relative h-full min-h-[600px] overflow-hidden md:min-h-[660px] rounded-[6px] bg-zinc-950">
        <video
          src={realizacja.film}
          poster={realizacja.kadr}
          aria-label={projekt.nazwa}
          controls
          autoPlay
          playsInline
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <KartaRozdzialu
      {...projekt}
      indeks={indeks}
      klikanie={() => setOdtwarzany(true)}
      logo={<LogoNaKarcie logo={realizacja.logo} />}
      dzialanie={tresci.obejrzyj}
      className="min-h-[600px] md:min-h-[660px]"
      tlo={<Image src={realizacja.kadr} alt="" fill sizes="(max-width: 767px) 85vw, 540px" className="object-cover object-top" />}
    />
  );
}
