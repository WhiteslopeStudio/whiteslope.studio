import { Karta } from '@/wspolne/ui/Karta';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { NaglowekSekcji, Sekcja } from '@/wspolne/ui/Sekcja';
import tresci from './tresci/pl.json';

// Sekcja strony /bialystok: wprost mowi, kim jest studio i co robi lokalnie.
// Tekst jest w HTML od razu, zeby widzialy go wyszukiwarki i asystenci AI.
export function SekcjaBialystok() {
  return (
    <Sekcja id="agencja-bialystok">
      <NaglowekSekcji tytul={tresci.tytul} opis={tresci.opis} rozmiar="duzy" />
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {tresci.uslugi.map((usluga) => (
          <Karta key={usluga.adres} className="flex flex-col items-start">
            <h3 className="hero-mobile-h1 text-[20px] leading-snug">{usluga.tytul}</h3>
            <p className="mb-6 mt-3 text-[15px] leading-relaxed text-white/70">{usluga.opis}</p>
            <div className="mt-auto">
              <Przycisk href={usluga.adres} kolor="bialy" wariant="obrys" rozmiar="maly">{usluga.przycisk}</Przycisk>
            </div>
          </Karta>
        ))}
      </div>
      <div className="mt-8">
        <Przycisk href="/contact" kolor="niebieski" strzalka>{tresci.kontakt}</Przycisk>
      </div>
    </Sekcja>
  );
}
