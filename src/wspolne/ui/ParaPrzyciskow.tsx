import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';
import { Przycisk } from './Przycisk';


// Dwa przyciski sekcji jak w sekcjach uslug: glowny pelny i drugi z obrysem.
const ROZMIARY = { zwykly: 'px-5 py-2.5 text-[14px]', maly: 'px-4 py-1.5 text-[13px]' } as const;
const WSPOLNE = 'flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full font-medium transition-transform active:scale-95';

type Odnosnik = { nazwa: string; adres: string; nowaKarta?: boolean };

export function ParaPrzyciskow({
  glowny, drugi, rozmiar = 'zwykly', drugiCzarny = false,
}: {
  glowny?: Odnosnik;
  drugi: Odnosnik;
  rozmiar?: keyof typeof ROZMIARY;
  // Drugi przycisk z czarnym obrysem i czarnym napisem zamiast niebieskiego
  drugiCzarny?: boolean;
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
      {drugiCzarny ? (
        <Przycisk href={drugi.adres} nowaKarta={drugi.nowaKarta} kolor="czarny" wariant="obrys" rozmiar={rozmiar}>{drugi.nazwa}</Przycisk>
      ) : (
        budowanie_przycisku(drugi, 'border border-marka-chaber bg-marka-biel text-marka-chaber shadow-karta-na-bieli')
      )}
    </div>
  );
}
