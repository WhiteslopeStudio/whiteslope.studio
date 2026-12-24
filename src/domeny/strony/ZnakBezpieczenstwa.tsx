'use client';

import { ShieldCheck } from 'lucide-react';
import { useTresciStron } from './tresci';

export function ZnakBezpieczenstwa({ className = '' }: { className?: string }) {
  const tresci = useTresciStron();
  return (
    <p className={`flex w-fit max-w-full items-center gap-1.5 whitespace-nowrap rounded-full border border-marka-niebieski/30 px-3 py-1 text-[clamp(10.5px,3.2vw,12.5px)] font-medium text-zinc-700 md:gap-2 md:border-0 md:bg-marka-biel md:px-4 md:py-2 md:text-[14px] md:font-semibold md:text-marka-czern md:shadow-sm ${className}`}>
      <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-marka-niebieski md:h-5 md:w-5" />
      {tresci.bezpieczenstwo}
    </p>
  );
}
