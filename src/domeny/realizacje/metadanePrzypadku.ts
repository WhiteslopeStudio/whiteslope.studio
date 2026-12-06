import type { Metadata } from 'next';
import { budowanie_udostepniania } from '@/wspolne/seo/metadane';
import type { Jezyk } from '@/wspolne/i18n/jezyki';
import pl from './tresci/pl.json';
import en from './tresci/en.json';
import type { SlugPrzypadku } from './przypadki';

const TRESCI = { pl, en };
const PRZYROSTEK = { pl: 'Realizacje | Whiteslope Białystok', en: 'Case studies | Whiteslope Białystok' } as const;

// Tytul i opis z tresci przypadku; adres i odpowiednik w drugim jezyku z sluga.
export function budowanie_metadanych_przypadku(slug: SlugPrzypadku, jezyk: Jezyk): Metadata {
  const projekt = TRESCI[jezyk].przypadki.projekty[slug];
  const tytul = `${projekt.nazwa}: ${projekt.haslo} | ${PRZYROSTEK[jezyk]}`;
  const opis = (projekt.opis || projekt.haslo).slice(0, 200);
  const sciezka = jezyk === 'en' ? `/en/projects/${slug}` : `/projects/${slug}`;

  return {
    title: tytul,
    description: opis,
    alternates: { canonical: sciezka, languages: { 'pl-PL': `/projects/${slug}`, en: `/en/projects/${slug}` } },
    ...budowanie_udostepniania(tytul, opis, sciezka, jezyk === 'en' ? 'en' : undefined),
  };
}
