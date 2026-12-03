import type { ReactNode } from 'react';

// Kroki w rzedzie: numer w czarnym kole, linia przerywana, duze zdanie i czarna pigulka z konkretem na dole.
const IKONY = {
  formularz: <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7" />,
  zegar: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  rozmowa: <path d="M3 7.5h12v9H3zM15 11l6-3.5v9L15 13" />,
  wycena: <path d="M3 6h18v12H3zM3.5 7l8.5 6.5L20.5 7" />,
} as const;

export type Krok = {
  tresc: ReactNode;
  znacznik: string;
  ikona: keyof typeof IKONY;
};

export function KrokiNumerowane({ kroki }: { kroki: Krok[] }) {
  return (
    <ol className="relative grid gap-y-12 md:grid-cols-4 md:gap-x-6">
      <span aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-5 hidden border-t border-dashed border-marka-czern/60 md:block" />
      {kroki.map((krok, numer) => (
        <li key={numer} className="relative flex flex-col items-center text-center">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-marka-czern text-[18px] font-medium text-marka-biel">{numer + 1}</span>
          <p className="mt-7 max-w-[340px] text-[clamp(19px,1.6vw,27px)] leading-[1.25] tracking-tight text-zinc-950 text-balance">{krok.tresc}</p>
          <span className="mt-auto pt-9">
            <span className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-marka-czern px-4 py-2 text-[13px] font-medium text-marka-biel">
              {krok.znacznik}
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0 fill-none stroke-current" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                {IKONY[krok.ikona]}
              </svg>
            </span>
          </span>
        </li>
      ))}
    </ol>
  );
}
