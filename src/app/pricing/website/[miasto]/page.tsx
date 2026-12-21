import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getServicePackages } from '@/lib/data';
import { StronaUslugiStron } from '@/domeny/strony/StronaUslugiStron';
import { budowanie_schematu_uslugi_stron } from '@/domeny/strony/schemaUslugiStron';
import { MIASTA_ZE_STRONA_USLUGI, adres_strony_uslugi, znajdowanie_miasta } from '@/domeny/lokalnie/miasta';
import { OBRAZ_UDOSTEPNIANIA } from '@/wspolne/seo/metadane';

type Wlasciwosci = { params: Promise<{ miasto: string }> };

// Strona uslugi "Strony internetowe" dla miasta. Bialystok ma glowna strone /pricing/website, wiec go tu nie ma
// (zeby strony nie kanibalizowaly sie nawzajem).
export function generateStaticParams() {
  return MIASTA_ZE_STRONA_USLUGI.map((miasto) => ({ miasto: miasto.slug }));
}

function pobieranie_miasta(slug: string) {
  const miasto = znajdowanie_miasta(slug);
  return miasto?.strona ? { miasto, strona: miasto.strona } : null;
}

export async function generateMetadata({ params }: Wlasciwosci): Promise<Metadata> {
  const { miasto: slug } = await params;
  const dane = pobieranie_miasta(slug);
  if (!dane) return { title: 'Strona nie znaleziona - WHITESLOPE' };

  const { miasto, strona } = dane;
  const adres = adres_strony_uslugi(miasto.slug);

  return {
    title: strona.title,
    description: strona.description,
    keywords: `strony internetowe ${miasto.nazwa}, strona internetowa ${miasto.nazwa} cena, tworzenie stron ${miasto.nazwa}, ile kosztuje strona internetowa ${miasto.nazwa}, landing page ${miasto.nazwa}`,
    authors: [{ name: 'WHITESLOPE' }],
    creator: 'WHITESLOPE',
    publisher: 'WHITESLOPE',
    alternates: { canonical: adres },
    openGraph: {
      title: strona.title,
      description: strona.description,
      url: adres,
      siteName: 'WHITESLOPE',
      type: 'website',
      locale: 'pl_PL',
      images: [OBRAZ_UDOSTEPNIANIA],
    },
    twitter: {
      card: 'summary_large_image',
      title: strona.tytul,
      description: strona.description,
      images: [OBRAZ_UDOSTEPNIANIA.url],
    },
    robots: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  };
}

export default async function StronaUslugiStronMiasta({ params }: Wlasciwosci) {
  const { miasto: slug } = await params;
  const dane = pobieranie_miasta(slug);
  if (!dane) notFound();

  const { miasto, strona } = dane;
  const pakiety = getServicePackages('website');
  const pytanie = { id: `miasto-${miasto.slug}`, question: strona.pytanie, answer: strona.odpowiedz };

  const schematy = budowanie_schematu_uslugi_stron(pakiety, {
    miasto: miasto.nazwa,
    nazwa: strona.tytul,
    adres: adres_strony_uslugi(miasto.slug),
    pytanie,
  });

  return (
    <>
      {schematy.map((schemat) => (
        <script key={schemat['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemat) }} />
      ))}
      <StronaUslugiStron
        pakiety={pakiety}
        miasto={{ hero: { nadtytul: strona.nadtytul, tytul: strona.tytul, opis: strona.opis }, pytanie }}
      />
    </>
  );
}
