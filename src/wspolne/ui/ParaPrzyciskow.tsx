import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';


// Dwa przyciski sekcji jak w sekcjach uslug: glowny pelny i drugi z obrysem.
const ROZMIARY = { zwykly: 'px-7 py-3 text-[15px]', maly: 'px-5 py-2 text-sm' } as const;
const WSPOLNE = 'flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full font-medium transition-transform active:scale-95';

type Odnosnik = { nazwa: string; adres: string; nowaKarta?: boolean };

export function ParaPrzyciskow({
  glowny, drugi, rozmiar = 'zwykly',
}: {
  glowny?: Odnosnik;
  drugi: Odnosnik;
  rozmiar?: keyof typeof ROZMIARY;
}) {
  const budowanie_przycisku = (odnosnik: Odnosnik, wyglad: string) => (
    <LinkJezykowy
      href={odnosnik.adres}
      prefetch={false}
      target={odnosnik.nowaKarta ? '_blank' : undefined}
      rel={odnosnik.nowaKarta ? 'noopener noreferrer' : undefined}
      className={`${WSPOLNE} ${ROZMIARY[rozmiar]} ${wyglad}`}
    >
      {odnosnik.nazwa}
    </LinkJezykowy>
  );

  return (
    <div className="flex flex-wrap items-center gap-3">
      {glowny && budowanie_przycisku(glowny, 'bg-marka-chaber text-white shadow-karta-na-bieli')}
      {budowanie_przycisku(drugi, 'border border-marka-chaber bg-marka-biel text-marka-chaber shadow-karta-na-bieli')}
    </div>
  );
}
