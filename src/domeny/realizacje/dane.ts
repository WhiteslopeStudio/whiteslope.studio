// Dane realizacji niezalezne od jezyka. Napisy sa w tresci/pl.json i tresci/en.json.
// Nowa realizacje dodaje sie tutaj oraz pod tym samym kluczem w obu plikach JSON.
import { LOGA_KLIENTOW } from '@/wspolne/dane/logaKlientow';

export const REALIZACJE = [
  {
    id: 'abike',
    logo: LOGA_KLIENTOW.abike,
    rodzaj: 'strona',
    adres: 'https://4abike.com.pl',
    zdjecie: { src: '/_resources/realizacje/4abike-wysokie.webp', pozycja: 'center' },
  },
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
    id: 'majka',
    logo: LOGA_KLIENTOW.majka,
    rodzaj: 'strona',
    adres: 'https://solarium-psi.vercel.app',
    zdjecie: { src: '/_resources/realizacje/swiatloterapia-majka-wysokie.webp', pozycja: 'center' },
  },
] as const;

// Karta filmu Jawa jest wylaczona ze strony glownej (nie ma jej na liscie powyzej), ale zostaje w danych.
// Zeby ja przywrocic, wystarczy dopisac ja do REALIZACJE. Typ Realizacja obejmuje ja, zeby KartaFilmu nadal sie kompilowala.
export const KARTA_FILMU_JAWA = {
  id: 'jawa',
  // Na karcie sam owalny znak JAWA, bez dopisku z miastem
  logo: { ...LOGA_KLIENTOW.jawa, adres: '/_resources/logos/jawa_owal.webp', szerokosc: 574, wysokosc: 319 },
  rodzaj: 'film',
  youtube: 'nV3ZT21EpB4',
  kadr: '/_resources/realizacje/jawa-vlog.jpg',
} as const;

export type Realizacja = (typeof REALIZACJE)[number] | typeof KARTA_FILMU_JAWA;
