// Lekki rysunek w tle pola z napisem pod procesem: trzy polaczone punkty (zespol i klient) i przerywana linia drogi. Tylko cienkie linie w kolorze tekstu (currentColor), bez wypelnien, zeby nie przeszkadzal w czytaniu. Ruch: przerywana linia powoli plynie (ruch-przebieg).
export function RysunekRozmowy({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 320" preserveAspectRatio="xMaxYMax slice" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden className={className}>
      <path d="M-10 270 C70 270 90 200 160 200 S250 120 330 120 S390 70 420 60" strokeDasharray="4 8" className="ruch-przebieg" />
      <circle cx="160" cy="200" r="7" />
      <circle cx="160" cy="200" r="16" strokeDasharray="2 5" />
      <circle cx="330" cy="120" r="7" />
      <circle cx="330" cy="120" r="16" strokeDasharray="2 5" />
      <circle cx="60" cy="262" r="7" />
    </svg>
  );
}
