// Duzy, sam obrys sygnetu z przesuwajacym sie niebieskim blyskiem. Ozdoba czarnych sekcji.
// Polozenie nadaje sie przez className; rodzic musi miec "relative overflow-hidden".
export function ObrysSygnetu({ className = '' }: { className?: string }) {
  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute hidden h-[556px] w-[980px] lg:block ${className}`}
        style={{
          maskImage: 'url(/_resources/logos/sygnetObrys.svg)',
          WebkitMaskImage: 'url(/_resources/logos/sygnetObrys.svg)',
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
          maskPosition: 'center',
          WebkitMaskPosition: 'center',
          maskSize: 'contain',
          WebkitMaskSize: 'contain',
          backgroundImage:
            'linear-gradient(110deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.22) 38%, rgba(110,150,255,1) 50%, rgba(255,255,255,0.22) 62%, rgba(255,255,255,0.22) 100%)',
          backgroundSize: '260% 100%',
          animation: 'sygnet-blysk 5s linear infinite',
        }}
      />
      <style>{`
        @keyframes sygnet-blysk {
          0% { background-position: 100% 0; }
          100% { background-position: 0% 0; }
        }
      `}</style>
    </>
  );
}
