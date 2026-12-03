'use client';

import { ShieldCheck } from 'lucide-react';
import { useTresciStron } from './tresci';

export function ZnakBezpieczenstwa({ className = '' }: { className?: string }) {
  const tresci = useTresciStron();
  return (
    <p className={`flex w-fit items-center gap-2 rounded-full bg-marka-biel px-4 py-2 text-[14px] font-semibold text-marka-czern shadow-sm ${className}`}>
      <ShieldCheck aria-hidden="true" className="h-5 w-5 shrink-0 text-marka-niebieski" />
      {tresci.bezpieczenstwo}
    </p>
  );
}
