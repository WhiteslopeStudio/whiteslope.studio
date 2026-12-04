import Image from 'next/image';
import type { LogoKlienta } from '@/wspolne/dane/logaKlientow';

// Logo klienta na ciemnej karcie (realizacje i cennik): bez tla, z samym cieniem.
export function LogoNaKarcie({ logo }: { logo: LogoKlienta }) {
  return (
    <Image
      src={logo.adres}
      alt={`Logo ${logo.nazwa}`}
      width={logo.szerokosc}
      height={logo.wysokosc}
      sizes="140px"
      className="h-auto max-h-11 w-auto max-w-[96px] md:max-h-14 md:max-w-[120px] shrink-0 [filter:drop-shadow(0_2px_4px_rgba(0,0,0,0.65))_drop-shadow(0_6px_18px_rgba(0,0,0,0.55))]"
    />
  );
}
