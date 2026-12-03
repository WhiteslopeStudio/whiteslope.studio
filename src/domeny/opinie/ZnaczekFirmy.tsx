import Image from 'next/image';
import { PARTNERZY } from '@/components/sections/PasekWspolpracy';

// Logo firmy w prawym gornym rogu zdjecia realizacji. Bez tla pod spodem: sam cien za logo.
// Pliki i wymiary pochodza z listy PARTNERZY.
export function ZnaczekFirmy({ firma }: { firma: string }) {
  const partner = PARTNERZY.find((pozycja) => pozycja.nazwa === firma);
  if (!partner) return null;

  return (
    <Image
      src={partner.adres}
      alt={`Logo ${partner.nazwa}`}
      width={partner.szerokosc}
      height={partner.wysokosc}
      sizes="170px"
      className="absolute right-4 top-4 z-10 h-auto max-h-14 w-auto max-w-[150px] [filter:drop-shadow(0_2px_4px_rgba(0,0,0,0.65))_drop-shadow(0_6px_18px_rgba(0,0,0,0.55))]"
    />
  );
}
