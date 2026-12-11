import type { NazwaIkony } from '@/wspolne/ui/IkonyLinii';

// Dane podstrony "SEO i widoczność w Google" (/pricing/seo): jedno miejsce dla ceny poradnika, adresu zakupu i daty aktualizacji.
// Datę zmienia się przy każdej merytorycznej zmianie treści lub ceny (widać ją na stronie i w danych strukturalnych).
export const DATA_AKTUALIZACJI = '2026-12-11';

// Cena poradnika "Wizytówka Google w jeden wieczór". Zmiana tutaj poprawia ją w całej podstronie.
export const CENA_PORADNIKA = { pl: '39 zł', en: '39 PLN' } as const;

// Dokąd prowadzi przycisk zakupu. Do czasu podpięcia płatności jest to formularz kontaktowy.
// Gdy będzie link do płatności (np. Stripe), wystarczy podmienić tę jedną stałą.
export const ADRES_ZAKUPU_PORADNIKA = '/contact#contact-form';

// Sekcja sprzedazowa poradnika (PDF za CENA_PORADNIKA) jest ukryta, dopoki poradnik nie istnieje i nie ma platnosci.
// Po ustawieniu na true wracaja: sekcja produktu, pozycja w spisie tresci i pytanie o poradnik w FAQ.
export const POKAZUJ_PRODUKT_PORADNIKA = false;

// Oprawa czterech przerywnikow "ciekawostka" (Wskazowka): ikona w panelu, w kolejnosci z JSON ("przerywniki"), i wspolne tlo (gradient).
// Tlo to jeden plik dla wszystkich czterech; zmiana sciezki tutaj podmienia je w calej podstronie.
export const TLO_PRZERYWNIKOW = '/_resources/seo/tlo-ciekawostki.webp';
// Pionowe polozenie zdjecia w tle kolejnych ciekawostek (object-position Y, w procentach): im wiecej, tym gory wyzej w kadrze (kolejne ciekawostki: zjazd z gorki w dol).
export const POLOZENIA_TLA_PRZERYWNIKOW: readonly number[] = [16, 28, 40, 52];
export const IKONY_PRZERYWNIKOW: readonly NazwaIkony[] = ['wizualizacja', 'kontakt', 'telefon', 'panel'];
