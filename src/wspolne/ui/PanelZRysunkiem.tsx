import { RysunekTla } from './RysunekTla';
import { ZnakKwadratow } from './ZnakKwadratow';

// Plaski panel o zaokraglonych rogach z rysunkiem liniowym w tle. Tresc ("children") lezy nad rysunkiem.
// "jasny": jasnoniebieski panel na bialym tle; "ciemny": czarny panel z bialymi liniami.
// "znak": pikselowy znak z kwadratow w prawym gornym rogu. "nakladka": element ulozony wzgledem calego panelu
// (np. plakietka w rogu), lezy nad rysunkiem i nad trescia.
const STYLE = {
  jasny: { panel: 'bg-marka-mgielka-jasna text-marka-czern', rysunek: 'text-marka-chaber/30', motyw: 'mgielka' },
  ciemny: { panel: 'bg-marka-grafit text-marka-biel', rysunek: 'text-marka-biel/15', motyw: 'czern' },
} as const;

export function PanelZRysunkiem({
  children, wyglad = 'jasny', rodzaj = 'przegladarki', znak = false, nakladka, className = '',
}: {
  children: React.ReactNode;
  nakladka?: React.ReactNode;
  wyglad?: keyof typeof STYLE;
  rodzaj?: 'przegladarki' | 'plan';
  znak?: boolean;
  className?: string;
}) {
  const styl = STYLE[wyglad];
  return (
    <div className={`relative overflow-hidden rounded-karta ${styl.panel} ${className}`}>
      <RysunekTla rodzaj={rodzaj} motyw={styl.motyw} className={styl.rysunek} />
      {znak && <ZnakKwadratow rozmiar="sredni" className="absolute right-0 top-0" />}
      <div className="relative">{children}</div>
      {nakladka}
    </div>
  );
}
