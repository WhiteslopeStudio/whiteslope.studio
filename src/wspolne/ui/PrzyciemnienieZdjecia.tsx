// Gradient ze stylu kart: mocniejszy od dolu pod napisami, lekki od gory.
export function PrzyciemnienieZdjecia() {
  return (
    <>
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      <span className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/45 to-transparent" />
    </>
  );
}
