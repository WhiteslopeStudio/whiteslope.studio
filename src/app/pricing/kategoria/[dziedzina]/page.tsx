import { notFound } from 'next/navigation';
import { CennikDziedziny } from '@/domeny/cennik/CennikDziedziny';
import { DZIEDZINY } from '@/domeny/cennik/dane';
import pl from '@/domeny/cennik/tresci/pl.json';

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
  return {
    title: `Cennik: ${napisy.nazwa} | Whiteslope Studio`,
    description: napisy.opis,
    alternates: { canonical: `/pricing/kategoria/${dziedzina.slug}` },
  };
}

export default async function StronaCennikaDziedziny({ params }: Parametry) {
  const dziedzina = wyszukiwanie_dziedziny((await params).dziedzina);
  if (!dziedzina) notFound();
  return <CennikDziedziny slug={dziedzina.slug} />;
}
