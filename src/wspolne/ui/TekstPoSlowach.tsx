// Tekst pojawia sie slowo po slowie, jak napisy w podsumowaniu roku.
export function TekstPoSlowach({ tekst, start }: { tekst: string; start: boolean }) {
  return (
    <>
      {tekst.split(' ').map((slowo, indeks, wszystkie) => (
        <span
          key={`${slowo}-${indeks}`}
          className="inline-block"
          style={{
            opacity: start ? 1 : 0,
            transform: start ? 'translateY(0)' : 'translateY(18px)',
            transition: `opacity 0.5s ease-out ${indeks * 55}ms, transform 0.5s ease-out ${indeks * 55}ms`,
            marginRight: indeks === wszystkie.length - 1 ? 0 : '0.28em',
          }}
        >
          {slowo}
        </span>
      ))}
    </>
  );
}
