// Etykieta (odznaka) nad naglowkiem: niska pigulka z jasnym wypelnieniem, bez ramki i bez kropki. Na jasnej sekcji ma jasnoniebieskie tlo
// i niebieski napis, a "ciemna" (czarna albo granatowa sekcja) daje delikatnie rozjasnione tlo i bialy napis. Jeden komponent obsluguje cala strone.
export function Etykieta({ children, ciemna = false, className = '' }: { children: React.ReactNode; ciemna?: boolean; className?: string }) {
  return (
    <p
      className={`inline-flex items-center rounded-full px-3 py-1.5 text-[11px] font-medium uppercase leading-none tracking-[0.06em] ${ciemna ? 'bg-marka-biel/15 text-marka-biel' : 'bg-marka-niebieski/10 text-marka-niebieski'} ${className}`}
    >
      {children}
    </p>
  );
}
