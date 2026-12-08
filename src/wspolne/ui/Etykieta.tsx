// Etykieta (odznaka) nad naglowkiem: sama cienka ramka w ksztalcie pigulki, bez wypelnienia. Tlo za odznaka jest tylko lekko
// rozmyte (backdrop-blur), bez przyciemniania i wybielania. Kolor ramki i napisu ustala sekcja: na jasnej sekcji czarny,
// a "ciemna" (czarna albo granatowa sekcja) daje bialy. Maly kropek zawsze niebieski.
export function Etykieta({ children, ciemna = false, className = '' }: { children: React.ReactNode; ciemna?: boolean; className?: string }) {
  return (
    <p
      className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-[12px] font-medium uppercase leading-none tracking-[0.04em] backdrop-blur-[6px] ${ciemna ? 'border-marka-biel/70 text-marka-biel' : 'border-marka-czern/70 text-marka-czern'} ${className}`}
    >
      <span aria-hidden="true" className="h-[7px] w-[7px] shrink-0 rounded-full bg-marka-niebieski" />
      {children}
    </p>
  );
}
