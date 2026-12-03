import { MozaikaKwadratow } from './MozaikaKwadratow';

// Sekcja w stylu zatwierdzonym przez wlasciciela: nadtytul i naglowek u gory z lewej,
// pod nimi biale i czarne panele (cennik, kalkulator, tekst pod wyszukiwarki).
// "blekit" to tlo pasa "Nasza oferta" ze strony glownej, razem z mozaika kwadratow.
const TLA = {
  szare: { sekcja: 'bg-zinc-100 py-16 md:py-24', nadtytul: 'text-zinc-600' },
  blekit: { sekcja: 'overflow-hidden bg-linear-to-b from-marka-blekit to-marka-mgielka py-16 md:pb-24 md:pt-32', nadtytul: 'text-zinc-800' },
} as const;

export function SekcjaJasna({
  id, nadtytul, tytul, tlo = 'szare', className = '', children,
}: {
  id?: string;
  nadtytul: string;
  tytul: string;
  tlo?: keyof typeof TLA;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`relative w-full scroll-mt-[90px] text-zinc-950 ${TLA[tlo].sekcja} ${className}`}>
      {tlo === 'blekit' && <MozaikaKwadratow />}
      <div className="relative mx-auto w-full max-w-[1640px] px-6 md:px-12">
        <p className={`mb-3 text-[15px] font-medium ${TLA[tlo].nadtytul}`}>{nadtytul}</p>
        <h2 className="hero-mobile-h1 mb-10 text-[clamp(28px,2.6vw,40px)] leading-[1.2] tracking-tight text-balance">{tytul}</h2>
        {children}
      </div>
    </section>
  );
}
