import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCityMetadata } from '@/lib/data';
import { StronaGlowna } from '@/domeny/glowna/StronaGlowna';
import { MIASTA, znajdowanie_miasta } from '@/domeny/lokalnie/miasta';
import { OBRAZ_UDOSTEPNIANIA } from '@/wspolne/seo/metadane';

type Wlasciwosci = { params: Promise<{ miasto: string }> };

// Strony miast generuja sie statycznie z jednej listy (domeny/lokalnie/miasta.ts).
export function generateStaticParams() {
  return MIASTA.map((miasto) => ({ miasto: miasto.slug }));
}

export async function generateMetadata({ params }: Wlasciwosci): Promise<Metadata> {
  const { miasto: slug } = await params;
  const miasto = znajdowanie_miasta(slug);
  if (!miasto) return { title: 'Miasto nie znalezione' };

  const meta = getCityMetadata(miasto.slug);
  const opis = miasto.home.description ?? meta.description;
  const adres = `https://whiteslope.studio/${miasto.slug}`;

  return {
    metadataBase: new URL('https://www.whiteslope.studio'),
    title: meta.title,
    description: opis,
    keywords: meta.keywords,
    openGraph: {
      title: meta.title,
      description: opis,
      url: adres,
      siteName: 'Whiteslope Studio',
      images: [OBRAZ_UDOSTEPNIANIA],
      locale: 'pl_PL',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: opis,
      creator: '@whiteslope',
      images: [OBRAZ_UDOSTEPNIANIA.url],
    },
    robots: {
      index: true,
      follow: true,
      nocache: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: { canonical: `/${miasto.slug}` },
  };
}

// Strona miasta to ta sama strona glowna (te same komponenty), z naglowkiem pod intencje miasta
// i akapitem, ktory odpowiada na te intencje. Bez dodatkowych sekcji.
// Bialystok dziala tak samo jak pozostale miasta (nie ma juz osobnej, starej strony CityPageClient).
export default async function StronaMiasta({ params }: Wlasciwosci) {
  const { miasto: slug } = await params;
  const miasto = znajdowanie_miasta(slug);
  if (!miasto) notFound();

  const { linia1, linia2, opis } = miasto.home;

  return (
    <StronaGlowna
      tekstHero={{ naglowekPierwszy: linia1, naglowekDrugi: linia2, opis }}
    />
  );
}
