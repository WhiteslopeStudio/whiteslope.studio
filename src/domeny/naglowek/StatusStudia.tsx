'use client';

import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';
import { APP_CONFIG } from '@/lib/constants';
import { useTresciNaglowka } from './tresci';
import { useDostepnosc } from './useDostepnosc';

// Kropka obok logo: zielona w godzinach pracy. Poza nimi szara, z informacja o powrocie, a odnosnik otwiera e-mail.
export function StatusStudia() {
  const { status } = useTresciNaglowka();
  const dostepnosc = useDostepnosc();

  if (dostepnosc === null) return null;

  const dostepni = dostepnosc === 'otwarte';
  const powrot = dostepnosc === 'otwarte' ? null : status.powroty[dostepnosc];

  return (
    <LinkJezykowy
      href={dostepni ? '/contact' : `mailto:${APP_CONFIG.email}`}
      prefetch={false}
      title={dostepni ? undefined : status.napisz}
      className="group hidden items-center gap-2.5 border-l border-white/20 pl-4 text-white md:flex"
    >
      <span aria-hidden="true" className="relative flex h-2.5 w-2.5 shrink-0">
        {dostepni && <span className="absolute inset-0 animate-ping rounded-full bg-green-400 opacity-60" />}
        <span className={`relative h-2.5 w-2.5 rounded-full ${dostepni ? 'bg-green-400' : 'bg-zinc-500'}`} />
      </span>
      <span className="hidden whitespace-nowrap text-[13px] font-medium xl:block 2xl:hidden">
        {powrot ? powrot.krotko : status.otwarteKrotko}
      </span>
      <span className="hidden whitespace-nowrap leading-tight 2xl:block">
        <span className="block text-[13px] font-medium">{dostepni ? status.otwarte : status.zamkniete}</span>
        <span className="block text-[12px] text-white/55 transition-colors group-hover:text-white">
          {powrot ? powrot.pelny : status.godziny}
        </span>
      </span>
      <span className="sr-only">{powrot ? `${status.zamkniete}. ${powrot.pelny}. ${status.napisz}` : status.otwarte}</span>
    </LinkJezykowy>
  );
}
