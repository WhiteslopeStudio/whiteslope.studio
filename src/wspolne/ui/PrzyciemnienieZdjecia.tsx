// Gradient ze stylu kart: mocniejszy od dolu pod napisami, lekki od gory.
// "lekkie" odslania zdjecie: ciemny zostaje tylko dol z napisami i waski pas pod logo.
export function PrzyciemnienieZdjecia({ lekkie = false }: { lekkie?: boolean }) {
  return (
    <>
      <span className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${lekkie ? 'from-black/90 via-black/20 via-45% to-transparent' : 'from-black/90 via-black/40 to-transparent'}`} />
      <span className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b to-transparent ${lekkie ? 'from-black/60' : 'from-black/45'}`} />
    </>
  );
}
