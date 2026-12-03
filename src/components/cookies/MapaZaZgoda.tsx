'use client';

import { MapPin } from 'lucide-react';
import { useZgodyCookies, zapisywanie_zgod } from '@/lib/zgodyCookies';
import { useTresciStopki } from '@/domeny/stopka/tresci';

// Mapa Google trafia na stronę dopiero po zgodzie na mapy i treści zewnętrzne.
export default function MapaZaZgoda({ children }: { children: React.ReactNode }) {
  const zgody = useZgodyCookies();
  const tresci = useTresciStopki();

  if (zgody?.maps) return <>{children}</>;

  return (
    <button
      type="button"
      onClick={() => zapisywanie_zgod({ analytics: zgody?.analytics ?? false, maps: true })}
      className="w-full h-full flex flex-col items-center justify-center gap-2 px-4 text-center text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
    >
      <MapPin className="w-5 h-5" aria-hidden />
      <span className="text-[12px] font-medium">{tresci.mapaZgoda}</span>
    </button>
  );
}
