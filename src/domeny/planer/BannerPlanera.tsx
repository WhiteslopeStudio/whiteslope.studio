import { useTresciPlanera } from "./tresci";

// Baner planera w lewym menu: ciemny panel z poświatą od dołu (jak panel zachęty w stopce), napis jako zwykły tekst, więc jest ostry.
export function BannerPlanera({ className = "" }: { className?: string }) {
  const t = useTresciPlanera();
  return (
    <div
      className={`relative isolate overflow-hidden rounded-karta border border-white/10 bg-black px-4 pb-6 pt-5 text-white ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 120%, #3d6bff 0%, rgba(53,97,255,0.6) 30%, rgba(53,97,255,0) 72%)",
        }}
      />
      <p className="text-[12px] font-medium text-white/60">{t.hero.nadtytul}</p>
      <p className="hero-mobile-h1 mt-1 text-[24px] leading-[1.1] tracking-tight">
        {t.wstep.planer}
      </p>
    </div>
  );
}
