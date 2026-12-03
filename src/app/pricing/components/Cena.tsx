'use client';

import { useTresciCennika } from '@/domeny/cennik/tresci';

export default function Cena({ kwota }: { kwota: string }) {
  const { cena } = useTresciCennika();
  if (kwota === 'indywidualna') {
    return <span className="whitespace-nowrap text-[16px] font-semibold text-white">{cena.indywidualna}</span>;
  }
  return (
    <span className="flex items-baseline gap-1.5 whitespace-nowrap text-white">
      <span className="text-[13px] text-white/60">{cena.od}</span>
      <span className="text-[30px] font-semibold leading-none tracking-tight">{kwota}</span>
      <span className="text-[13px] text-white/60">{cena.waluta}</span>
    </span>
  );
}
