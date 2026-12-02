'use client';

import { otwieranie_ustawien_cookies } from '@/lib/zgodyCookies';

export default function PrzyciskUstawienCookies({ className = '' }: { className?: string }) {
  return (
    <button type="button" onClick={otwieranie_ustawien_cookies} className={`cursor-pointer ${className}`}>
      Ustawienia cookies
    </button>
  );
}
