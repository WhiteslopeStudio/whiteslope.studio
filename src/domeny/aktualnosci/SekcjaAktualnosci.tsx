'use client';

import { SekcjaJasna } from '@/wspolne/ui/SekcjaJasna';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { LogoStories } from './LogoStories';
import { LINK_FACEBOOKA, LINK_PROFILU, LINK_YOUTUBE, usePostyInstagram } from './posty';
import { SekcjaAktualnosciDesktop } from './SekcjaAktualnosciDesktop';
import { SekcjaAktualnosciMobile } from './SekcjaAktualnosciMobile';
import { useTresciAktualnosci } from './tresci';

// Posty z Instagrama na jasnym tle (strona /blog): na telefonie pionowy feed, na komputerze siatka.
// Jedno pobranie danych, dwa układy.
export function SekcjaAktualnosci({ jakoH1 = false }: { jakoH1?: boolean }) {
  const t = useTresciAktualnosci();
  const { posty, stan } = usePostyInstagram();

  return (
    <SekcjaJasna id="aktualnosci" className="pt-4! md:pt-4!" tytul={
        <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <LogoStories alt={t.nazwaStories} />
          <span aria-hidden="true">-</span>
          <span>{t.tytul}</span>
        </span>
      } jakoH1={jakoH1}>
      {stan === 'ladowanie' && (
        <div aria-hidden="true" className="grid grid-cols-1 gap-5 md:grid-cols-3 xl:grid-cols-4">
          {[0, 1, 2, 3].map((numer) => (
            <div key={numer} className={`aspect-[4/5] animate-pulse rounded-karta bg-zinc-200 ${numer > 0 ? 'hidden md:block' : ''}`} />
          ))}
        </div>
      )}
      {stan === 'blad' && <p className="max-w-[560px] text-[16px] leading-relaxed text-zinc-600">{t.brakPostow}</p>}
      {stan === 'gotowe' && posty.length > 0 && (
        <>
          <div className="md:hidden">
            <SekcjaAktualnosciMobile posty={posty} />
          </div>
          <div className="hidden md:block">
            <SekcjaAktualnosciDesktop posty={posty} />
          </div>
        </>
      )}
      <div className="mt-12 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
        <Przycisk href={LINK_PROFILU} nowaKarta kolor="czarny" wariant="obrys" strzalka>
          {t.profil}
        </Przycisk>
        <Przycisk href={LINK_FACEBOOKA} nowaKarta kolor="czarny" wariant="obrys" strzalka>
          {t.facebook}
        </Przycisk>
        <Przycisk href={LINK_YOUTUBE} nowaKarta kolor="czarny" wariant="obrys" strzalka>
          {t.youtube}
        </Przycisk>
      </div>
    </SekcjaJasna>
  );
}
