'use client';

import Image from 'next/image';
import { KartaRozdzialu } from '@/wspolne/ui/KartaRozdzialu';
import type { Realizacja } from './dane';
import { LogoNaKarcie } from './LogoNaKarcie';
import { useTresciRealizacji } from './tresci';
import { WYSOKOSC_KARTY_REALIZACJI } from './wymiary';

export function KartaStrony({ realizacja, indeks, bezWejscia }: { realizacja: Extract<Realizacja, { rodzaj: 'strona' }>; indeks: number; bezWejscia?: boolean }) {
  const tresci = useTresciRealizacji();
  const projekt = tresci.projekty[realizacja.id];

  return (
    <KartaRozdzialu
      {...projekt}
      indeks={indeks}
      bezWejscia={bezWejscia}
      dwaCienie
      jasneZdjecie
      adres={realizacja.adres}
      logo={<LogoNaKarcie logo={realizacja.logo} />}
      dzialanie={tresci.zobaczStrone}
      className={WYSOKOSC_KARTY_REALIZACJI}
      tlo={
        <span className="absolute inset-x-0 -top-6 block aspect-square overflow-hidden md:top-0">
          <Image
            src={realizacja.zdjecie.src}
            alt={projekt.nazwa}
            fill
            sizes="(max-width: 767px) 85vw, 540px"
            style={{ objectPosition: realizacja.zdjecie.pozycja }}
            className="object-cover brightness-[1.22] transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zinc-950 to-transparent" />
        </span>
      }
    />
  );
}
