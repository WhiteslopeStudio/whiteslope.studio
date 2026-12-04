'use client';

import { useState } from 'react';
import { OFERTA } from './dane';
import { useTresciWspolpracy } from './tresci';

// Wspolna logika sekcji "jak dzialamy" na komputerze i telefonie: wybrana czesc oferty i jej napisy.
export function useOfertaProcesu() {
  const tresci = useTresciWspolpracy();
  const { kroki } = tresci;
  const [wybrana, ustawianie_wybranej] = useState<(typeof OFERTA)[number]['id']>('strony');
  const { cennik } = OFERTA.find((czesc) => czesc.id === wybrana)!;

  return {
    tytul: kroki.tytul,
    wybrana,
    ustawianie_wybranej,
    pozycje: OFERTA.map(({ id }) => ({ id, nazwa: kroki.oferta[id].nazwa })),
    hasla: kroki.oferta[wybrana].hasla,
    opisy: kroki.oferta[wybrana].opisy,
    przyciski: { glowny: { nazwa: tresci.przycisk, adres: '/contact' }, drugi: { nazwa: kroki.cennik, adres: cennik } },
  };
}
