// Male znaki interfejsu rysowane wlasnymi sciezkami SVG (zamiast ikon z biblioteki).
// Kolor bierze sie z currentColor, a rozmiar z klas wywolujacego.
type Wlasciwosci = { className?: string };

// "grubosc": grubosc kreski ptaszka (domyslnie 2.2, wyrazny przy malym rozmiarze; w tabeli jeszcze grubszy).
export function ZnakPtaszka({ className = '', grubosc = 2.2 }: Wlasciwosci & { grubosc?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className={className}>
      <path d="M2.5 8.6 6.2 12 13.5 4.2" stroke="currentColor" strokeWidth={grubosc} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ZnakZegara({ className = '' }: Wlasciwosci) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className={className}>
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 4.6V8l2.3 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ZnakPlusa({ className = '' }: Wlasciwosci) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className={className}>
      <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ZnakMinusa({ className = '' }: Wlasciwosci) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className={className}>
      <path d="M3 8h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ZnakOdtwarzania({ className = '' }: Wlasciwosci) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
      <path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l11-6.8a.8.8 0 0 0 0-1.4l-11-6.8A.8.8 0 0 0 8 5.2Z" fill="currentColor" />
    </svg>
  );
}

export function ZnakKrzyzyka({ className = '' }: Wlasciwosci) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className={className}>
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ZnakStrzalki({ className = '' }: Wlasciwosci) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className={className}>
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Podwojna strzalka w dol (dwa szewrony jeden pod drugim), np. przy przycisku "Rozwin".
export function ZnakPodwojnejStrzalki({ className = '' }: Wlasciwosci) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className={className}>
      <path d="M3 3.5 8 8.5 13 3.5M3 8 8 13 13 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Gruba, ostra strzalka (proste konce i ostre rogi) w prawo do gory - przejscie do innego miejsca na stronie.
export function ZnakStrzalkiWPrawoGore({ className = '' }: Wlasciwosci) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className={className}>
      <path d="M3.5 12.5 12 4M4.5 4H12v7.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="butt" strokeLinejoin="miter" strokeMiterlimit="10" />
    </svg>
  );
}
