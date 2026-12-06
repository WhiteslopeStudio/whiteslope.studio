import { notFound } from 'next/navigation';
import { budowanie_metadanych_przypadku } from '@/domeny/realizacje/metadanePrzypadku';
import { PRZYPADKI, szukanie_przypadku, type SlugPrzypadku } from '@/domeny/realizacje/przypadki';
import { StronaPrzypadku } from '@/domeny/realizacje/StronaPrzypadku';

export const dynamicParams = false;

export function generateStaticParams() {
  return PRZYPADKI.map((przypadek) => ({ slug: przypadek.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return szukanie_przypadku(slug) ? budowanie_metadanych_przypadku(slug as SlugPrzypadku, 'en') : {};
}

export default async function EnglishCaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const przypadek = szukanie_przypadku((await params).slug);
  if (!przypadek) notFound();
  return (
    <div lang="en">
      <StronaPrzypadku przypadek={przypadek} />
    </div>
  );
}
