import { HeroAktualnosci } from '@/domeny/aktualnosci/HeroAktualnosci';
import { SekcjaAktualnosci } from '@/domeny/aktualnosci/SekcjaAktualnosci';
import TrustOverlay from '@/components/ui/TrustOverlay';
import { budowanie_metadanych } from '@/wspolne/seo/metadane';

export const metadata = budowanie_metadanych('youtube');

export default function StronaYoutube() {
  return (
    <div className="min-h-screen bg-zinc-100 pb-[80px]">
      <HeroAktualnosci strona="youtube" />
      <SekcjaAktualnosci strona="youtube" />
      <TrustOverlay />
    </div>
  );
}
