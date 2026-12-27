import type { Metadata } from 'next';

// Jedno miejsce z tytulami i opisami podstron. Frazy: agencja marketingowa i digital Bialystok,
// strony i sklepy internetowe, rolki na social media, automatyzacje AI, SaaS.
// Nie prowadzimy kampanii Meta Ads ani Google Ads, wiec nie obiecujemy ich w opisach.
type OpisPodstrony = { sciezka: string; tytul: string; opis: string; slowa: string; jezyk?: 'en' };

const SLOWA_PL = 'agencja marketingowa Białystok, agencja digital Białystok, strony internetowe Białystok, sklepy internetowe, rolki na social media, UGC, automatyzacje AI, chatboty AI, aplikacje SaaS';
const SLOWA_EN = 'marketing agency Białystok, digital agency Poland, websites, online stores, social media reels, UGC, AI automation, SaaS';

export const PODSTRONY = {
  glowna: {
    sciezka: '/',
    tytul: 'Agencja Marketingowa Whiteslope Studio | Białystok',
    opis: 'Agencja marketingowa i digital z Białegostoku: strony i sklepy internetowe, rolki na social media i UGC, automatyzacje AI oraz aplikacje SaaS.',
    slowa: SLOWA_PL,
  },
  glownaEn: {
    sciezka: '/en',
    tytul: 'Marketing Agency Whiteslope Studio | Białystok, Poland',
    opis: 'Marketing and digital agency from Białystok: websites, online stores, social media reels and UGC, AI automation and SaaS applications.',
    slowa: SLOWA_EN,
    jezyk: 'en',
  },
  kontakt: {
    sciezka: '/contact',
    tytul: 'Kontakt | Agencja Marketingowa Whiteslope Białystok',
    opis: 'Porozmawiaj z agencją marketingową i digital z Białegostoku o stronie, sklepie, rolkach na social media, automatyzacji AI lub SaaS. Darmowa konsultacja.',
    slowa: SLOWA_PL,
  },
  kontaktEn: {
    sciezka: '/en/contact',
    tytul: 'Contact | Whiteslope Marketing Agency Białystok',
    opis: 'Talk to our marketing and digital agency about a website, online store, social media reels, AI automation or SaaS. Free consultation.',
    slowa: SLOWA_EN,
    jezyk: 'en',
  },
  realizacje: {
    sciezka: '/projects',
    tytul: 'Realizacje: strony, sklepy i SaaS | Agencja Whiteslope Białystok',
    opis: 'Zobacz realizacje agencji marketingowej i digital z Białegostoku: strony i sklepy internetowe, aplikacje SaaS, automatyzacje AI i marketing.',
    slowa: SLOWA_PL,
  },
  realizacjeEn: {
    sciezka: '/en/projects',
    tytul: 'Case studies: websites, apps and films | Whiteslope Białystok',
    opis: 'Case studies from a marketing and digital agency in Białystok: websites, SaaS apps, video marketing and AI automation.',
    slowa: SLOWA_EN,
    jezyk: 'en',
  },
  aktualnosci: {
    sciezka: '/blog-o-rozwoju-firmy-w-sieci',
    tytul: 'Blog o rozwoju firmy w sieci | Whiteslope Białystok',
    opis: 'Blog o rozwoju firmy w sieci: jak rozwinąć firmę w internecie w Białymstoku, na prawdziwych projektach. Zdjęcia, własna strona, serwisy z rezerwacjami i SEO.',
    slowa: SLOWA_PL,
  },
  stories: {
    sciezka: '/stories',
    tytul: 'Stories: historie z firmy | Whiteslope Białystok',
    opis: 'Whiteslope Stories: nowe strony internetowe, rolki i UGC, sesje zdjęciowe, relacje z wydarzeń i promocje z Instagrama agencji z Białegostoku.',
    slowa: SLOWA_PL,
  },
  youtube: {
    sciezka: '/youtube',
    tytul: 'YouTube: filmy agencji | Whiteslope Białystok',
    opis: 'Filmy z kanału Whiteslope Studio na YouTube: realizacje, marketing i strony internetowe od agencji z Białegostoku.',
    slowa: SLOWA_PL,
  },
  brief: {
    sciezka: '/brief',
    tytul: 'Brief projektu | Agencja Marketingowa Whiteslope Białystok',
    opis: 'Opisz swój projekt: stronę, sklep internetowy, rolki na social media, automatyzację AI lub aplikację SaaS. Wycena do 48 godzin.',
    slowa: SLOWA_PL,
  },
  uslugaStronEn: {
    sciezka: '/en/pricing/website',
    tytul: 'Websites and online stores | Whiteslope Studio Białystok',
    opis: 'Websites and online stores from a team in Białystok. Free visual project before you buy, quote within 48 hours, payment after the website is finished.',
    slowa: SLOWA_EN,
    jezyk: 'en',
  },
  uslugaSeo: {
    sciezka: '/pricing/seo',
    tytul: 'SEO i wizytówka Google Białystok | Poradnik i usługa | Whiteslope',
    opis: 'Wizytówka Google i SEO dla firm lokalnych. Poradnik w 3 krokach, gotowy zestaw Wizytówka Google w jeden wieczór albo usługa od agencji z Białegostoku. Wycena do 48 godzin.',
    slowa: 'SEO Białystok, pozycjonowanie Białystok, wizytówka Google Białystok, Google Moja Firma, SEO lokalne, widoczność w Google i AI, jak poprawić wizytówkę Google',
  },
  uslugaSeoEn: {
    sciezka: '/en/pricing/seo',
    tytul: 'SEO and Google Business Profile | Guide and service | Whiteslope Białystok',
    opis: 'Google Business Profile and SEO for local businesses. A 3 step guide, a ready kit Google Business Profile in one evening, or a service from an agency in Białystok. Quote within 48 hours.',
    slowa: 'local SEO Poland, Google Business Profile, SEO agency Białystok, visibility in Google and AI',
    jezyk: 'en',
  },
  automatyzacje: {
    sciezka: '/pricing/ai-integration',
    tytul: 'Automatyzacje AI dla firm Białystok | Agencja Whiteslope',
    opis: 'Automatyzacje AI dla firm: chatboty, obieg dokumentów, obsługa leadów i integracje API. Agencja marketingowa i digital z Białegostoku.',
    slowa: SLOWA_PL,
  },
  chatbot: {
    sciezka: '/pricing/ai-integration/chatbot',
    tytul: 'Chatboty AI dla firm Białystok | Agencja Whiteslope',
    opis: 'Chatboty AI do obsługi klienta, sklepu internetowego i rezerwacji. Wdraża agencja marketingowa i digital z Białegostoku.',
    slowa: SLOWA_PL,
  },
  darmowyProjekt: {
    sciezka: '/darmowy-projekt',
    tytul: 'Darmowy projekt strony internetowej Białystok | Whiteslope',
    opis: 'Zobacz darmową wizualizację swojej strony internetowej, zanim zdecydujesz o zakupie. Agencja marketingowa i digital z Białegostoku.',
    slowa: SLOWA_PL,
  },
  planer: {
    sciezka: '/planer-marketingowy-2027',
    tytul: 'Planer marketingowy: kalendarz okazji na cały rok | Whiteslope Białystok',
    opis: 'Darmowy planer marketingowy: kalendarz okazji na cały rok z dobrymi praktykami i pomysłami na treści. Wybierz branżę i zapisz plan w kalendarzu. Agencja z Białegostoku.',
    slowa: SLOWA_PL + ', planer marketingowy, kalendarz marketingowy, kalendarz okazji sprzedażowych, plan marketingowy',
  },
} satisfies Record<string, OpisPodstrony>;

// Jeden obrazek z logo dla podgladu linku kazdej podstrony (Messenger, Facebook, LinkedIn).
export const OBRAZ_UDOSTEPNIANIA = {
  url: 'https://www.whiteslope.studio/_resources/og/whiteslope-studio.png',
  width: 1200,
  height: 630,
  alt: 'Whiteslope Studio, agencja marketingowa i digital z Białegostoku',
};

const JEZYKI_PAR: Record<string, Record<string, string>> = {
  '/': { 'pl-PL': '/', en: '/en' },
  '/en': { 'pl-PL': '/', en: '/en' },
  '/contact': { 'pl-PL': '/contact', en: '/en/contact' },
  '/en/contact': { 'pl-PL': '/contact', en: '/en/contact' },
  '/projects': { 'pl-PL': '/projects', en: '/en/projects' },
  '/en/projects': { 'pl-PL': '/projects', en: '/en/projects' },
  '/pricing/website': { 'pl-PL': '/pricing/website', en: '/en/pricing/website' },
  '/en/pricing/website': { 'pl-PL': '/pricing/website', en: '/en/pricing/website' },
  '/pricing/seo': { 'pl-PL': '/pricing/seo', en: '/en/pricing/seo' },
  '/en/pricing/seo': { 'pl-PL': '/pricing/seo', en: '/en/pricing/seo' },
};

// openGraph i twitter nadpisuja w calosci to, co ustawia uklad, dlatego buduje sie je razem z obrazkiem.
export function budowanie_udostepniania(tytul: string, opis: string, sciezka: string, jezyk?: 'en'): Pick<Metadata, 'openGraph' | 'twitter'> {
  return {
    openGraph: {
      title: tytul,
      description: opis,
      url: `https://www.whiteslope.studio${sciezka}`,
      siteName: 'Whiteslope Studio',
      images: [OBRAZ_UDOSTEPNIANIA],
      locale: jezyk === 'en' ? 'en_US' : 'pl_PL',
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title: tytul, description: opis, images: [OBRAZ_UDOSTEPNIANIA.url] },
  };
}

export function budowanie_metadanych(klucz: keyof typeof PODSTRONY, nadpisanie: Partial<Pick<OpisPodstrony, 'tytul' | 'opis'>> = {}): Metadata {
  const strona: OpisPodstrony = { ...PODSTRONY[klucz], ...nadpisanie };

  return {
    title: strona.tytul,
    description: strona.opis,
    keywords: strona.slowa,
    alternates: { canonical: strona.sciezka, languages: JEZYKI_PAR[strona.sciezka] },
    ...budowanie_udostepniania(strona.tytul, strona.opis, strona.sciezka, strona.jezyk),
  };
}
