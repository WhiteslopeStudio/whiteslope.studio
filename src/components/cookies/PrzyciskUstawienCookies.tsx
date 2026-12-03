'use client';

import { otwieranie_ustawien_cookies } from '@/lib/zgodyCookies';
import { useTresciStopki } from '@/domeny/stopka/tresci';

export default function PrzyciskUstawienCookies({ className = '' }: { className?: string }) {
  const tresci = useTresciStopki();

  return (
    <button type="button" onClick={otwieranie_ustawien_cookies} className={`cursor-pointer ${className}`}>
      {tresci.cookies}
    </button>
  );
}
