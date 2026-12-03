// "Okienko": panel w innym kolorze niz tlo sekcji (np. bialy na czarnym albo jasnoszarym).
// Ulubiony styl wlasciciela, opisany w docs/ZASADY_UI.md. Rozmiar i uklad nadaje sie przez className.
const KOLORY = {
  biale: 'bg-marka-biel text-marka-czern',
  czarne: 'bg-zinc-950 text-marka-biel',
  chaber: 'bg-marka-chaber text-marka-biel',
} as const;

export function Okienko({ kolor = 'biale', className = '', children, ...reszta }: {
  kolor?: keyof typeof KOLORY;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`overflow-hidden rounded-karta ${KOLORY[kolor]} ${className}`} {...reszta}>
      {children}
    </div>
  );
}
