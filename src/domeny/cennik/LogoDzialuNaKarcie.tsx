import Image from 'next/image';
import type { LogoDzialu } from '@/wspolne/dane/logaDzialow';

// Logo dzialu w lewym gornym rogu karty cennika. Szerokie, wiec skaluje sie razem z karta.
export function LogoDzialuNaKarcie({ logo }: { logo: LogoDzialu }) {
  return (
    <Image
      src={logo.adres}
      alt={logo.nazwa}
      width={logo.szerokosc}
      height={logo.wysokosc}
      sizes="180px"
      className="h-auto w-[46%] max-w-[180px] [filter:drop-shadow(0_2px_8px_rgba(0,0,0,0.6))]"
    />
  );
}
