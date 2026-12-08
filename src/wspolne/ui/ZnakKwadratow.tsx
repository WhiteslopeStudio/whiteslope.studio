// Maly "pikselowy" znak z trzech kwadratow w kolorach marki (narozniki paneli, laczenie zdjec).
// Rodzic decyduje o miejscu (absolute, margines), a ten znak rysuje tylko same kwadraty.
const ROZMIARY = {
  maly: 'h-2.5 w-2.5',
  sredni: 'h-3.5 w-3.5',
  duzy: 'h-5 w-5',
} as const;

export function ZnakKwadratow({ rozmiar = 'sredni', className = '' }: { rozmiar?: keyof typeof ROZMIARY; className?: string }) {
  const bok = ROZMIARY[rozmiar];
  return (
    <span aria-hidden="true" className={`pointer-events-none inline-grid grid-cols-2 ${className}`}>
      <span className={`${bok} bg-marka-niebieski`} />
      <span className={`${bok} bg-marka-mgielka`} />
      <span className={`${bok} bg-marka-blekit`} />
      <span className={`${bok}`} />
    </span>
  );
}
