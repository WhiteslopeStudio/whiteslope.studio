import { permanentRedirect } from 'next/navigation';
import { ADRES_BLOGU } from '@/domeny/aktualnosci/adresBloga';

// Stary adres wpisu: trwałe przekierowanie na /blog-o-rozwoju-firmy-w-sieci/<slug>.
export default async function StaryWpisBloga({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  permanentRedirect(`${ADRES_BLOGU}/${slug}`);
}
