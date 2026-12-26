'use client';

import { ListaWpisowBloga } from './ListaWpisowBloga';
import { SekcjaJasna } from '@/wspolne/ui/SekcjaJasna';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { LogoStories } from './LogoStories';
import { useFilmyYoutube } from './filmy';
import { ListaFilmowYoutube } from './ListaFilmowYoutube';
import { LINK_FACEBOOKA, LINK_PROFILU, LINK_ULUBIONYCH_GOOGLE, LINK_YOUTUBE, usePostyInstagram } from './posty';
import { SekcjaAktualnosciDesktop } from './SekcjaAktualnosciDesktop';
import { SekcjaAktualnosciMobile } from './SekcjaAktualnosciMobile';
import { useTresciAktualnosci } from './tresci';

export type StronaAktualnosci = 'stories' | 'blog' | 'youtube';

// Treść jednej z trzech podstron: Stories (posty z Instagrama), Blog (wpisy) albo YouTube (filmy).
// Stories: na telefonie pionowy feed, na komputerze siatka.
export function SekcjaAktualnosci({ strona, jakoH1 = false }: { strona: StronaAktualnosci; jakoH1?: boolean }) {
  const t = useTresciAktualnosci();
  const opis_strony = t.strony[strona];
  const { posty, stan } = usePostyInstagram(strona === 'stories');
  const { filmy, stan: stan_filmow } = useFilmyYoutube(strona === 'youtube');

  return (
    <SekcjaJasna
      id={strona}
      className="pt-4! md:pt-4!"
      tytul={
        strona === 'stories' ? (
          <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <LogoStories alt={t.nazwaStories} />
            <span aria-hidden="true">-</span>
            <span>{opis_strony.tytul}</span>
          </span>
        ) : (
          opis_strony.tytul
        )
      }
      jakoH1={jakoH1}
    >
      <p className="mb-8 max-w-[640px] text-[15px] leading-relaxed text-zinc-600">{opis_strony.opis}</p>

      {strona === 'blog' && <ListaWpisowBloga />}

      {strona === 'youtube' && (
        <>
          {stan_filmow === 'ladowanie' && (
            <div aria-hidden="true" className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {[0, 1, 2].map((numer) => (
                <div key={numer} className={`aspect-video animate-pulse rounded-karta bg-zinc-200 ${numer > 0 ? 'hidden md:block' : ''}`} />
              ))}
            </div>
          )}
          {stan_filmow === 'blad' && <p className="max-w-[560px] text-[16px] leading-relaxed text-zinc-600">{t.brakFilmow}</p>}
          {stan_filmow === 'gotowe' && <ListaFilmowYoutube filmy={filmy} />}
          <div className="mt-12 flex justify-center">
            <Przycisk href={LINK_YOUTUBE} nowaKarta kolor="czarny" wariant="obrys" strzalka>
              {t.youtube}
            </Przycisk>
          </div>
        </>
      )}

      {strona === 'stories' && (
        <>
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
            <Przycisk href={LINK_ULUBIONYCH_GOOGLE} nowaKarta kolor="czarny" wariant="obrys" strzalka>
              {t.ulubioneGoogle}
            </Przycisk>
          </div>
        </>
      )}
    </SekcjaJasna>
  );
}
