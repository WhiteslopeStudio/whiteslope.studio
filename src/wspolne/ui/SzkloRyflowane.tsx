// Tlo z ryflowanego szkla: niebieska poswiata na czerni, przykryta pionowymi ryflami, ktore ja rozmywaja i lamia (jak szyba ryflowana).
// Same gradienty CSS: bez obrazow, skryptow i filtrow, wiec nic nie obciaza strony. Kolory z marki (niebieski i chaber z marka.css).
// Uzycie: jako "rysunek" w Sekcja (sekcja jest wtedy relative i przycina to, co wystaje).
// "swiatlo": z ktorej strony swieci poswiata, druga strona ciemnieje do czerni.
// "dol": "szary" (jasnoszare tlo sekcji Sekcja tlo="szare") albo "krem" (tlo Sekcja tlo="kremowe") albo "biel" rozjasnia dol, zeby plynnie polaczyc sekcje z jasna sekcja ponizej; "brak" zostawia czern.
// "kolor": poswiata niebieska albo stonowana perlowa z prawej (odznaka). "zanikGory": false gdy szklo ma siegac od samej gory (odznaka). "jasne": wersja na bialym tle (odznaka w ciemnej sekcji). "ryfel": wlasna szerokosc ryfla, np. "6px" dla malej odznaki.
// Zanik do bieli ma stala wysokosc (--zanik) przy dolnej krawedzi, wiec nie wchodzi na tekst, nawet gdy sekcja jest wysoka (telefon).

const POSWIATY = {
  // niebieski: kilka owali roznej wielkosci (duze zrodlo z lewej, dwa mniejsze w srodku i z prawej) i dwa ciemne owale, ktore je
  // czesciowo zaslaniaja, zeby poswiata nie byla jednym gladkim gradientem od lewej do prawej.
  niebieski: [
    'radial-gradient(22% 38% at 46% 52%, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.45) 55%, transparent 100%)',
    'radial-gradient(14% 30% at 84% 34%, rgba(0, 0, 0, 0.7) 0%, transparent 100%)',
    'radial-gradient(30% 48% at 66% 82%, rgba(0, 112, 255, 0.55) 0%, rgba(53, 97, 255, 0.28) 55%, transparent 100%)',
    'radial-gradient(24% 40% at 30% 70%, rgba(110, 170, 255, 0.4) 0%, transparent 100%)',
    'radial-gradient(65% 70% at 4% 22%, rgba(110, 170, 255, 0.5) 0%, rgba(0, 112, 255, 0.72) 25%, rgba(0, 70, 210, 0.42) 55%, transparent 82%)',
    'radial-gradient(120% 55% at 40% 100%, rgba(53, 97, 255, 0.7) 0%, rgba(0, 112, 255, 0.38) 55%, transparent 90%)',
    'radial-gradient(40% 50% at 100% 0%, rgba(53, 97, 255, 0.25) 0%, transparent 78%)',
  ].join(', '),
  // perla: stonowane swiatlo padajace z prawej na czern, lekko szara po lewej (odznaka)
  perla: [
    'radial-gradient(55% 170% at 100% 50%, rgba(235, 238, 255, 0.5) 0%, rgba(150, 160, 200, 0.22) 45%, transparent 80%)',
    'linear-gradient(90deg, rgba(70, 70, 78, 0.7), transparent 65%)',
  ].join(', '),
} as const;

// Jeden ryfel to "pila": jasna krawedz po lewej, ciemna po prawej i ostre ciecie do nastepnego ryfla. Szerokosc w zmiennej --ryfel.
const RYFLE =
  'repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.1) 0, rgba(255, 255, 255, 0.015) calc(var(--ryfel) * 0.35), rgba(0, 0, 0, 0.35) calc(var(--ryfel) * 0.8), rgba(0, 0, 0, 0.65) var(--ryfel))';

// Wersja na jasnym tle (odznaka w ciemnej sekcji): pastelowe swiatlo z prawej (blekit) na bialym, lekko szara po lewej.
const POSWIATA_JASNA =
  'radial-gradient(75% 170% at 100% 50%, rgba(131, 151, 255, 0.55) 0%, rgba(184, 195, 255, 0.35) 45%, transparent 80%), linear-gradient(90deg, rgba(0, 0, 0, 0.07), transparent 60%)';
const RYFLE_JASNE =
  'repeating-linear-gradient(90deg, transparent 0, transparent calc(var(--ryfel) * 0.5), rgba(0, 0, 0, 0.12) var(--ryfel))';

const KONIEC_DOLU = { biel: 'to-marka-biel', szary: 'to-zinc-100', krem: 'to-marka-krem' } as const;

export function SzkloRyflowane({
  swiatlo = 'lewo', dol = 'szary', kolor = 'niebieski', ryfel, jasne = false, zanikGory = true,
}: {
  swiatlo?: 'lewo' | 'prawo';
  dol?: 'biel' | 'szary' | 'krem' | 'brak';
  kolor?: 'niebieski' | 'perla';
  ryfel?: string;
  jasne?: boolean;
  zanikGory?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 isolate ${jasne ? 'bg-marka-biel' : 'bg-marka-czern'} [--ryfel:16px] [--zanik:160px] md:[--ryfel:24px] md:[--zanik:280px] ${swiatlo === 'prawo' ? '-scale-x-100' : ''}`}
      style={ryfel ? ({ '--ryfel': ryfel } as React.CSSProperties) : undefined}
    >
      <div className="absolute inset-0" style={{ backgroundImage: jasne ? POSWIATA_JASNA : POSWIATY[kolor] }} />
      <div
        className={`absolute inset-0 ${jasne ? 'mix-blend-multiply' : 'mix-blend-overlay'} ${dol !== 'brak' ? '[mask-image:linear-gradient(to_bottom,black_calc(100%_-_var(--zanik)),transparent)]' : ''}`}
        style={{ backgroundImage: jasne ? RYFLE_JASNE : RYFLE }}
      />
      {!jasne && zanikGory && <div className="absolute inset-x-0 top-0 h-[22%] bg-gradient-to-b from-marka-czern to-transparent" />}
      {dol !== 'brak' && (
        <div
          className={`absolute inset-x-0 -bottom-px h-[calc(var(--zanik)+1px)] bg-gradient-to-b from-transparent via-marka-mgielka-jasna/90 via-40% ${KONIEC_DOLU[dol]}`}
        />
      )}
    </div>
  );
}
