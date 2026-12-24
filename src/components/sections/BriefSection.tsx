'use client';

import { useTresciKontaktu } from '@/domeny/kontakt/tresci';
import { useTresciZespolu } from '@/domeny/zespol/tresci';
import { wysylanie_pytania } from '@/domeny/kontakt/wysylaniePytania';
import { BRAK_ZGOD, ZgodyFormularza } from '@/domeny/kontakt/ZgodyFormularza';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Okienko } from '@/wspolne/ui/Okienko';
import { CheckCircle, Mail, MapPin, Clock, Phone, ArrowRight, AlertCircle, Check } from 'lucide-react';

// Formularz kontaktowy zgodny z WCAG 2.0 AA: etykiety powiązane z polami (id/htmlFor),
// komunikaty błędów czytane przez czytniki ekranu (role="alert", aria-describedby),
// widoczny fokus, kontrast tekstu min. 4.5:1 oraz błędy oznaczone ikoną i tekstem,
// a nie samym kolorem.

type WlasciwosciPola = {
  id: string;
  etykieta: string;
  blad?: string;
  autoComplete?: string;
  type?: string;
  value: string;
  onChange: (wartosc: string) => void;
  placeholder: string;
  nieobowiazkowe?: boolean;
};

const KLASY_POLA =
  'w-full rounded-[6px] border border-zinc-400 bg-white px-3 py-2 text-[15px] md:px-4 md:py-3 md:text-[16px] text-zinc-950 placeholder-zinc-500 transition-colors duration-300 hover:border-zinc-950 focus:border-marka-chaber focus:outline-none focus-visible:ring-2 focus-visible:ring-marka-chaber aria-[invalid=true]:border-red-600';

function KomunikatBledu({ id, tresc }: { id: string; tresc?: string }) {
  if (!tresc) return null;
  return (
    <p id={id} role="alert" className="mt-2 ml-1 flex items-center gap-1.5 text-[14px] text-red-700">
      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      {tresc}
    </p>
  );
}

function EtykietaPola({ id, children, nieobowiazkowe }: { id: string; children: React.ReactNode; nieobowiazkowe?: boolean }) {
  const tresci = useTresciKontaktu().formularz;
  return (
    <label htmlFor={id} className="mb-1 block text-[13.5px] font-medium text-zinc-950 md:mb-1.5 md:text-[15px]">
      {children}{' '}
      {nieobowiazkowe ? (
        <span className="font-normal text-zinc-500">{tresci.opcjonalnie}</span>
      ) : (
        <>
          <span aria-hidden="true" className="text-marka-chaber">*</span>
          <span className="sr-only"> {tresci.wymagane}</span>
        </>
      )}
    </label>
  );
}

function PoleTekstowe({ id, etykieta, blad, autoComplete, type = 'text', value, onChange, placeholder, nieobowiazkowe }: WlasciwosciPola) {
  const idBledu = `${id}-blad`;
  return (
    <div>
      <EtykietaPola id={id} nieobowiazkowe={nieobowiazkowe}>{etykieta}</EtykietaPola>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-required={nieobowiazkowe ? undefined : true}
        aria-invalid={blad ? true : undefined}
        aria-describedby={blad ? idBledu : undefined}
        className={KLASY_POLA}
      />
      <KomunikatBledu id={idBledu} tresc={blad} />
    </div>
  );
}

// Wiersz z danymi kontaktowymi (ikona + podpis + wartość)
function WierszKontaktu({
  ikona: Ikona,
  podpis,
  children,
  jasne = false,
}: {
  ikona: React.ComponentType<{ className?: string; strokeWidth?: number; 'aria-hidden'?: boolean }>;
  podpis: string;
  children: React.ReactNode;
  jasne?: boolean;
}) {
  return (
    <div className="flex items-start gap-3">
      <Ikona className={`mt-0.5 h-5 w-5 shrink-0 ${jasne ? 'text-zinc-950' : 'text-white'}`} strokeWidth={1.5} aria-hidden={true} />
      <div>
        <div className={`mb-0.5 text-[13px] ${jasne ? 'text-zinc-600' : 'text-zinc-300'}`}>{podpis}</div>
        {children}
      </div>
    </div>
  );
}

const klasy_linku = (jasne: boolean) => `block text-[16px] font-medium ${jasne ? 'text-zinc-950' : 'text-white'} underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none`;

// Osoby przy formularzu. Zdjecie i podswietlony numer zmieniaja sie same co kilka sekund,
// zeby obie osoby byly pokazane po rowno; najechanie myszka zatrzymuje zmiane.
const OSOBY_KONTAKTOWE = [
  { imie: 'Mateusz', rola: 'Web Designer & Marketing', telefon: '+48 731 721 760', src: '/_resources/team/mateusz-portret-jasny.webp', pozycja: '68% 20%' },
  { imie: 'Patryk', rola: 'Fullstack Developer', telefon: '+48 662 581 368', src: '/_resources/team/Patryk_new.jpg', pozycja: '55% 20%' },
];

const CZAS_NA_OSOBE_MS = 4000;

// Telefon: bez zdjec, sam numer i to, czym zajmuje sie dana osoba.
function NumeryZespolu() {
  const { zakresy } = useTresciZespolu();
  return (
    <ul className="border-t border-zinc-200 px-5 md:hidden">
      {OSOBY_KONTAKTOWE.map((osoba) => (
        <li key={osoba.imie} className="border-b border-zinc-200 last:border-b-0">
          <a href={`tel:${osoba.telefon.replace(/ /g, '')}`} className="block py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marka-chaber">
            <span className="block text-[18px] font-medium text-zinc-950">{osoba.telefon}</span>
            <span className="mt-1 block text-[14px] font-medium text-zinc-800">{osoba.imie}, {osoba.rola}</span>
            {osoba.imie in zakresy && (
              <span className="block text-[13px] leading-snug text-zinc-600">{zakresy[osoba.imie as keyof typeof zakresy]}</span>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}

function ZdjecieZespolu() {
  const opisFilmow = useTresciKontaktu().formularz.filmy;
  const [wybrana, ustawianie_osoby] = useState(0);
  const [zatrzymane, ustawianie_zatrzymania] = useState(false);

  useEffect(() => {
    if (zatrzymane) return;
    const zmienianie = setTimeout(() => ustawianie_osoby((numer) => (numer + 1) % OSOBY_KONTAKTOWE.length), CZAS_NA_OSOBE_MS);
    return () => clearTimeout(zmienianie);
  }, [wybrana, zatrzymane]);

  return (
    <div
      className="relative hidden min-h-[560px] overflow-hidden bg-zinc-900 md:block"
      onMouseEnter={() => ustawianie_zatrzymania(true)}
      onMouseLeave={() => ustawianie_zatrzymania(false)}
      onFocus={() => ustawianie_zatrzymania(true)}
      onBlur={() => ustawianie_zatrzymania(false)}
    >
      {OSOBY_KONTAKTOWE.map((osoba, numer) => (
        <Image
          key={osoba.imie}
          src={osoba.src}
          alt={`${osoba.imie}, ${osoba.rola}`}
          fill
          sizes="(min-width: 1280px) 25vw, 40vw"
          className={`object-cover transition-all duration-700 ${numer === wybrana ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}
          style={{ objectPosition: osoba.pozycja }}
        />
      ))}
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 via-black/60 to-transparent p-5 pt-24">
        {OSOBY_KONTAKTOWE.map((osoba, numer) => (
          <a
            key={osoba.imie}
            href={`tel:${osoba.telefon.replace(/ /g, '')}`}
            onMouseEnter={() => ustawianie_osoby(numer)}
            onFocus={() => ustawianie_osoby(numer)}
            className={`flex items-center gap-3 rounded-[6px] px-3 py-2.5 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${numer === wybrana ? 'bg-white/15' : 'hover:bg-white/10'}`}
          >
            <Phone aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            <span className="min-w-0">
              <span className="block text-[16px] font-medium whitespace-nowrap">{osoba.telefon}</span>
              <span className="block text-[13px] text-white/70">{osoba.imie}, {osoba.rola}</span>
              {osoba.imie === 'Mateusz' && <span className="block text-[13px] font-medium text-white">{opisFilmow}</span>}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

// "naStart": sekcja otwiera podstrone Kontakt (naglowek h1, gotowe tematy i dane kontaktowe obok formularza).
// "jasne": jasnoszare tlo i ciemne teksty zamiast czerni (tylko wariant bez naStart). "tytulSekcji": wlasny naglowek zamiast domyslnego.
export default function BriefSection({ naStart = false, jasne = false, tytulSekcji }: { naStart?: boolean; jasne?: boolean; tytulSekcji?: string }) {
  const { formularz: tresci, start, zgody: trescZgod } = useTresciKontaktu();
  const [zgody, setZgody] = useState(BRAK_ZGOD);
  const [telefon, setTelefon] = useState('');
  const [imieNazwisko, setImieNazwisko] = useState('');
  const [email, setEmail] = useState('');
  const [tytul, setTytul] = useState('');
  const [tresc, setTresc] = useState('');

  const [bledy, setBledy] = useState<Record<string, string>>({});
  const [wysylanie, setWysylanie] = useState(false);
  const [wyslano, setWyslano] = useState(false);
  const [bladWysylki, setBladWysylki] = useState('');

  const wybiera_temat = (wybrany: string) => {
    setTytul(wybrany);
    setWyslano(false);
    document.getElementById('brief-tresc')?.focus({ preventScroll: true });
  };

  const waliduje_formularz = () => {
    const nowe_bledy: Record<string, string> = {};

    if (!imieNazwisko.trim() || imieNazwisko.trim().length < 2) {
      nowe_bledy.imieNazwisko = tresci.bledy.imie;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nowe_bledy.email = tresci.bledy.email;
    }
    if (telefon && !/^[+]?[\d\s()-]{9,}$/.test(telefon)) {
      nowe_bledy.telefon = tresci.bledy.telefon;
    }
    if (tytul.trim().length < 3) {
      nowe_bledy.tytul = tresci.bledy.temat;
    }
    if (!tresc.trim() || tresc.trim().length < 20) {
      nowe_bledy.tresc = tresci.bledy.tresc;
    }

    if (!zgody.kontakt) {
      nowe_bledy.zgoda = trescZgod.wymagana;
    }

    setBledy(nowe_bledy);
    return Object.keys(nowe_bledy).length === 0;
  };

  const wysyla_wiadomosc = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!waliduje_formularz()) return;

    setWysylanie(true);
    setBladWysylki('');
    try {
      const odpowiedz = await wysylanie_pytania({ name: imieNazwisko, email, phone: telefon, subject: tytul, message: tresc }, zgody);

      if (!odpowiedz.ok) {
        const dane_bledu = await odpowiedz.json().catch(() => ({}));
        throw new Error(dane_bledu.error || 'Błąd serwera');
      }

      setWyslano(true);
    } catch (blad: unknown) {
      const wiadomosc_bledu = blad instanceof Error ? blad.message : '';
      setBladWysylki(
        `${tresci.bledy.wysylka}${wiadomosc_bledu ? `: ${wiadomosc_bledu}` : ''}. ${tresci.bledy.ponow}`
      );
    } finally {
      setWysylanie(false);
    }
  };

  return (
    <section id="BriefHomePage" className={`relative w-full overflow-hidden ${jasne ? 'bg-zinc-100' : 'bg-black'} ${naStart ? 'pb-24 pt-[140px]' : 'py-16 md:py-[96px]'}`} aria-labelledby="brief-naglowek">
      <div className="relative mx-auto w-full max-w-[1640px] px-6 md:px-12">
        {/* Po lewej naglowek i obietnica, po prawej bialy panel: formularz i zdjecie */}
        <div className={`grid grid-cols-1 gap-12 ${naStart ? 'xl:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]' : 'xl:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] xl:gap-16'}`}>
          {naStart ? (
            <div className="flex flex-col justify-center gap-14 py-6">
              <div>
                <p className="mb-3 text-[18px] font-medium text-zinc-400">{start.nadtytul}</p>
                <h1 id="brief-naglowek" className="hero-mobile-h1 mb-5 text-[clamp(34px,3.4vw,56px)] leading-[1.1] tracking-tight text-white text-balance">
                  {start.tytul}
                </h1>
                <p className="max-w-[480px] text-[17px] leading-[1.75] text-zinc-300">{start.opis}</p>
                <p className="mb-4 mt-12 text-[14px] font-medium text-white">{start.tematyNaglowek}</p>
                <ul className="flex max-w-[520px] flex-wrap gap-2.5">
                  {start.tematy.map((pozycja) => (
                    <li key={pozycja.nazwa}>
                      <button
                        type="button"
                        aria-pressed={tytul === pozycja.tytul}
                        onClick={() => wybiera_temat(pozycja.tytul)}
                        className="cursor-pointer rounded-full border border-white/25 px-4 py-2 text-[14px] text-white transition-colors hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-black"
                      >
                        {pozycja.nazwa}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-x-9 gap-y-5 border-t border-white/10 pt-10">
                <WierszKontaktu ikona={Mail} podpis={tresci.email}>
                  <a href="mailto:kontakt@whiteslope.studio" className={klasy_linku(jasne)}>kontakt@whiteslope.studio</a>
                </WierszKontaktu>
                <WierszKontaktu ikona={Clock} podpis={tresci.godziny}>
                  <div className="text-[16px] font-medium text-white">{tresci.godzinyWartosc}</div>
                </WierszKontaktu>
              </div>
            </div>
          ) : (
            <div className="flex flex-col justify-between gap-12">
              <div>
                <p className={`mb-3 text-[18px] font-medium ${jasne ? 'text-zinc-600' : 'text-zinc-400'}`}>{tresci.nadtytul}</p>
                <h2 id="brief-naglowek" className={`hero-mobile-h1 mb-5 text-[clamp(28px,2.6vw,40px)] leading-[1.2] tracking-tight text-balance ${jasne ? 'text-zinc-950' : 'text-white'}`}>
                  {tytulSekcji ?? tresci.tytul}
                </h2>
                <p className={`max-w-[520px] text-[17px] leading-relaxed ${jasne ? 'text-zinc-700' : 'text-zinc-300'}`}>
                  {tresci.opis}
                </p>
              </div>

              <div>
                <p className={`flex items-center gap-3 ${jasne ? 'text-zinc-950' : 'text-white'}`}>
                  <Clock aria-hidden="true" className="h-9 w-9" strokeWidth={1.5} />
                  <span className="hero-mobile-h1 text-[clamp(40px,3.4vw,56px)] leading-none tracking-tight">{tresci.czas}</span>
                </p>
                <p className={`mt-4 max-w-[420px] text-[15px] leading-relaxed ${jasne ? 'text-zinc-600' : 'text-zinc-400'}`}>
                  <span className={jasne ? 'text-zinc-950' : 'text-white'}>{tresci.czasMocny}</span> {tresci.czasOpis}
                </p>
              </div>
            </div>
          )}

          <Okienko className={`grid ${naStart ? 'self-start lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)]' : 'lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]'}`}>
            <div className={`flex w-full flex-col justify-center ${naStart ? 'p-8 2xl:px-10' : 'p-5 md:p-12'}`}>
            {wyslano ? (
              <div role="status" className="py-12">
                <CheckCircle className="mb-6 h-10 w-10 text-marka-chaber" aria-hidden="true" />
                <p className="hero-mobile-h1 mb-3 text-[28px] leading-[1.25] tracking-tight">{tresci.dziekujemy}</p>
                <p className="max-w-[480px] text-[17px] leading-relaxed text-zinc-600">
                  {tresci.wyslano}
                </p>
              </div>
            ) : (
              <form onSubmit={wysyla_wiadomosc} noValidate className="space-y-3 md:space-y-4" aria-label={tresci.nazwaFormularza}>
                <p className="hero-mobile-h1 pb-1 text-[22px] leading-tight md:pb-2 md:text-[26px] tracking-tight">{tresci.naglowek}</p>
                <div className={`grid gap-3 md:gap-4 ${naStart ? 'grid-cols-2' : 'grid-cols-1 2xl:grid-cols-2'}`}>
                  <PoleTekstowe
                    id="brief-imie"
                    etykieta={tresci.imie}
                    autoComplete="name"
                    value={imieNazwisko}
                    onChange={setImieNazwisko}
                    placeholder={tresci.imiePrzyklad}
                    blad={bledy.imieNazwisko}
                  />
                  <PoleTekstowe
                    id="brief-email"
                    etykieta={tresci.email}
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={setEmail}
                    placeholder={tresci.emailPrzyklad}
                    blad={bledy.email}
                  />
                </div>
                <div className={naStart ? 'grid grid-cols-2 gap-4' : undefined}>
                  {naStart && (
                    <PoleTekstowe
                      id="brief-telefon"
                      etykieta={tresci.telefon}
                      type="tel"
                      autoComplete="tel"
                      value={telefon}
                      onChange={setTelefon}
                      placeholder="+48 123 456 789"
                      blad={bledy.telefon}
                      nieobowiazkowe
                    />
                  )}
                  <PoleTekstowe
                    id="brief-tytul"
                    etykieta={tresci.temat}
                    value={tytul}
                    onChange={setTytul}
                    placeholder={tresci.tematPrzyklad}
                    blad={bledy.tytul}
                  />
                </div>

                <div>
                  <EtykietaPola id="brief-tresc">{tresci.tresc}</EtykietaPola>
                  <textarea
                    id="brief-tresc"
                    name="brief-tresc"
                    value={tresc}
                    onChange={(e) => setTresc(e.target.value)}
                    placeholder={tresci.trescPrzyklad}
                    rows={2}
                    aria-required="true"
                    aria-invalid={bledy.tresc ? true : undefined}
                    aria-describedby={bledy.tresc ? 'brief-tresc-blad' : undefined}
                    className={`${KLASY_POLA} resize-y`}
                  />
                  <KomunikatBledu id="brief-tresc-blad" tresc={bledy.tresc} />
                </div>

                {bladWysylki && (
                  <p role="alert" className="flex items-start gap-2 text-[15px] text-red-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    {bladWysylki}
                  </p>
                )}

                <ZgodyFormularza id="brief" zgody={zgody} zmienianie={setZgody} blad={bledy.zgoda} />

                <button
                  type="submit"
                  disabled={wysylanie}
                  aria-busy={wysylanie}
                  className="group inline-flex h-11 w-full md:h-[52px] cursor-pointer items-center justify-center rounded-full bg-black px-8 text-[15px] font-medium text-white transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marka-chaber focus-visible:ring-offset-2 active:scale-95 disabled:opacity-60"
                >
                  {wysylanie ? (
                    <>
                      <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-zinc-500 border-t-white" aria-hidden="true" />
                      {tresci.wysylanie}
                    </>
                  ) : (
                    <>
                      {tresci.wyslij}
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                    </>
                  )}
                </button>

                <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-[13px] text-zinc-600">
                  {tresci.zapewnienia.map((zapewnienie) => (
                    <li key={zapewnienie} className="flex items-center gap-1.5">
                      <Check aria-hidden="true" className="h-3.5 w-3.5 text-green-700" />
                      {zapewnienie}
                    </li>
                  ))}
                </ul>
              </form>
            )}
            </div>
            <NumeryZespolu />
            <ZdjecieZespolu />
          </Okienko>
        </div>

        {!naStart && (
          <div className={`mt-12 grid grid-cols-1 gap-7 border-t pt-8 sm:grid-cols-3 ${jasne ? 'border-zinc-300' : 'border-white/10'}`}>
            <WierszKontaktu jasne={jasne} ikona={Mail} podpis={tresci.email}>
              <a href="mailto:kontakt@whiteslope.studio" className={klasy_linku(jasne)}>kontakt@whiteslope.studio</a>
            </WierszKontaktu>
            <WierszKontaktu jasne={jasne} ikona={MapPin} podpis={tresci.lokalizacja}>
              <div className={`text-[16px] font-medium ${jasne ? 'text-zinc-950' : 'text-white'}`}>{tresci.miasto}</div>
            </WierszKontaktu>
            <WierszKontaktu jasne={jasne} ikona={Clock} podpis={tresci.godziny}>
              <div className={`text-[16px] font-medium ${jasne ? 'text-zinc-950' : 'text-white'}`}>{tresci.godzinyWartosc}</div>
            </WierszKontaktu>
          </div>
        )}
      </div>
    </section>
  );
}
