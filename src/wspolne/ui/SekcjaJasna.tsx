// Sekcja w stylu zatwierdzonym przez wlasciciela: nadtytul i naglowek u gory z lewej,
// pod nimi biale i czarne panele (cennik, kalkulator, tekst pod wyszukiwarki).
export function SekcjaJasna({
  id, nadtytul, tytul, className = '', children, jakoH1 = false,
}: {
  id?: string;
  nadtytul?: React.ReactNode;
  tytul: React.ReactNode;
  className?: string;
  children: React.ReactNode;
  // true, gdy sekcja jest pierwsza na podstronie i jej nagłówek ma być jedynym H1
  jakoH1?: boolean;
}) {
  const Naglowek = jakoH1 ? 'h1' : 'h2';
  return (
    <section id={id} className={`relative w-full scroll-mt-[90px] bg-zinc-100 py-16 text-zinc-950 md:py-24 ${className}`}>
      <div className="relative mx-auto w-full max-w-[1640px] px-6 md:px-12">
        {nadtytul &&
          (typeof nadtytul === 'string' ? (
            <p className="mb-3 text-[15px] font-medium text-zinc-600">{nadtytul}</p>
          ) : (
            <div className="mb-3">{nadtytul}</div>
          ))}
        <Naglowek className="hero-mobile-h1 mb-10 text-[clamp(28px,2.6vw,40px)] leading-[1.2] tracking-tight text-balance">{tytul}</Naglowek>
        {children}
      </div>
    </section>
  );
}
