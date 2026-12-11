// Naglowek hero: slowo "Google" pisane kolorami liter Google, zeby od razu bylo widac, o czym jest strona.
const KOLORY_LITER = ['#4285F4', '#EA4335', '#FBBC05', '#4285F4', '#34A853', '#EA4335'] as const;
const SLOWO = 'Google';

export function TytulHero({ tytul }: { tytul: string }) {
  const czesci = tytul.split(SLOWO);
  return (
    <>
      {czesci.map((czesc, numer) => (
        <span key={numer}>
          {czesc}
          {numer < czesci.length - 1 && (
            <span>
              {SLOWO.split('').map((litera, i) => (
                <span key={i} style={{ color: KOLORY_LITER[i] }}>{litera}</span>
              ))}
            </span>
          )}
        </span>
      ))}
    </>
  );
}
