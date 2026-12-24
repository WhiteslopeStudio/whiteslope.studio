import { Fragment } from 'react';

// Tekst pojawia sie slowo po slowie, jak napisy w podsumowaniu roku.
// "wCudzyslowie": cudzyslow otwierajacy dolaczamy do pierwszego slowa, a zamykajacy do ostatniego,
// dzieki temu znaki pojawiaja sie razem ze slowami (a nie stoja na ekranie przez caly czas).
export function TekstPoSlowach({ tekst, start, wCudzyslowie = false }: { tekst: string; start: boolean; wCudzyslowie?: boolean }) {
  const slowa = tekst.split(' ');
  return (
    <>
      {slowa.map((slowo, indeks) => (
        <Fragment key={`${slowo}-${indeks}`}>
        {indeks > 0 && ' '}
        <span
          className="inline-block"
          style={{
            opacity: start ? 1 : 0,
            transform: start ? 'translateY(0)' : 'translateY(18px)',
            transition: `opacity 0.5s ease-out ${indeks * 55}ms, transform 0.5s ease-out ${indeks * 55}ms`,
          }}
        >
          {wCudzyslowie && indeks === 0 ? '\u201E' : ''}
          {slowo}
          {wCudzyslowie && indeks === slowa.length - 1 ? '\u201D' : ''}
        </span>
        </Fragment>
      ))}
    </>
  );
}
