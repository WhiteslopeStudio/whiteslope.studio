// Dane realizacji niezalezne od jezyka. Napisy sa w tresci/pl.json i tresci/en.json.
// Nowa realizacje dodaje sie tutaj oraz pod tym samym kluczem w obu plikach JSON.
import { LOGA_KLIENTOW } from '@/wspolne/dane/logaKlientow';

export const REALIZACJE = [
  {
    id: 'hmn',
    logo: LOGA_KLIENTOW.hmn,
    rodzaj: 'strona',
    adres: 'https://hmnaudio.com',
    zdjecie: { src: '/_resources/realizacje/hmn-audio-wysokie.webp', pozycja: 'center' },
  },
  {
    id: 'uroczyscie',
    logo: LOGA_KLIENTOW.uroczyscie,
    rodzaj: 'strona',
    adres: 'https://uroczyscie.com',
    zdjecie: { src: '/_resources/realizacje/uroczyscie-wysokie.webp', pozycja: 'center' },
  },
  {
    id: 'adventure',
    logo: LOGA_KLIENTOW.adventure,
    rodzaj: 'film',
    film: '/_resources/videoMarketing/mati/Whiteslope_MarekSuslik.mp4',
    kadr: '/_resources/realizacje/adventure-riders-bez-logo.jpg',
  },
] as const;

export type Realizacja = (typeof REALIZACJE)[number];
