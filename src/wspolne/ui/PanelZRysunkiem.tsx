import { RysunekTla } from './RysunekTla';
import { ZnakKwadratow } from './ZnakKwadratow';

// Plaski panel o zaokraglonych rogach z rysunkiem liniowym w tle. Tresc ("children") lezy nad rysunkiem.
// "jasny": jasnoniebieski panel na bialym tle; "ciemny": czarny panel z bialymi liniami.
// "znak": pikselowy znak z kwadratow w prawym gornym rogu. "nakladka": element ulozony wzgledem calego panelu
// (np. plakietka w rogu), lezy nad rysunkiem i nad trescia.
// "cienKrawedzi": miekki cien wewnetrzny wzdluz krawedzi panelu, lezy nad rysunkiem i pod trescia.
// "przepuszczaTresc": tresc moze wychodzic poza panel (np. karuzela do krawedzi ekranu); wtedy przycina sie tylko rysunek, a nie caly panel.
const STYLE = {
  jasny: { panel: 'bg-marka-mgielka-jasna text-marka-czern', rysunek: 'text-marka-chaber/30', motyw: 'mgielka' },
  ciemny: { panel: 'bg-marka-grafit text-marka-biel', rysunek: 'text-marka-biel/15', motyw: 'czern' },
} as const;

export function PanelZRysunkiem({
  children, wyglad = 'jasny', rodzaj = 'przegladarki', znak = false, przepuszczaTresc = false, cienKrawedzi = false, nakladka, className = '',
}: {
  children: React.ReactNode;
  nakladka?: React.ReactNode;
  wyglad?: keyof typeof STYLE;
  rodzaj?: 'przegladarki' | 'plan';
  znak?: boolean;
  przepuszczaTresc?: boolean;
  cienKrawedzi?: boolean;
  className?: string;
}) {
  const styl = STYLE[wyglad];
  const rysunek = (
    <>
      <RysunekTla rodzaj={rodzaj} motyw={styl.motyw} className={styl.rysunek} />
      {cienKrawedzi && <div className="pointer-events-none absolute inset-0 rounded-karta shadow-[inset_0_0_40px_rgba(30,45,140,0.22)]" />}
      {znak && <ZnakKwadratow rozmiar="sredni" className="absolute right-0 top-0" />}
    </>
  );
  return (
    <div className={`relative rounded-karta ${przepuszczaTresc ? '' : 'overflow-hidden'} ${styl.panel} ${className}`}>
      {przepuszczaTresc ? <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-karta">{rysunek}</div> : rysunek}
      <div className="relative">{children}</div>
      {nakladka}
    </div>
  );
}
