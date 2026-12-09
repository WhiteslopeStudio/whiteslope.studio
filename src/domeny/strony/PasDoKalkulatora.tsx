import { budowanie_adresu_dziedziny } from '@/domeny/cennik/dane';
import { KALKULATOR_WIDOCZNY } from '@/domeny/cennik/kalkulator/dane';
import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';
import { ZnakStrzalkiWPrawoGore } from '@/wspolne/ui/ZnakiInterfejsu';
import { useTresciUslugiStron } from './tresciUslugiStron';

// Pas pod kartami pakietow (nad pasem kodu rabatowego): zacheta do kalkulatora, a w trzeciej kolumnie (na srodku, pod trzecia karta, bez linii oddzielajacej) przycisk z napisem i ostra strzalka w prawo do gory.
// Kalkulator jest w cenniku stron (sekcja #kalkulator), wiec przycisk prowadzi tam. Pas jest elementem listy pakietow i zajmuje jej trzy lewe kolumny,
// a czwarta (cechy wspolne) biegnie obok na cala wysokosc. Pokazuje sie tylko tam, gdzie widac kalkulator (jak w cenniku: na komputerach i gdy stawki sa zatwierdzone).
export function PasDoKalkulatora() {
  const t = useTresciUslugiStron();
  const { kalkulatorPas } = t.pakiety;
  if (!KALKULATOR_WIDOCZNY) return null;

  return (
    <li className="hidden border-t border-marka-czern/15 bg-zinc-100 md:grid lg:col-span-3 lg:grid-cols-3">
      <div className="flex flex-col justify-center p-7 lg:col-span-2">
        <p className="hero-mobile-h1 text-[clamp(20px,1.7vw,24px)] leading-[1.2] tracking-tight text-balance">{kalkulatorPas.tytul}</p>
        <p className="mt-2 text-[15px] text-marka-czern/70">{kalkulatorPas.opis}</p>
      </div>
      <div className="flex items-center justify-center p-7">
      <LinkJezykowy
        href={`${budowanie_adresu_dziedziny('strony')}#kalkulator`}
        className="group inline-flex h-14 items-center gap-3 rounded-karta border border-marka-czern/40 bg-marka-biel pl-6 pr-5 text-[15px] font-medium text-marka-czern transition-all duration-300 hover:bg-zinc-200 active:scale-95"
      >
        {kalkulatorPas.etykieta}
        <ZnakStrzalkiWPrawoGore className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </LinkJezykowy>
      </div>
    </li>
  );
}
