import type { Metadata } from 'next';
import { budowanie_udostepniania } from '@/wspolne/seo/metadane';
import { StronaCennika } from '@/domeny/cennik/StronaCennika';
import tresci from '@/domeny/cennik/tresci/pl.json';

export const metadata: Metadata = {
  title: tresci.seo.tytul,
  description: tresci.seo.opis,
  alternates: { canonical: '/pricing' },
  ...budowanie_udostepniania(tresci.seo.tytul, tresci.seo.opis, '/pricing'),
};

export default function CennikPage() {
  return <StronaCennika />;
}
