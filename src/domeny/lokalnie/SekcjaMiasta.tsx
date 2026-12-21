import { NaglowekSekcji, Sekcja } from '@/wspolne/ui/Sekcja';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import tresci from './tresci/pl.json';
import { adres_strony_uslugi, wstawianie_miasta, type DaneMiasta } from './miasta';

// Sekcja pod hero na stronie miasta: wewnetrzne linki do strony uslugi tego miasta i do kontaktu.
// Tekst jest w HTML od razu, zeby widzialy go wyszukiwarki.
export function SekcjaMiasta({ miasto }: { miasto: DaneMiasta }) {
  const t = tresci.miasto;
  const adresUslugi = miasto.strona ? adres_strony_uslugi(miasto.slug) : '/pricing/website';

  return (
    <Sekcja id="firmy-z-miasta">
      <NaglowekSekcji tytul={wstawianie_miasta(t.tytul, miasto)} opis={wstawianie_miasta(t.opis, miasto)} />
      <div className="flex flex-wrap items-center gap-3 [&>a]:max-w-full [&>a]:whitespace-normal [&>a]:text-left">
        <Przycisk href={adresUslugi} kolor="bialy" strzalka>{wstawianie_miasta(t.przyciskStrony, miasto)}</Przycisk>
        <Przycisk href="/contact" kolor="bialy" wariant="obrys">{t.przyciskKontakt}</Przycisk>
      </div>
    </Sekcja>
  );
}
