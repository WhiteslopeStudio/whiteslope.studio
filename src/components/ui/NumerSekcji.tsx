import React from 'react';

// Wielka, gruba cyfra w tle sekcji oferty (1, 2, 3). Wypełnienie to pionowy gradient od koloru
// u góry do pełnej przezroczystości na dole, więc cyfra wyłania się z tła i nie zasłania tekstu.
export default function NumerSekcji({
  numer,
  kolorGora,
  pozycja,
}: {
  numer: number;
  kolorGora: string;
  pozycja: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute select-none font-black leading-[0.8] tracking-tighter ${pozycja}`}
      style={{
        fontSize: 'clamp(380px, 38vw, 600px)',
        backgroundImage: `linear-gradient(180deg, ${kolorGora} 0%, transparent 85%)`,
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
        WebkitTextFillColor: 'transparent',
      }}
    >
      {numer}
    </span>
  );
}
