// Sygnet Whiteslope z plynacymi kolorami dzialow (web, AI, marketing) i nazwa studia.
const MASKA = 'url(/_resources/logos/sygnetPelny.png) center / contain no-repeat';

export function ZnakMarki() {
  return (
    <div className="flex items-center gap-5">
      <span
        aria-hidden="true"
        className="block aspect-[737/415] w-[130px] bg-[length:200%_100%] motion-safe:animate-[przeplyw-marki_6s_linear_infinite] xl:w-[160px]"
        style={{
          backgroundImage: 'linear-gradient(90deg, var(--color-marka-niebieski), #a883ff, #ffd53d, var(--color-marka-niebieski))',
          mask: MASKA,
          WebkitMask: MASKA,
        }}
      />
      <span className="text-[24px] font-medium leading-tight tracking-tight xl:text-[28px]">
        Whiteslope
        <br />
        Studio
      </span>
    </div>
  );
}
