import { odczytywanie_kwoty_od } from '@/domeny/cennik/kalkulator/dane';
import type { ServicePackage } from '@/lib/types';
import { DATA_AKTUALIZACJI } from './dane';
import pl from './tresci/usluga.pl.json';

const ADRES_STRONY = 'https://www.whiteslope.studio';

// Dane strukturalne strony "Strony internetowe": strona z data aktualizacji, FAQ z tych samych pytan, co na stronie,
// oraz usluga z cenami "od" (po jednej ofercie na pakiet).
// Dla strony miasta: nazwa i adres strony oraz dodatkowe pytanie FAQ (to samo, co pokazane na stronie).
export type DaneSchematuMiasta = {
  miasto: string;
  nazwa: string;
  adres: string;
  pytanie: { question: string; answer: string };
};

export function budowanie_schematu_uslugi_stron(pakiety: ServicePackage[], miasto?: DaneSchematuMiasta) {
  const pytania = miasto ? [miasto.pytanie, ...pl.faq.pytania] : pl.faq.pytania;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: miasto?.nazwa ?? pl.hero.tytul,
      url: `${ADRES_STRONY}${miasto?.adres ?? '/pricing/website'}`,
      inLanguage: 'pl',
      dateModified: DATA_AKTUALIZACJI,
      isPartOf: { '@type': 'WebSite', name: 'Whiteslope Studio', url: ADRES_STRONY },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: pytania.map((pozycja) => ({
        '@type': 'Question',
        name: pozycja.question,
        acceptedAnswer: { '@type': 'Answer', text: pozycja.answer },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Strony internetowe',
      serviceType: 'Tworzenie stron internetowych',
      areaServed: miasto ? { '@type': 'City', name: miasto.miasto } : 'PL',
      provider: { '@type': 'Organization', name: 'Whiteslope Studio', url: ADRES_STRONY },
      offers: pakiety.map((pakiet) => ({
        '@type': 'Offer',
        name: pakiet.name,
        description: pakiet.description,
        priceCurrency: 'PLN',
        priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'PLN', minPrice: odczytywanie_kwoty_od(pakiet.price) },
      })),
    },
  ];
}
