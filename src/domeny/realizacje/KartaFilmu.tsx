'use client';

import { useState } from 'react';
import Image from 'next/image';
import { KartaRozdzialu } from '@/wspolne/ui/KartaRozdzialu';
import { FilmYoutube } from '@/wspolne/ui/FilmYoutube';
import { CienieNaDwochTlach } from '@/wspolne/ui/SzaryDol';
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
      <div className="relative h-full min-h-[600px] md:min-h-[660px]">
        <CienieNaDwochTlach />
        <FilmYoutube id={realizacja.youtube} tytul={projekt.haslo} className="rounded-karta bg-zinc-950" />
      </div>
    );
  }

  return (
    <KartaRozdzialu
      {...projekt}
      indeks={indeks}
      dwaCienie
      jasneZdjecie
      klikanie={() => setOdtwarzany(true)}
      logo={<LogoNaKarcie logo={realizacja.logo} />}
      dzialanie={tresci.obejrzyj}
      className="min-h-[600px] md:min-h-[660px]"
      tlo={<Image src={realizacja.kadr} alt="" fill sizes="(max-width: 767px) 85vw, 540px" className="object-cover object-top brightness-[1.7]" />}
    />
  );
}
