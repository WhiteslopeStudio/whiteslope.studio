// Sekcja z nadtytulem, naglowkiem i kartami: uklad z sekcji o social mediach.
// "mgielka" to niebieski gradient z sekcji o stronach internetowych (od gory do bieli).
const TLA = {
  czarne: 'bg-black',
  biale: 'bg-white',
  popiel: 'bg-marka-popiel',
  mgielka: 'bg-linear-to-b from-marka-mgielka to-marka-biel',
} as const;

// Odstepy dobiera sie parami, zeby miedzy sasiednimi sekcjami nie robila sie pusta przestrzen.
const ODSTEPY = {
  zwykly: 'py-14 md:py-24',
  // pod sekcja w tym samym kolorze: mniejszy odstep od gory
  zaTymSamymTlem: 'pb-16 pt-6 md:pb-28 md:pt-12',
  krotkiDol: 'py-14 md:pb-12 md:pt-24',
  doLinii: 'pt-14 md:pt-24',
  podLinia: 'py-14 md:pb-24 md:pt-12',
} as const;

export function SekcjaRozdzialow({
  id, nadtytul, tytul, opis, tlo = 'biale', odstep = 'zwykly', przycinana = false, children, podRamka,
}: {
  id?: string;
  nadtytul?: string;
  tytul: string;
  // krotki akapit pod naglowkiem
  opis?: string;
  tlo?: keyof typeof TLA;
  odstep?: keyof typeof ODSTEPY;
  // Przycina ozdoby wystajace poza sekcje (np. TloSzaregoDolu)
  przycinana?: boolean;
  children: React.ReactNode;
  // tresc na cala szerokosc ekranu, pod ramka 1640px
  podRamka?: React.ReactNode;
}) {
  return (
    <section id={id} className={`relative w-full ${przycinana ? 'overflow-clip' : ''} ${TLA[tlo]} ${ODSTEPY[odstep]}`}>
      <div className="mx-auto w-full max-w-[1640px] px-6 md:px-12">
        <div className="mb-8 md:mb-12">
          {nadtytul && <p className={`relative mb-3 text-[15px] font-medium md:text-[21px] ${tlo === 'czarne' ? 'text-zinc-400' : 'text-zinc-700'}`}>{nadtytul}</p>}
          <h2 className={`hero-mobile-h1 relative max-w-[900px] text-[clamp(23px,6.1vw,28px)] leading-[1.25] tracking-tight text-balance md:text-[clamp(28px,2.6vw,40px)] ${tlo === 'czarne' ? 'text-white' : 'text-zinc-950'}`}>
            {tytul}
          </h2>
          {opis && <p className={`relative mt-4 max-w-[720px] text-[16px] leading-relaxed md:text-[17px] ${tlo === 'czarne' ? 'text-zinc-300' : 'text-zinc-700'}`}>{opis}</p>}
        </div>
        {children}
      </div>
      {podRamka}
    </section>
  );
}
