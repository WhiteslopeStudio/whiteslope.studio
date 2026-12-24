// Dane case studies niezalezne od jezyka. Napisy sa w tresci/pl.json i tresci/en.json pod "przypadki.projekty".
// Nowy przypadek dodaje sie tutaj oraz pod tym samym kluczem (slug) w obu plikach JSON.
// Brakujace pola (klient, opis, sekcje, adres) sa na stronie po prostu ukrywane.
import type pl from './tresci/pl.json';

export type KategoriaPrzypadku = 'strony' | 'aplikacje' | 'wideo';

export type MediaPrzypadku =
  | { typ: 'obraz'; src: string; pozycja?: string }
  | { typ: 'film'; src: string }
  // Film z YouTube: kadr jako zdjecie, odtwarzacz dopiero po kliknieciu
  | { typ: 'youtube'; id: string; kadr: string };

export type Przypadek = {
  slug: SlugPrzypadku;
  kategoria: KategoriaPrzypadku;
  media: MediaPrzypadku;
  adres?: string;
};

export type SlugPrzypadku = keyof typeof pl.przypadki.projekty;

export const PRZYPADKI: readonly Przypadek[] = [
  { slug: '4abike', kategoria: 'strony', adres: 'https://4abike.com.pl', media: { typ: 'obraz', src: '/_resources/realizacje/4abike.webp', pozycja: 'center' } },
  { slug: 'hmn-audio', kategoria: 'strony', adres: 'https://hmnaudio.com', media: { typ: 'obraz', src: '/_resources/realizacje/hmn-audio.webp', pozycja: 'top' } },
  { slug: 'uroczyscie', kategoria: 'strony', adres: 'https://uroczyscie.com', media: { typ: 'obraz', src: '/_resources/realizacje/uroczyscie.webp', pozycja: 'top' } },
  { slug: 'swiatloterapia-majka', kategoria: 'strony', adres: 'https://solarium-psi.vercel.app', media: { typ: 'obraz', src: '/_resources/realizacje/swiatloterapia-majka.webp', pozycja: 'center' } },
  { slug: 'easylesson', kategoria: 'aplikacje', adres: 'https://easylesson.app', media: { typ: 'obraz', src: '/_resources/stronyInternetowe/Easylesson.webp', pozycja: 'top' } },
  { slug: 'damian-bogdanowicz', kategoria: 'strony', adres: 'https://damian-bogdanowicz-site.vercel.app/', media: { typ: 'obraz', src: '/_resources/stronyInternetowe/DamianBogdanowicz.webp', pozycja: 'top' } },
  { slug: 'wieslawski-studio', kategoria: 'strony', adres: 'https://www.wieslawski.studio/', media: { typ: 'obraz', src: '/_resources/stronyInternetowe/WieslawskiStudio.webp', pozycja: 'top' } },
  { slug: 'patryk-kulesza', kategoria: 'strony', adres: 'https://korepetycje-eight.vercel.app', media: { typ: 'obraz', src: '/_resources/stronyInternetowe/PatrykKulesza.webp', pozycja: 'top' } },
  { slug: 'jawa-vlog', kategoria: 'wideo', media: { typ: 'youtube', id: 'nV3ZT21EpB4', kadr: '/_resources/realizacje/jawa-vlog.jpg' } },
  { slug: 'jawa-350-cl', kategoria: 'wideo', media: { typ: 'film', src: '/_resources/videoMarketing/mati/PORTFOLIO_Pokazanie_Jawa_350CL.mp4' } },
  { slug: 'jawa-montaz', kategoria: 'wideo', media: { typ: 'film', src: '/_resources/videoMarketing/mati/PORTFOLIO_skladanie_jawy8_poprawka.mp4' } },
];

export function szukanie_przypadku(slug: string) {
  return PRZYPADKI.find((przypadek) => przypadek.slug === slug);
}

// Kolejny projekt na liscie; po ostatnim wraca sie do pierwszego
export function nastepny_przypadek(slug: string) {
  const numer = PRZYPADKI.findIndex((przypadek) => przypadek.slug === slug);
  return PRZYPADKI[(numer + 1) % PRZYPADKI.length];
}
