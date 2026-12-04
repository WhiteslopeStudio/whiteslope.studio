import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCityMetadata, isCityValid, PODLASKIE_CITIES, convertToSlug } from '@/lib/data';
import CityPageClient from '@/components/CityPageClient';
import { SekcjaBialystok } from '@/domeny/lokalnie/SekcjaBialystok';
import { OBRAZ_UDOSTEPNIANIA } from '@/wspolne/seo/metadane';

// Static generation dla wszystkich miast
export async function generateStaticParams() {
  return PODLASKIE_CITIES.map((miasto) => ({
    miasto: convertToSlug(miasto), // "Białystok" -> "bialystok", "Bielsk Podlaski" -> "bielsk-podlaski"
  }));
}

// Dynamic metadata dla każdego miasta
export async function generateMetadata({ 
  params 
}: { 
  params: { miasto: string } 
}): Promise<Metadata> {
  const citySlug = params.miasto;
  
  if (!isCityValid(citySlug)) {
    return {
      title: 'Miasto nie znalezione',
    };
  }

  const metadata = getCityMetadata(citySlug);
  
  return {
    metadataBase: new URL('https://www.whiteslope.studio'),
    title: metadata.title,
    description: metadata.description,
    keywords: metadata.keywords,
    
    openGraph: {
      title: metadata.title,
      description: metadata.description,
      url: `https://whiteslope.studio/${params.miasto}`,
      siteName: "Whiteslope Studio",
      images: [OBRAZ_UDOSTEPNIANIA],
      locale: "pl_PL",
      type: "website",
    },
    
    twitter: {
      card: "summary_large_image",
      title: metadata.title,
      description: metadata.description,
      creator: "@whiteslope",
      images: [OBRAZ_UDOSTEPNIANIA.url],
    },
    
    robots: {
      index: true,
      follow: true,
      nocache: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    
    alternates: {
      canonical: `/${params.miasto}`,
    },
  };
}

export default async function CityPage({ 
  params 
}: { 
  params: { miasto: string } 
}) {
  const citySlug = params.miasto;
  
  if (!isCityValid(citySlug)) {
    notFound();
  }

  const metadata = getCityMetadata(citySlug);

  return <CityPageClient cityName={metadata.cityName} poHero={citySlug.toLowerCase() === 'bialystok' ? <SekcjaBialystok /> : null} />;
}