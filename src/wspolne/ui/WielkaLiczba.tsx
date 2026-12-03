// Karta z jedna duza liczba i krotkim wyjasnieniem. Styl tekstow: docs/ZASADY_COPY.md.
const TLA = {
  niebieski: 'bg-marka-niebieski text-marka-biel',
  czarny: 'bg-marka-grafit text-marka-biel',
  bialy: 'bg-marka-biel text-marka-czern',
} as const;

export function WielkaLiczba({
  liczba, opis, nadtytul, kolor = 'niebieski',
}: {
  liczba: string;
  opis: string;
  nadtytul?: string;
  kolor?: keyof typeof TLA;
}) {
  return (
    <div className={`flex min-h-[260px] flex-col justify-between gap-6 rounded-karta p-6 md:p-8 ${TLA[kolor]}`}>
      <p className="text-[15px] font-medium opacity-70">{nadtytul}</p>
      <div>
        <p className="text-[clamp(56px,8vw,112px)] font-black leading-none tracking-tighter">{liczba}</p>
        <p className="mt-3 text-[18px] font-semibold leading-snug">{opis}</p>
      </div>
    </div>
  );
}
