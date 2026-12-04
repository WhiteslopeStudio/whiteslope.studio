'use client';

import { useTresciZespolu } from './tresci';

// Duzy naglowek sekcji o zespole: od razu mowi, kim jestesmy. Ten sam na komputerze i telefonie.
export function NaglowekAgencji({ className = '' }: { className?: string }) {
  const { tytul, podtytul } = useTresciZespolu();

  return (
    <h2 className={`hero-mobile-h1 tracking-tight text-white ${className}`}>
      <span className="block text-[clamp(34px,5.4vw,84px)] leading-[1.05]">{tytul}</span>
      <span className="mt-2 block text-balance text-[clamp(21px,3.4vw,52px)] leading-[1.15] text-[#0070ff]">{podtytul}</span>
    </h2>
  );
}
