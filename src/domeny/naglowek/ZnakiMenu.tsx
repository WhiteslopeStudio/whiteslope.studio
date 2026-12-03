// Autorskie znaki menu (bez gotowych zestawow ikon).

// Maly trojkat, ten sam motyw co pod etykietami na osi wspolpracy.
export function ZnakGrota({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 10 6" className={`h-1.5 w-2.5 fill-current ${className}`}>
      <path d="M0 0h10L5 6z" />
    </svg>
  );
}

export function ZnakLupy({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className={`h-[18px] w-[18px] ${className}`}>
      <circle cx="8.5" cy="8.5" r="5.5" />
      <path d="M12.5 12.5 18 18" strokeWidth="2.6" />
    </svg>
  );
}
