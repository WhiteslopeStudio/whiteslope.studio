import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';

// Panel z haslem zachecajacym na gorze stopki: czarna karta, a od dolu mocna niebieska poswiata.
// Poswiata sklada sie z dwoch warstw: szerokiego, rozmytego owalu (miekkie swiatlo) i wyrazniejszej
// smugi przy samej krawedzi, wiec jest znacznie mocniejsza niz delikatny gradient.
export function PanelZachetyStopki({ className = '' }: { className?: string }) {
  return (
    <section className={`relative isolate overflow-hidden rounded-panel border border-white/10 bg-black px-6 pb-16 pt-12 text-center ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(120% 75% at 50% 112%, #3d6bff 0%, rgba(53,97,255,0.75) 28%, rgba(53,97,255,0.28) 52%, rgba(53,97,255,0) 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-24"
        style={{ background: 'linear-gradient(to top, rgba(120,150,255,0.55), rgba(120,150,255,0))' }}
      />
      <h2 className="hero-mobile-h1 mx-auto max-w-[300px] text-balance text-[30px] leading-[1.15] tracking-tight text-white md:max-w-[640px] md:text-[40px]">
        Zacznij od bezpłatnej wizualizacji
      </h2>
      <p className="mx-auto mt-4 max-w-[300px] text-balance text-[14px] leading-relaxed text-white/70 md:max-w-[520px] md:text-[16px]">
        Wycenę dostajesz w 48 godzin, a za stronę płacisz dopiero, gdy jest gotowa.
      </p>
      <LinkJezykowy
        href="/contact"
        className="mt-7 inline-flex h-11 items-center justify-center rounded-full bg-white px-7 text-[14px] font-medium text-black shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-transform active:scale-95"
      >
        Umów rozmowę
      </LinkJezykowy>
    </section>
  );
}
