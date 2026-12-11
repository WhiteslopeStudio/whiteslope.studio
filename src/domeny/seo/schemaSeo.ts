import { DATA_AKTUALIZACJI, POKAZUJ_PRODUKT_PORADNIKA } from './dane';
import en from './tresci/en.json';
import pl from './tresci/pl.json';

const ADRES_STRONY = 'https://www.whiteslope.studio';

// Dane strukturalne podstrony SEO: strona z data aktualizacji, FAQ z tych samych pytan co na stronie i usluga.
export function budowanie_schematu_seo(jezyk: 'pl' | 'en') {
  const tresci = jezyk === 'pl' ? pl : en;
  const sciezka = jezyk === 'pl' ? '/pricing/seo' : '/en/pricing/seo';

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: tresci.hero.tytul,
      url: `${ADRES_STRONY}${sciezka}`,
      inLanguage: jezyk,
      dateModified: DATA_AKTUALIZACJI,
      isPartOf: { '@type': 'WebSite', name: 'Whiteslope Studio', url: ADRES_STRONY },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: tresci.faq.pytania.filter((pozycja) => POKAZUJ_PRODUKT_PORADNIKA || pozycja.id !== 'poradnik').map((pozycja) => ({
        '@type': 'Question',
        name: pozycja.question,
        acceptedAnswer: { '@type': 'Answer', text: pozycja.answer },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: jezyk === 'pl' ? 'SEO i wizytówka Google' : 'SEO and Google Business Profile',
      serviceType: jezyk === 'pl' ? 'Pozycjonowanie lokalne i SEO' : 'Local SEO',
      areaServed: 'PL',
      provider: { '@type': 'Organization', name: 'Whiteslope Studio', url: ADRES_STRONY },
    },
  ];
}
