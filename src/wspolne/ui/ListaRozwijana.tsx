import type { ReactNode } from 'react';

// Pionowa lista rozwijana na telefon (opinie, realizacje): wiersz z tytulem i strzalka, po dotknieciu rozwija sie tresc.
// Oparta na <details>, wiec dziala bez JavaScriptu; pierwszy wiersz jest domyslnie otwarty ("otwartyPierwszy").
export type PozycjaRozwijana = { id: string | number; tytul: string; podtytul?: string; miniatura?: ReactNode; tresc: ReactNode };

export function ListaRozwijana({ pozycje, otwartyPierwszy = true }: { pozycje: PozycjaRozwijana[]; otwartyPierwszy?: boolean }) {
  return (
    <ul className="border-t border-marka-czern/10">
      {pozycje.map((pozycja, numer) => (
        <li key={pozycja.id} className="border-b border-marka-czern/10">
          <details className="group" open={otwartyPierwszy && numer === 0}>
            <summary className="flex cursor-pointer list-none items-center gap-3.5 py-4 [&::-webkit-details-marker]:hidden">
              {pozycja.miniatura}
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="hero-mobile-h1 truncate text-[18px] leading-tight tracking-tight text-marka-czern">{pozycja.tytul}</span>
                {pozycja.podtytul && <span className="truncate text-[14px] text-marka-czern/60">{pozycja.podtytul}</span>}
              </span>
              <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-4 w-4 shrink-0 text-marka-czern/60 transition-transform duration-300 group-open:rotate-90">
                <path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <div className="pb-6">{pozycja.tresc}</div>
          </details>
        </li>
      ))}
    </ul>
  );
}
