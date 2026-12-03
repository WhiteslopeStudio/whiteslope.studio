import { Fragment } from 'react';

// Tekst pojawia sie slowo po slowie, jak napisy w podsumowaniu roku.
export function TekstPoSlowach({ tekst, start }: { tekst: string; start: boolean }) {
  return (
    <>
      {tekst.split(' ').map((slowo, indeks) => (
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
          {slowo}
        </span>
        </Fragment>
      ))}
    </>
  );
}
