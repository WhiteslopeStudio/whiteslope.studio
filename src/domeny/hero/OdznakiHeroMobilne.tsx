'use client';

import EmblematBadge from '@/components/ui/EmblematBadge';
import { IkonaLokalizacji, IkonaPlatnosci, IkonaPotwierdzenia } from '@/components/ui/BadgeIcons';
import { useTresciHero } from './tresci';

// Trzy małe odznaki nad nagłówkiem hero na telefonie. Skalują się tak, żeby zawsze mieściły się w jednej linii.
// Jedno miejsce dla strony głównej i podstron usług.
export function OdznakiHeroMobilne() {
  const { odznaki } = useTresciHero();
  return (
    <div className="mb-4 flex flex-nowrap items-center gap-1.5">
      <EmblematBadge maly ikona={<IkonaPotwierdzenia />}>{odznaki.wycena.krotka}</EmblematBadge>
      <EmblematBadge maly ikona={<IkonaLokalizacji />}>{odznaki.region.krotka}</EmblematBadge>
      <EmblematBadge maly ikona={<IkonaPlatnosci />}>{odznaki.platnosc.krotka}</EmblematBadge>
    </div>
  );
}
