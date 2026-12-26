// Trzy własne znaki do kroków "Jak z tego korzystać": filtr, karta okazji, kalendarz.
export function ZnakKrokuPlanera({
  numer,
  className = "",
}: {
  numer: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {numer === 0 && <path d="M6 10h36L28 26v12l-8 4V26z" />}
      {numer === 1 && (
        <>
          <rect x="8" y="6" width="32" height="36" rx="3" />
          <path d="M15 16h18M15 24h18M15 32h10" />
        </>
      )}
      {numer === 2 && (
        <>
          <rect x="6" y="9" width="36" height="33" rx="4" />
          <path d="M6 19h36M15 5v8M33 5v8M17 28l5 5 9-10" />
        </>
      )}
    </svg>
  );
}
