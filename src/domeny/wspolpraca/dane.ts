import type { NazwaIkony } from './ikony/IkonyKrokow';

// Czesci oferty w sekcji z krokami dzialania. Adres prowadzi do istniejacej strony cennika.
// Ikony stoja w tej samej kolejnosci co hasla i opisy w pl.json i en.json.
export const OFERTA = [
  {
    id: 'strony', cennik: '/pricing/kategoria/strony',
    ikony: ['rozmowa', 'struktura', 'zdjecie', 'krzywa', 'rakieta', 'wzrost'],
  },
  {
    id: 'marketing', cennik: '/pricing/kategoria/marketing',
    ikony: ['lupa', 'plan', 'kamera', 'montaz', 'wysylka'],
  },
  {
    id: 'automatyzacje', cennik: '/pricing/kategoria/automatyzacje',
    ikony: ['lupa', 'scenariusz', 'wtyczka', 'kolba', 'rakieta'],
  },
  {
    id: 'chatboty', cennik: '/pricing/kategoria/automatyzacje',
    ikony: ['cel', 'ksiazka', 'suwaki', 'rozmowa', 'okno'],
  },
] as const satisfies readonly { id: string; cennik: string; ikony: readonly NazwaIkony[] }[];
