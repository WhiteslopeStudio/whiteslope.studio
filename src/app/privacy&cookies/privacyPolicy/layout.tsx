import type { Metadata } from 'next';
import { budowanie_udostepniania } from '@/wspolne/seo/metadane';

export const metadata: Metadata = {
  title: 'Polityka prywatności | Whiteslope Studio',
  alternates: { canonical: '/privacy&cookies/privacyPolicy' },
  ...budowanie_udostepniania('Polityka prywatności | Whiteslope Studio', 'Whiteslope Studio, agencja marketingowa i digital z Białegostoku.', '/privacy&cookies/privacyPolicy'),
};

export default function UkladPrywatnosci({ children }: { children: React.ReactNode }) {
  return children;
}
