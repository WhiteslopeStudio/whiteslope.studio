import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';

// Jedyny przycisk CTA na stronie: 3 kolory x 2 warianty = 6 kombinacji.
const STYLE = {
  niebieski: {
    pelny: 'border-marka-niebieski bg-marka-niebieski text-marka-biel shadow-karta-na-bieli hover:border-marka-niebieski-ciemny hover:bg-marka-niebieski-ciemny',
    obrys: 'border-marka-niebieski bg-marka-biel text-marka-niebieski shadow-karta-na-bieli hover:bg-marka-niebieski hover:text-marka-biel',
  },
  bialy: {
    pelny: 'border-marka-biel bg-marka-biel text-marka-czern hover:bg-marka-biel/85',
    obrys: 'border-marka-biel/50 text-marka-biel hover:bg-marka-biel hover:text-marka-czern',
  },
  czarny: {
    pelny: 'border-marka-czern bg-marka-czern text-marka-biel hover:bg-marka-grafit',
    obrys: 'border-marka-czern bg-marka-biel text-marka-czern shadow-karta-na-bieli hover:bg-marka-czern hover:text-marka-biel',
  },
} as const;

const ROZMIARY = {
  maly: 'px-4 py-1.5 text-[13px]',
  zwykly: 'px-5 py-2.5 text-[14px]',
} as const;

type Wlasciwosci = {
  children: React.ReactNode;
  kolor?: keyof typeof STYLE;
  wariant?: 'pelny' | 'obrys';
  rozmiar?: keyof typeof ROZMIARY;
  href?: string;
  nowaKarta?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  ikona?: React.ReactNode;
  strzalka?: boolean;
  className?: string;
  rola?: 'radio';
  zaznaczony?: boolean;
};

export function Przycisk({
  children, kolor = 'niebieski', wariant = 'pelny', rozmiar = 'zwykly', href, nowaKarta, onClick,
  type = 'button', disabled, ikona, strzalka, className = '', rola, zaznaczony,
}: Wlasciwosci) {
  const klasy = `group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border font-medium transition-all duration-300 active:scale-95 disabled:opacity-50 ${ROZMIARY[rozmiar]} ${STYLE[kolor][wariant]} ${className}`;
  const zawartosc = (
    <>
      {ikona}
      {children}
      {strzalka && (
        <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
        </svg>
      )}
    </>
  );

  if (href) {
    return (
      <LinkJezykowy
        href={href}
        prefetch={false}
        onClick={onClick}
        className={klasy}
        target={nowaKarta ? '_blank' : undefined}
        rel={nowaKarta ? 'noopener noreferrer' : undefined}
      >
        {zawartosc}
      </LinkJezykowy>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={klasy} role={rola} aria-checked={rola ? zaznaczony : undefined}>
      {zawartosc}
    </button>
  );
}
