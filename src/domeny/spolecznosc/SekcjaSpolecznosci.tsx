'use client';

// Znaki serwisow to gotowe ikony z biblioteki (nie rysuje sie ich recznie).
import { Facebook, Instagram, Youtube } from 'lucide-react';
import { PostyWSpolecznosci } from '@/domeny/aktualnosci/PostyWSpolecznosci';
import { FilmOWspolpracy } from '@/domeny/wspolpraca/FilmOWspolpracy';
import { Okienko } from '@/wspolne/ui/Okienko';
import { POWIEKSZANIE_PRZY_NAJECHANIU } from '@/wspolne/ui/powiekszanie';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { SekcjaRozdzialow } from '@/wspolne/ui/SekcjaRozdzialow';
import { useTresciSpolecznosci } from './tresci';

const KANALY = [
  { id: 'instagram', nazwa: 'Instagram', Znak: Instagram, adres: 'https://www.instagram.com/whiteslopestudio/' },
  { id: 'youtube', nazwa: 'YouTube', Znak: Youtube, adres: 'https://www.youtube.com/@WhiteslopeStudio' },
  { id: 'facebook', nazwa: 'Facebook', Znak: Facebook, adres: 'https://www.facebook.com/profile.php?id=61583927894860&locale=pl_PL' },
] as const;

// Kanaly spolecznosciowe: niebieski gradient, nad nim posty z Instagrama w poziomej karuzeli (film z YouTube jako zapas), a pod nim czarne
// okienka z sama nazwa serwisu, bez zdjec projektow, zeby nie mylily sie z case studies.
export default function SekcjaSpolecznosci() {
  const tresci = useTresciSpolecznosci();

  return (
    <SekcjaRozdzialow tlo="mgielka" odstep="podLinia" nadtytul={tresci.nadtytul} tytul={tresci.tytul}>
      {/* Zamiast filmu: posty z Instagrama (gdy ich nie da się wczytać, wraca film) */}
      <PostyWSpolecznosci zastepczy={<FilmOWspolpracy bezTytulu className="mb-6 md:mb-8" />} />
      <div className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0">
        {KANALY.map(({ id, nazwa, Znak, adres }) => {
          const kanal = tresci.kanaly[id];
          return (
            <Okienko key={id} kolor="czarne" className={`relative flex w-[82%] shrink-0 snap-start cursor-pointer flex-col p-6 md:w-auto md:p-8 ${POWIEKSZANIE_PRZY_NAJECHANIU}`}>
              {/* Cala karta jest klikalna; dla czytnikow i klawiatury wystarcza przycisk nizej */}
              <a href={adres} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="absolute inset-0 z-10" />
              {/* Szara zawieszka bez obramowania od gornej krawedzi ze znakiem serwisu */}
              <span aria-hidden="true" className="absolute right-5 top-0 flex h-[84px] w-[68px] md:right-8 md:h-[104px] md:w-[92px] items-center justify-center rounded-b-karta bg-zinc-700 text-marka-biel">
                <Znak className="h-9 w-9 md:h-12 md:w-12" strokeWidth={1.25} />
              </span>
              <h3 className="hero-mobile-h1 text-[clamp(32px,2.8vw,44px)] leading-tight tracking-tight">{nazwa}</h3>
              <p className="mt-1 text-[15px] font-medium text-marka-mgielka">{kanal.adres}</p>
              <p className="mt-6 mb-8 border-t border-white/15 pt-6 text-[15px] leading-relaxed text-white/70">{kanal.opis}</p>
              <div className="relative z-20 mt-auto">
                <Przycisk href={adres} nowaKarta kolor="bialy" wariant="pelny" strzalka className="w-full">
                  {kanal.przycisk}
                </Przycisk>
              </div>
            </Okienko>
          );
        })}
      </div>
    </SekcjaRozdzialow>
  );
}
