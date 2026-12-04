'use client';

import { useState } from 'react';
import Image from 'next/image';
import { KartaRozdzialu } from '@/wspolne/ui/KartaRozdzialu';
import { FilmYoutube } from '@/wspolne/ui/FilmYoutube';
import { CienieNaDwochTlach } from '@/wspolne/ui/SzaryDol';
import type { Realizacja } from './dane';
import { LogoNaKarcie } from './LogoNaKarcie';
import { useTresciRealizacji } from './tresci';
import { WYSOKOSC_KARTY_REALIZACJI } from './wymiary';

// Po kliknieciu karta zamienia sie w odtwarzacz filmu.
export function KartaFilmu({ realizacja, indeks, bezWejscia }: { realizacja: Extract<Realizacja, { rodzaj: 'film' }>; indeks: number; bezWejscia?: boolean }) {
  const tresci = useTresciRealizacji();
  const projekt = tresci.projekty[realizacja.id];
  const [odtwarzany, setOdtwarzany] = useState(false);

  if (odtwarzany) {
    return (
      <div className={`relative h-full ${WYSOKOSC_KARTY_REALIZACJI}`}>
        <CienieNaDwochTlach />
        <FilmYoutube id={realizacja.youtube} tytul={projekt.haslo} className="rounded-karta bg-zinc-950" />
      </div>
    );
  }

  return (
    <KartaRozdzialu
      {...projekt}
      indeks={indeks}
      bezWejscia={bezWejscia}
      dwaCienie
      jasneZdjecie
      klikanie={() => setOdtwarzany(true)}
      logo={<LogoNaKarcie logo={realizacja.logo} />}
      dzialanie={tresci.obejrzyj}
      className={WYSOKOSC_KARTY_REALIZACJI}
      tlo={<Image src={realizacja.kadr} alt="" fill sizes="(max-width: 767px) 85vw, 540px" className="object-cover object-top brightness-[1.7]" />}
    />
  );
}
