import { LOGA_DZIALOW } from '@/wspolne/dane/logaDzialow';
import { KATEGORIE_CENNIKA } from '@/app/pricing/components/kategorie';
import { USLUGI_AI, USLUGI_MARKETINGU, USLUGI_WEB } from '@/app/pricing/components/daneCennika';

// Dziedziny cennika. Ceny i uslugi zostaja w app/pricing/components/daneCennika.
// "slug" to koncowka adresu: /pricing/kategoria/<slug>.
export const DZIEDZINY = [
  {
    slug: 'strony', kategoria: KATEGORIE_CENNIKA[0].id, uslugi: USLUGI_WEB,
    usluga: '/pricing/website',
    logo: LOGA_DZIALOW.strony,
    naglowek: '/_resources/cennik/strony-tlo.webp',
    tlo: { zdjecie: '/_resources/cennik/strony-tlo.webp', film: null, klasy: '' },
  },
  {
    slug: 'automatyzacje', kategoria: KATEGORIE_CENNIKA[1].id, uslugi: USLUGI_AI,
    usluga: '/pricing/ai-integration/chatbot',
    logo: LOGA_DZIALOW.automatyzacje,
    naglowek: '/_resources/cennik/automatyzacje-naglowek.webp',
    tlo: { zdjecie: '/_resources/Automations/Automation8nWorkflow.webp', film: null, klasy: 'brightness-[1.35]' },
  },
  {
    slug: 'marketing', kategoria: KATEGORIE_CENNIKA[2].id, uslugi: USLUGI_MARKETINGU,
    usluga: '/pricing/video-marketing',
    logo: LOGA_DZIALOW.marketing,
    naglowek: '/_resources/cennik/marketing-kamera.webp',
    tlo: { zdjecie: '/_resources/cennik/marketing-kamera.webp', film: null, klasy: 'object-[50%_60%] brightness-90' },
  },
] as const;

export type Dziedzina = (typeof DZIEDZINY)[number];

export const budowanie_adresu_dziedziny = (slug: Dziedzina['slug']) => `/pricing/kategoria/${slug}`;

// Najnizsza cena liczbowa z listy; pozycje z wycena indywidualna sa pomijane.
export function obliczanie_ceny_od(uslugi: readonly { price: string }[]) {
  const kwoty = uslugi.map((usluga) => Number(usluga.price.replace(/\s/g, ''))).filter((kwota) => kwota > 0);
  return Math.min(...kwoty);
}
