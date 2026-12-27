import { blogJsonLd } from '@/lib/schema';
import BlogSeoSection from '@/app/blog/components/BlogSeoSection';
import { HeroAktualnosci } from '@/domeny/aktualnosci/HeroAktualnosci';
import { SekcjaAktualnosci } from '@/domeny/aktualnosci/SekcjaAktualnosci';
import TrustOverlay from '@/components/ui/TrustOverlay';
import { budowanie_metadanych } from '@/wspolne/seo/metadane';

export const metadata = budowanie_metadanych('aktualnosci');

export default function StronaBloga() {
  return (
    // Tło jak w sekcji Aktualności (zinc-100); odstęp od menu daje hero
    <div className="min-h-screen bg-zinc-100 pb-[80px]">
      {/* Schema org do SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />

      <HeroAktualnosci strona="blog" />
      <SekcjaAktualnosci strona="blog" />

      {/* Długi tekst SEO pod pozycjonowanie na dole strony */}
      <BlogSeoSection />

      <TrustOverlay />
    </div>
  );
}
