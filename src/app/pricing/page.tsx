import type { Metadata } from 'next';
import { StronaCennika } from '@/domeny/cennik/StronaCennika';
import tresci from '@/domeny/cennik/tresci/pl.json';

export const metadata: Metadata = { title: tresci.seo.tytul, description: tresci.seo.opis };

export default function CennikPage() {
  return <StronaCennika />;
}
