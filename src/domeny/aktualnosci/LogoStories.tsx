import Image from 'next/image';

// Logo W Stories: używane jako nadtytuł na /blog i nad rzędem postów na stronie głównej.
// Szerokość wynika z proporcji pliku (1000x300), więc obok logo nie ma pustego miejsca.
export function LogoStories({ alt }: { alt: string }) {
  return <Image src="/_resources/logos/WhiteslopeStories.webp" alt={alt} width={1000} height={300} sizes="147px" className="h-[44px] w-auto" />;
}
