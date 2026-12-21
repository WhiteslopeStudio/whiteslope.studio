// Własna strzałka w dół (obracana po rozwinięciu opisu)
export function StrzalkaRozwijania({ rozwinieta = false, className = 'h-5 w-5' }: { rozwinieta?: boolean; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className={`${className} transition-transform duration-300 ${rozwinieta ? 'rotate-180' : ''}`}
    >
      <path d="M4.5 7.5 10 13l5.5-5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
