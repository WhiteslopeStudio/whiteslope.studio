import { IkonaInfo } from '@/components/ui/BadgeIcons';

// Dymek z ikona info, ktory wysuwa sie po najechaniu lub fokusie. Rodzic musi miec klase "group"
// i byc pozycjonowany (relative albo absolute). Uzywaja go odznaki w hero i kroki procesu.
const STRZALKA = 'absolute h-2 w-2 rotate-45 border-white/15 bg-neutral-900';

const POLOZENIA = {
  pod: { dymek: 'left-0 top-full mt-3 origin-top-left translate-y-1.5', strzalka: '-top-1 left-8 border-l border-t' },
  nadSrodkiem: { dymek: 'bottom-full left-1/2 mb-3 origin-bottom -translate-x-1/2 translate-y-1.5', strzalka: '-bottom-1 left-1/2 -ml-1 border-b border-r' },
  nadOdLewej: { dymek: 'bottom-full left-6 mb-3 origin-bottom-left translate-y-1.5', strzalka: '-bottom-1 left-24 border-b border-r' },
  nadOdPrawej: { dymek: 'bottom-full right-6 mb-3 origin-bottom-right translate-y-1.5', strzalka: '-bottom-1 right-24 border-b border-r' },
} as const;

// "linia" to jedno zdanie w jednym wierszu, "akapit" zawija dluzszy opis.
const UKLADY = {
  linia: 'w-max items-center whitespace-nowrap text-[12.5px]',
  akapit: 'w-[300px] items-start text-left text-[14px]',
} as const;

export type PolozenieDymka = keyof typeof POLOZENIA;

export function Dymek({
  id, polozenie = 'pod', uklad = 'linia', children,
}: {
  id?: string;
  polozenie?: PolozenieDymka;
  uklad?: keyof typeof UKLADY;
  children: React.ReactNode;
}) {
  return (
    <span
      id={id}
      role="tooltip"
      className={`pointer-events-none absolute z-30 flex scale-95 gap-2.5 rounded-2xl border border-white/15 bg-neutral-900/90 px-3.5 py-2.5 font-normal leading-snug tracking-normal text-white/90 opacity-0 shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:scale-100 group-focus-within:opacity-100 ${POLOZENIA[polozenie].dymek} ${UKLADY[uklad]}`}
    >
      <span aria-hidden="true" className={`${STRZALKA} ${POLOZENIA[polozenie].strzalka}`} />
      <span className="flex shrink-0">
        <IkonaInfo />
      </span>
      <span>{children}</span>
    </span>
  );
}
