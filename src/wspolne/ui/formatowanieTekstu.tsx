// Wyroznienie w napisach z plikow JSON: __tekst__ dostaje cienkie podkreslenie w kolorze tekstu.
// Bez pogrubien i kolorow, zeby akapity byly spokojne.
export function formatowanie_tekstu(tekst: string) {
  return tekst.split(/(__[^_]+__)/).map((czesc, numer) => {
    if (!czesc.startsWith('__')) return czesc;
    return <span key={numer} className="underline decoration-1 underline-offset-[4px]">{czesc.slice(2, -2)}</span>;
  });
}
