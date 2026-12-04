import { StronaKontaktu } from '@/domeny/kontakt/StronaKontaktu';
import { budowanie_metadanych } from '@/wspolne/seo/metadane';

export const metadata = budowanie_metadanych('kontaktEn');

export default function EnglishContactPage() {
  return (
    <div lang="en">
      <StronaKontaktu />
    </div>
  );
}
