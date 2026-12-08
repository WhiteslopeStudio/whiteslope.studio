import { notFound } from 'next/navigation';
import { CennikDziedziny } from '@/domeny/cennik/CennikDziedziny';
import { DZIEDZINY } from '@/domeny/cennik/dane';
import { budowanie_pakietow_kalkulatora } from '@/domeny/cennik/kalkulator/dane';
import { getServicePackages } from '@/lib/data';
import pl from '@/domeny/cennik/tresci/pl.json';
import { budowanie_udostepniania } from '@/wspolne/seo/metadane';

type Parametry = { params: Promise<{ dziedzina: string }> };

const wyszukiwanie_dziedziny = (slug: string) => DZIEDZINY.find((pozycja) => pozycja.slug === slug);

export const dynamicParams = false;

export function generateStaticParams() {
  return DZIEDZINY.map((pozycja) => ({ dziedzina: pozycja.slug }));
}

export async function generateMetadata({ params }: Parametry) {
  const dziedzina = wyszukiwanie_dziedziny((await params).dziedzina);
  if (!dziedzina) return {};
  const napisy = pl.dziedziny[dziedzina.slug];
  const tytul = `Cennik: ${napisy.nazwa} Białystok | Agencja Whiteslope`;
  const opis = `${napisy.opis}. Cennik agencji marketingowej i digital z Białegostoku.`;
  const sciezka = `/pricing/kategoria/${dziedzina.slug}`;
  return {
    title: tytul,
    description: opis,
    alternates: { canonical: sciezka },
    ...budowanie_udostepniania(tytul, opis, sciezka),
  };
}

export default async function StronaCennikaDziedziny({ params }: Parametry) {
  const dziedzina = wyszukiwanie_dziedziny((await params).dziedzina);
  if (!dziedzina) notFound();
  const pakietyStron = dziedzina.slug === 'strony' ? budowanie_pakietow_kalkulatora(getServicePackages('website')) : [];
  return <CennikDziedziny slug={dziedzina.slug} pakietyStron={pakietyStron} />;
}
