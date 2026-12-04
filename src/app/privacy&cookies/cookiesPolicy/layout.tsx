import type { Metadata } from 'next';
import { budowanie_udostepniania } from '@/wspolne/seo/metadane';

export const metadata: Metadata = {
  title: 'Polityka cookies | Whiteslope Studio',
  alternates: { canonical: '/privacy&cookies/cookiesPolicy' },
  ...budowanie_udostepniania('Polityka cookies | Whiteslope Studio', 'Whiteslope Studio, agencja marketingowa i digital z Białegostoku.', '/privacy&cookies/cookiesPolicy'),
};

export default function UkladCookies({ children }: { children: React.ReactNode }) {
  return children;
}
